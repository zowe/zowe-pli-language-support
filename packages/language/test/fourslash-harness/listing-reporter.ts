/**
 * This program and the accompanying materials are made available under the terms of the
 * Eclipse Public License v2.0 which accompanies this distribution, and is available at
 * https://www.eclipse.org/legal/epl-v20.html
 *
 * SPDX-License-Identifier: EPL-2.0
 *
 * Copyright (c) 2026 Broadcom.
 * The term "Broadcom" refers to Broadcom Inc. and/or its subsidiaries.
 *
 */

import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { stripVTControlCharacters } from "node:util";
import type { Reporter, TestCase } from "vitest/node";
import type { CompilerTestBuilder } from "../compiler-test-builder";
import { harnessPath, projectRoot, testsPath } from "./utils";
import type { FixtureSet } from "./fixture-sets";

const output = path.join(
  projectRoot,
  "fourslash-report",
  "fourslashTestComparision-report.html",
);

function escape(value: string) {
  return value.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );
}

function link(file: string, label: string) {
  const relative = path.relative(path.dirname(output), file);
  const href = path.isAbsolute(relative)
    ? pathToFileURL(file).href
    : relative.split(path.sep).map(encodeURIComponent).join("/");
  return `<a href="${escape(href)}">${escape(label)}</a>`;
}

declare module "vitest" {
  interface TaskMeta {
    fixture?: string;
    fixtureSet?: FixtureSet;
    pliFilename?: string;
    listing?: CompilerTestBuilder["evidence"];
    fixtureNote?: string;
  }
}

function comparison(test: TestCase, notes: string[]) {
  const meta = test.meta();
  const result = test.result();
  const listing = meta.listing;
  const fixture = meta.fixture
    ? path.relative(testsPath, meta.fixture).split(path.sep).join("/")
    : test.name;
  const rc = listing?.rc;
  const invalid = meta.fixtureSet === "fourslash-invalid";
  const rejected = invalid && rc !== undefined && rc >= 8;
  const member = meta.pliFilename
    ? path.parse(meta.pliFilename).name.toUpperCase()
    : undefined;
  const errors = (result.errors ?? []).map(
    (error) => error.message || error.name || "Test failed",
  );
  const duration = test.diagnostic()?.duration;
  const componentRows = listing?.components
    .map(
      (c) =>
        `<tr><th scope="row">${escape(c.name)}</th><td>${c.rc}</td><td>${c.total}</td><td>${c.suppressed}</td></tr>`,
    )
    .join("");
  const messageRows = listing?.messages
    .map(
      (m) =>
        `<li><strong>${escape(m.code)} · ${escape(m.severity)}</strong> <span>${escape(m.source)} · line ${m.position.line}, file ${m.position.file}</span><p>${escape(m.description)}</p></li>`,
    )
    .join("");
  let rcClass = "failed";
  if (rc === undefined) rcClass = "unknown";
  else if (rejected) rcClass = "rejected";
  else if (!invalid && rc === 0) rcClass = "clean";
  else if (!invalid && rc === 4) rcClass = "warning";
  const state = result.state;
  const body = `<details class="case" data-state="${state}" data-rc="${rc ?? "unknown"}" data-set="${invalid ? "invalid" : "valid"}">
    <summary class="columns">
      <span class="case-title"><strong>${escape(path.posix.basename(fixture))}</strong><small>${escape(path.posix.dirname(fixture))}</small></span>
      <span><span class="badge ${state}">${escape(state)}</span></span>
      <span class="member"><strong>${escape(member ?? "Unavailable")}</strong><small>${escape(meta.pliFilename ?? "")}</small></span>
      <span class="last"><span class="badge ${rcClass}">${rc === undefined ? "Unknown" : "RC " + rc}</span><span class="chevron" aria-hidden="true">⌄</span></span>
    </summary>
    <div class="expanded">
      <section><h3>Fourslash test</h3>
        ${invalid ? "<p>Expected compiler rejection (RC 8 or higher).</p>" : ""}
        ${meta.fixtureNote ? `<p>${escape(meta.fixtureNote)}</p>` : ""}
        <p class="path">${meta.fixture ? link(meta.fixture, fixture) : escape(fixture)}</p>
        ${duration === undefined ? "" : `<p class="muted">Test duration: ${Math.round(duration)} ms</p>`}
        ${errors.map((e) => `<pre class="error">${escape(e)}</pre>`).join("")}
        ${notes.length ? `<h3>Harness notes</h3><ul class="diagnostics">${notes.map((note) => `<li>${escape(note)}</li>`).join("")}</ul>` : ""}
      </section>
      <section><h3>Compiler listing</h3>
        ${
          listing
            ? `<p class="path">${link(listing.path, path.basename(listing.path))}</p>
          ${listing.sourceMember ? `<p class="dsname">${escape(listing.sourceMember)}</p>` : ""}
          ${componentRows ? `<table><thead><tr><th>Component</th><th>RC</th><th>Messages</th><th>Suppressed</th></tr></thead><tbody>${componentRows}</tbody></table>` : "<p>Component return codes unavailable.</p>"}
          ${messageRows ? `<ul class="diagnostics">${messageRows}</ul>` : ""}`
            : "<p>No listing evidence was recorded for this test.</p>"
        }
      </section>
    </div>
  </details>`;
  return { fixture, state, rc, invalid, rejected, body };
}

