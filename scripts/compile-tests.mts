#!/usr/bin/env npx tsx
/**
 * This program and the accompanying materials are made available under the terms of the
 * Eclipse Public License v2.0 which accompanies this distribution, and is available at
 * https://www.eclipse.org/legal/epl-v20.html
 *
 * SPDX-License-Identifier: EPL-2.0
 *
 * Copyright (c) 2026 Broadcom.
 * The term "Broadcom" refers to Broadcom Inc. and/or its subsidiaries.
 */

import {
  mkdtemp,
  mkdir,
  readdir,
  readFile,
  rename,
  rm,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import { Writable } from "node:stream";
import { setTimeout as delay } from "node:timers/promises";
import { parseArgs } from "node:util";
import { ProfileInfo, type Session } from "@zowe/imperative";
import {
  Create,
  Download,
  Get,
  List,
  Upload,
  type IZosmfListResponse,
} from "@zowe/zos-files-for-zowe-sdk";
import { GetJobs, SubmitJobs, type IJob } from "@zowe/zos-jobs-for-zowe-sdk";
import {
  jobcard,
  readJobcardValues,
  type JobcardValues,
} from "./jobcard-paths.mts";
import {
  checkCompilerRC,
  compilerManifest,
  fixtureSets,
  type CompilerInputs,
  type FixtureSet,
} from "../packages/language/test/fourslash-harness/fixture-sets";

const modes = ["NONE", "CICS", "MACRO", "SQL", "MACRO SQL"];
const memberName = /^[A-Z@#$][A-Z0-9@#$]{0,7}$/;
const qualifier = /^[A-Z@#$][A-Z0-9@#$-]{0,7}$/;
type Mapping = { member: string; job: string; mode: string };
type Input = Mapping & {
  set: FixtureSet;
  filename: string;
  source: string;
  jcl: string;
  originalJcl: string;
};

function records(text: string) {
  return text
    .replace(/^\uFEFF/, "")
    .replace(/\r\n/g, "\n")
    .replace(/\n$/, "");
}

function renderJcl(
  template: string,
  values: JobcardValues,
  mapping: Mapping,
  detailed: boolean,
) {
  const { mode, member, job } = mapping;
  const options =
    "SOURCE,MARGINS(1,72)" + (mode === "NONE" ? "" : `,PP(${mode})`);
  const tokens: Record<string, string> = {
    JOBNAME: job.padEnd(8),
    MEMBER_NAME: member,
    DATASET_NAME: values.DATASET_NAME,
    JOBACCT: values.JOBACCT,
    ACCT: values.ACCT,
    COMPILE_OPTIONS: detailed
      ? `('${options}',\n//             'OPTIONS,LISTVIEW(SOURCE),NOLIST,MAP,XREF,OFFSET')`
      : `'${options}'`,
  };
  const jcl = records(template)
    .replace(
      /^\{\{#(CICS|SQL)\}\}\n([\s\S]*?)^\{\{\/\1\}\}\n/gm,
      (_, section: string, body: string) =>
        mode.includes(section) ? body : "",
    )
    .replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
      if (!(key in tokens)) throw new Error(`Unknown job card property ${key}`);
      return tokens[key];
    })
    .replace(/^\/\/PLI\.SYSIN DD DISP=SHR,DSN=.*$/m, (line) =>
      line.length > 71 ? line.replace(",DSN=", ",\n//  DSN=") : line,
    );
  if (
    jcl.split("\n").some((line) => line.length > 71 || !line.startsWith("//"))
  ) {
    throw new Error(`Invalid or oversized JCL record for ${job}`);
  }
  return jcl + "\n";
}

async function prepare(
  values: JobcardValues,
  sourceDir: string,
  selected?: string,
) {
  for (const name of [values.DATASET_NAME, values.MODEL_DATASET]) {
    if (name.length > 44 || !name.split(".").every((q) => qualifier.test(q)))
      throw new Error(`Invalid dataset name: ${name}`);
  }
  if (!/^[A-Z0-9@#$-]+$/.test(values.JOBACCT) || !memberName.test(values.ACCT))
    throw new Error("Invalid JOBACCT or ACCT");
  const groups: Record<string, Record<string, string>> = JSON.parse(
    await readFile(new URL("members.json", jobcard), "utf8"),
  );
  const mappings = new Map<string, Mapping>();
  const jobs = new Set<string>();
  function add(member: string, job: string, mode: string) {
    if (
      !memberName.test(member) ||
      !memberName.test(job) ||
      !modes.includes(mode) ||
      mappings.has(member) ||
      jobs.has(job)
    )
      throw new Error(
        `Invalid or duplicate mapping: ${member} / ${job} / ${mode}`,
      );
    mappings.set(member, { member, job, mode });
    jobs.add(job);
  }
  for (const [mode, group] of Object.entries(groups)) {
    for (const [member, job] of Object.entries(group)) {
      add(member, member === values.MEMBER_NAME ? values.JOBNAME : job, mode);
    }
  }
  if (!mappings.has(values.MEMBER_NAME))
    add(values.MEMBER_NAME, values.JOBNAME, values.PREPROCESSOR);
  for (const job of jobs) {
    if (mappings.has(job))
      throw new Error(`JCL member ${job} collides with a source member`);
  }
  const template = await readFile(new URL("compile.jcl", jobcard), "utf8");
  const inputs: Input[] = [];
  const seen = new Set<string>();
  const entries = await readdir(sourceDir, { withFileTypes: true });
  const sources: CompilerInputs = entries.some(
    (f) => f.name === compilerManifest,
  )
    ? JSON.parse(await readFile(path.join(sourceDir, compilerManifest), "utf8"))
    : Object.fromEntries(
        entries
          .filter((f) => f.isFile() && /\.pli$/i.test(f.name))
          .map((f) => [f.name, "fourslash"]),
      );
  for (const filename of Object.keys(sources).sort()) {
    const set = sources[filename];
    const member = filename.slice(0, -4).toUpperCase();
    if (
      !/\.pli$/i.test(filename) ||
      !memberName.test(member) ||
      !fixtureSets.includes(set)
    )
      throw new Error(`Invalid compiler input: ${filename} (${set})`);
    if (selected && member !== selected) continue;
    const mapping = mappings.get(member);
    if (!mapping)
      throw new Error(`No job card mapping for ${filename} in scripts/jobcard`);
    if (seen.has(member)) throw new Error(`Duplicate PL/I member ${member}`);
    seen.add(member);
    const source = await readFile(path.join(sourceDir, filename), "utf8");
    if (
      records(source)
        .split("\n")
        .some((line) => line.length > 80 || line.includes("\t"))
    )
      throw new Error(`${filename} does not fit the 80-column source records`);
    inputs.push({
      ...mapping,
      filename,
      set,
      source,
      jcl: renderJcl(template, values, mapping, true),
      originalJcl: renderJcl(template, values, mapping, false),
    });
  }
  if (!inputs.length)
    throw new Error(
      `No matching .pli files in ${sourceDir}. Run the extraction first.`,
    );
  return inputs;
}

async function connect(profile: string) {
  const profiles = new ProfileInfo("zowe");
  await profiles.readProfilesFromDisk();
  const named = profiles
    .getAllProfiles("zosmf")
    .find((p) => p.profName === profile);
  if (!named) throw new Error(`Zowe z/OSMF profile "${profile}" was not found`);
  return ProfileInfo.createSession(
    profiles.mergeArgsForProfile(named, { getSecureVals: true }).knownArgs,
  );
}

async function ensureDataset(session: Session, values: JobcardValues) {
  const target = values.DATASET_NAME;
  async function find() {
    const result = await List.dataSet(session, target, {
      attributes: true,
      start: target,
      maxLength: 1,
    });
    return (result.apiResponse.items as IZosmfListResponse[]).find(
      (d) => d.dsname === target,
    );
  }
  let attrs = await find();
  if (!attrs) {
    if (target === values.MODEL_DATASET)
      throw new Error(`Model dataset ${target} does not exist`);
    await Create.dataSetLike(session, target, values.MODEL_DATASET);
    attrs = await find();
  }
  if (
    !attrs?.dsorg?.startsWith("PO") ||
    !["F", "FB"].includes(attrs.recfm ?? "") ||
    Number(attrs.lrecl) !== 80
  ) {
    throw new Error(
      `${target} must be a partitioned dataset with 80-byte fixed records`,
    );
  }
  const result = await List.allMembers(session, target, { maxLength: 0 });
  return new Set<string>(
    result.apiResponse.items.map((row: IZosmfListResponse) => row.member),
  );
}

async function syncMember(
  session: Session,
  target: string,
  exists: boolean,
  text: string,
  equivalent?: string,
) {
  let etag: string | undefined;
  if (exists) {
    const chunks: Buffer[] = [];
    const stream = new Writable({
      write(chunk, _encoding, done) {
        chunks.push(Buffer.from(chunk));
        done();
      },
    });
    const result = await Download.dataSet(session, target, {
      stream,
      returnEtag: true,
    });
    const current = records(Buffer.concat(chunks).toString("utf8"));
    if (
      current === records(text) ||
      (equivalent !== undefined && current === records(equivalent))
    )
      return;
    etag = result.apiResponse.etag;
  }
  await Upload.bufferToDataSet(session, Buffer.from(text), target, { etag });
  if (
    records((await Get.dataSet(session, target)).toString("utf8")) !==
    records(text)
  ) {
    throw new Error(`Upload readback differs for ${target}`);
  }
}

async function compile(
  session: Session,
  dataset: string,
  existing: Set<string>,
  input: Input,
) {
  await syncMember(
    session,
    `${dataset}(${input.member})`,
    existing.has(input.member),
    input.source,
  );
  // Existing basic job cards produce the same compile when submitted with the listing options.
  await syncMember(
    session,
    `${dataset}(${input.job})`,
    existing.has(input.job),
    input.jcl,
    input.originalJcl,
  );
  const job: IJob = await SubmitJobs.submitJcl(session, input.jcl);
  if (!job.jobid || job.jobname !== input.job)
    throw new Error(`Unexpected JES submission response for ${input.job}`);
  console.log(`${input.member}: submitted ${job.jobname} ${job.jobid}`);
  const deadline = Date.now() + 30 * 60_000;
  while (Date.now() < deadline) {
    const status = await GetJobs.getStatusForJob(session, job);
    if (status.status === "OUTPUT") {
      const code = /^CC\s+(\d+)$/.exec(status.retcode ?? "");
      if (!code) throw new Error(`${job.jobid} ended with ${status.retcode}`);
      const rc = Number(code[1]);
      checkCompilerRC(input.set, rc);
      return { input, job, rc };
    }
    await delay(2000);
  }
  throw new Error(`Timed out waiting for ${job.jobid}`);
}

async function batch<T, R>(items: T[], run: (item: T) => Promise<R>) {
  const results: R[] = [];
  const errors: Error[] = [];
  const pending = items.values();
  async function worker() {
    for (const item of pending) {
      if (errors.length) return;
      try {
        results.push(await run(item));
      } catch (error) {
        errors.push(error instanceof Error ? error : new Error(String(error)));
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(items.length, 6) }, worker));
  if (errors.length) throw new Error(errors.map((e) => e.message).join("\n"));
  return results;
}

async function main() {
  const args = parseArgs({
    options: {
      values: { type: "string" },
      member: { type: "string" },
      "use-configured-output": { type: "boolean" },
    },
    allowPositionals: true,
  });
  if (args.positionals.length > 1)
    throw new Error(
      "Usage: pnpm compile-tests [source-directory] [--values file] [--member name] [--use-configured-output]",
    );
  const values = await readJobcardValues(args.values.values);
  const sourceDir = args.positionals[0] ?? values.GENERATED_SRC;
  const output = args.values["use-configured-output"]
    ? values.TEST_COMPILER_OUTPUT
    : process.env.TEST_COMPILER_OUTPUT || values.TEST_COMPILER_OUTPUT;
  const inputs = await prepare(
    values,
    sourceDir,
    args.values.member?.toUpperCase(),
  );
  const session = await connect(values.PROFILE);
  const existing = await ensureDataset(session, values);
  await mkdir(output, { recursive: true });
  const staging = await mkdtemp(path.join(output, ".compile-"));
  try {
    const jobs = await batch(inputs, async (input) => {
      try {
        return await compile(session, values.DATASET_NAME, existing, input);
      } catch (error) {
        throw new Error(
          `${input.member} (${input.job}): ${error instanceof Error ? error.message : error}`,
        );
      }
    });
    const listings = await batch(jobs, async ({ input, job }) => {
      const spool = await GetJobs.getSpoolFilesForJob(session, job);
      const listing = spool.filter(
        (file) =>
          file.ddname === "SYSPRINT" &&
          file.stepname === "COMPILE" &&
          file.procstep === "PLI",
      );
      if (listing.length !== 1)
        throw new Error(
          `${job.jobid}: expected one COMPILE.PLI SYSPRINT for ${input.member}`,
        );
      const content = await GetJobs.getSpoolContent(session, listing[0]);
      const target = `${values.DATASET_NAME}(${input.member})`;
      // Rejection in the translator can end compilation before PL/I sees a procedure name.
      const unnamedEnd =
        input.set === "fourslash-invalid" &&
        /^0 End of compilation[ \t]*\r?$/m.test(content);
      if (
        !content.includes(target) ||
        !(content.includes("End of compilation of ") || unnamedEnd)
      )
        throw new Error(
          `${job.jobid}: incomplete listing or wrong member for ${target}`,
        );
      const filename = input.filename + ".listing";
      await writeFile(path.join(staging, filename + ".tmp"), content);
      return filename;
    });
    for (const file of listings)
      await rename(path.join(staging, file + ".tmp"), path.join(output, file));
    const warnings = jobs.filter((j) => j.rc === 4).length;
    const rejected = jobs.filter(
      (j) => j.input.set === "fourslash-invalid",
    ).length;
    console.log(
      `Compiled ${jobs.length} member(s), ${warnings} with RC 4 and ${rejected} expected rejections. Saved ${listings.length} listing(s) to ${output}.`,
    );
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
