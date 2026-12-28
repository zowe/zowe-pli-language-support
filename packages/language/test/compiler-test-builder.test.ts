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

import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { CICSPreprocessor } from "preprocessor-cics";
import { expect, test } from "vitest";
import { PliLanguageName } from "../src/language-server/types";
import { checkCompilerRC } from "./fourslash-harness/fixture-sets";
import {
  CompilerTestBuilder,
  indexCompilerListings,
} from "./compiler-test-builder";

test("requires evidence of rejection for invalid compiler fixtures", () => {
  for (const rc of [0, 4]) {
    checkCompilerRC("fourslash", rc);
    expect(() => checkCompilerRC("fourslash-invalid", rc)).toThrow(
      `got RC ${rc}`,
    );
  }
  for (const rc of [8, 12]) {
    checkCompilerRC("fourslash-invalid", rc);
    expect(() => checkCompilerRC("fourslash", rc)).toThrow(`got RC ${rc}`);
  }
  expect(() => checkCompilerRC("fourslash-invalid", undefined)).toThrow(
    "no component return code",
  );
});

test("checks diagnostics only from the requested listing languages", async ({
  onTestFinished,
}) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "pli-diagnostics-"));
  onTestFinished(() => fs.rm(root, { recursive: true, force: true }));
  const files = [{ uri: "file:///sample.pli", content: "" }];
  const listingPath = path.join(root, "sample.pli.listing");
  const compilerMessages = `- Compiler Messages
0 Message       Line.File Message Description
0 IBM1195I W       1.0    Argument to MAIN PROCEDURE is not CHARACTER VARYING.
- File Reference Table
0   File    Included From  Name
0      0                   PROJECT.SOURCE(SAMPLE)
`;
  await fs.writeFile(listingPath, compilerMessages);
  const compilerOnly = await CompilerTestBuilder.create(files, root);
  compilerOnly.expectNoDiagnosticsFrom(CICSPreprocessor.Name);
  expect(() => compilerOnly.expectNoDiagnosticsFrom(PliLanguageName)).toThrow(
    "IBM1195I",
  );
  expect(() => compilerOnly.noDiagnostics()).toThrow("IBM1195I");

  const cicsMessages = `- CICS (Built:20250811) Messages
0 Message       Line.File Message Description
0 IBM3250I W       4.0    DFH7215I W  ACTIVITY operand should be character.
`;
  await fs.writeFile(listingPath, cicsMessages + compilerMessages);
  const mixed = await CompilerTestBuilder.create(files, root);
  const checkCics = () => mixed.expectNoDiagnosticsFrom(CICSPreprocessor.Name);
  expect(checkCics).toThrow("IBM3250I");
  expect(checkCics).not.toThrow("IBM1195I");
});

test("reads listings by the PL/I filename, preferring the flat directory", async ({
  onTestFinished,
}) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "pli-listings-"));
  onTestFinished(() => fs.rm(root, { recursive: true, force: true }));
  const exportDir = path.join(root, "job-results", "run-42");
  const files = [
    { uri: "file:///igncase.pli", content: " DCL <|1:X|> FIXED;\n <|1>X = 1;" },
  ];
  const load = () => CompilerTestBuilder.create(files, root);
  const listing = `0 Compiler Source
0    Line.File
0       1.0      DCL X FIXED;
        2.0      X = 1;
- Attribute/Xref Table
-     Line.File Identifier                      Xref
0        1.0    DFHDUMMY                        Refs: 1.0
         1.0    X                               Sets: 2.0
- File Reference Table
0   File    Included From  Name
0      0                   PROJECT.SOURCE(IGNCASE)
`;

  await expect(load()).rejects.toThrow(
    "No compiler listing found for igncase.pli",
  );
  await fs.mkdir(exportDir, { recursive: true });
  await fs.writeFile(path.join(exportDir, "IGNCASE.PLI.LIST"), listing);
  (await load()).expectLinks();

  await fs.writeFile(
    path.join(root, "igncase.pli.list"),
    listing.replace("X = 1;", "X = 2;"),
  );
  (await load()).expectTokens("DCL X FIXED; X = 2;");

  await fs.writeFile(path.join(root, "igncase.pli.listing"), listing);
  const builder = await load();
  builder.expectTokens("DCL X FIXED; X = 1;");
  builder.expectLinks();
});

test("maps mainframe member names and identifies duplicate listing exports", async ({
  onTestFinished,
}) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "pli-members-"));
  onTestFinished(() => fs.rm(root, { recursive: true, force: true }));
  const first = path.join(root, "batch-01");
  const second = path.join(root, "batch-02");
  await fs.mkdir(first);
  await fs.mkdir(second);
  await fs.writeFile(path.join(first, "DCLSCFLT.LISTING"), "");
  await fs.writeFile(path.join(first, "EXRETURN.LIST"), "");
  await fs.writeFile(path.join(second, "PREFIXDCLSCFLT.LISTING"), "");

  const find = indexCompilerListings(root);
  expect(find("dclscflt.pli")).toBe(path.join(first, "DCLSCFLT.LISTING"));
  expect(find("exreturn.pli")).toBe(path.join(first, "EXRETURN.LIST"));
  expect(() => find("turn.pli")).toThrow("No compiler listing found");

  await fs.writeFile(path.join(second, "dclscflt.listing"), "");
  const findDuplicate = indexCompilerListings(root);
  expect(() => findDuplicate("dclscflt.pli")).toThrow(
    /Multiple compiler listings[\s\S]*batch-0/,
  );
});