export default class ListingReporter implements Reporter {
  private readonly notes = new Map<string, string[]>();

  onTestRunStart() {
    this.notes.clear();
  }

  onUserConsoleLog: NonNullable<Reporter["onUserConsoleLog"]> = (log) => {
    if (log.type !== "stderr" || !log.taskId) return;
    const notes = this.notes.get(log.taskId) ?? [];
    notes.push(stripVTControlCharacters(log.content).trim());
    this.notes.set(log.taskId, notes);
  };

  onTestRunEnd: NonNullable<Reporter["onTestRunEnd"]> = async (
    modules,
    errors,
    reason,
  ) => {
    const rows: ReturnType<typeof comparison>[] = [];
    const runErrors = errors.map(
      (e) => e.message || e.name || "Unhandled error",
    );
    let skipped = 0;
    let todo = 0;
    for (const mod of modules) {
      if (
        path.resolve(mod.moduleId) !== path.join(harnessPath, "execute.test.ts")
      )
        continue;
      for (const suite of [mod, ...mod.children.allSuites()]) {
        for (const e of suite.errors())
          runErrors.push(e.message || e.name || "Suite error");
      }
      for (const test of mod.children.allTests()) {
        if (!test.meta().pliFilename && test.result().state === "skipped") {
          if (test.options.mode === "todo") todo++;
          else skipped++;
          continue;
        }
        rows.push(comparison(test, this.notes.get(test.id) ?? []));
      }
    }
    rows.sort(
      (a, b) =>
        Number(a.invalid) - Number(b.invalid) ||
        a.fixture.localeCompare(b.fixture, "en"),
    );
    const invalid = rows.filter((r) => r.invalid).length;
    const failed = rows.filter((r) => r.state === "failed").length;
    const passed = rows.filter((r) => r.state === "passed").length;
    const status =
      reason === "passed" && !rows.length ? "No comparisons" : reason;
    const tokens: Record<string, string> = {
      DATE: new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC",
      STATUS: escape(status),
      TOTAL: String(rows.length),
      PASSED: String(passed),
      FAILED: String(failed),
      WARNINGS: String(rows.filter((r) => !r.invalid && r.rc === 4).length),
      REJECTED: String(rows.filter((r) => r.rejected).length),
      SCOPE: `${rows.length - invalid} fourslash · ${invalid} fourslash-invalid · ${skipped.toLocaleString("en")} skipped · ${todo} todo`,
      ERRORS: runErrors
        .map((e) => `<pre class="error">${escape(e)}</pre>`)
        .join(""),
      ROWS: rows.map((r) => r.body).join("\n"),
    };
    const template = await readFile(
      path.join(harnessPath, "listing-report.html"),
      "utf8",
    );
    const html = template.replace(
      /\{\{([A-Z]+)\}\}/g,
      (_, key: string) => tokens[key],
    );
    await mkdir(path.dirname(output), { recursive: true });
    const temp = output + "." + randomUUID() + ".tmp";
    try {
      await writeFile(temp, html);
      await rename(temp, output);
    } finally {
      await rm(temp, { force: true });
    }
    console.log(`Fourslash comparison report: ${output}`);
  };
}
