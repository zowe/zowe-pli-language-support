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
import { expect, test, vi } from "vitest";
import { extractCompilerTestFiles } from "./extractor";
import { compilerManifest } from "./fixture-sets";
import * as parser from "./harness-parser";
import * as utils from "./utils";

test("extracts flat filenames and rejects collisions before overwriting output", async ({
  onTestFinished,
}) => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "pli-extract-"));
  onTestFinished(() => fs.rm(dir, { recursive: true, force: true }));
  onTestFinished(() => {
    vi.restoreAllMocks();
  });
  const valid = path.join("fourslash", "group", "first.ts");
  const invalid = path.join("fourslash-invalid", "other", "second.ts");
  const sources: Record<string, string> = {
    [valid]:
      "// @compiler: true\n// @filename: src/first.pli\n//// DCL <|1:X|> FIXED;",
    [invalid]:
      "// @compiler: true\n// @filename: second.pli\n//// DCL Y FIXED;",
  };
  vi.spyOn(utils, "getTestFiles").mockReturnValue(Object.keys(sources));
  vi.spyOn(parser, "parseHarnessTestFile").mockImplementation(
    async (name, fullPath, context) =>
      parser.parseHarnessTest(sources[name], fullPath, context),
  );
  await extractCompilerTestFiles(dir);
  expect((await fs.readdir(dir)).sort()).toEqual([
    compilerManifest,
    "first.pli",
    "second.pli",
  ]);
  expect(
    JSON.parse(await fs.readFile(path.join(dir, compilerManifest), "utf8")),
  ).toEqual({
    "first.pli": "fourslash",
    "second.pli": "fourslash-invalid",
  });
  const first = path.join(dir, "first.pli");
  expect(await fs.readFile(first, "utf8")).toBe(" DCL X FIXED;");

  sources[valid] = sources[valid].replace("FIXED", "FLOAT");
  sources[invalid] = sources[invalid].replace("second.pli", "FIRST.pli");
  await expect(extractCompilerTestFiles(dir)).rejects.toThrow(
    `Duplicate compiler output filename "FIRST.pli" in ${valid} and ${invalid}`,
  );
  expect(await fs.readFile(first, "utf8")).toBe(" DCL X FIXED;");
});
