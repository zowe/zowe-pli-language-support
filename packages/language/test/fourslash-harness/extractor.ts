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

import fs from "fs";
import path from "path";
import { parseHarnessTestFile } from "./harness-parser";
import { getWrappers } from "./wrapper";
import { fixtureSet, getTestFiles, testsPath } from "./utils";
import { compilerManifest, type CompilerInputs } from "./fixture-sets";
import { UriUtils } from "../../src/utils/uri";
import { replaceNamedIndices } from "../utils";

export async function extractCompilerTestFiles(
  targetDir: string,
): Promise<void> {
  const wrappers = getWrappers();
  const files = getTestFiles();
  const skipped: string[] = [];
  const outputs = new Map<
    string,
    { fileName: string; fixture: string; content: string }
  >();
  for (const relativeFile of files) {
    const fullPath = path.join(testsPath, relativeFile);
    const testFile = await parseHarnessTestFile(relativeFile, fullPath, {
      wrappers,
    });
    if (testFile.tags["compiler"] !== "true") {
      if (testFile.tags["compiler"] === "skip") {
        skipped.push(relativeFile);
      }
      continue; // Only extract compiler tests
    }
    if (testFile.files.size === 0) {
      console.warn(`No files found in test ${relativeFile}`);
      continue;
    }
    for (const [fileUri, file] of testFile.files) {
      const fileName = UriUtils.basename(UriUtils.toUri(fileUri));
      const key = fileName.toLowerCase();
      const previous = outputs.get(key);
      if (previous) {
        throw new Error(
          `Duplicate compiler output filename "${fileName}" in ${previous.fixture} and ${relativeFile}.`,
        );
      }
      outputs.set(key, {
        fileName,
        fixture: relativeFile,
        content: replaceNamedIndices(file.content).output,
      });
    }
  }
  await fs.promises.mkdir(targetDir, { recursive: true });
  const inputs: CompilerInputs = {};
  for (const { fileName, fixture, content } of outputs.values()) {
    await fs.promises.writeFile(path.join(targetDir, fileName), content);
    if (/\.pli$/i.test(fileName)) inputs[fileName] = fixtureSet(fixture);
    console.log(`Extracted test ${fixture} to ${fileName}`);
  }
  await fs.promises.writeFile(
    path.join(targetDir, compilerManifest),
    JSON.stringify(inputs, null, 2) + "\n",
  );
  if (skipped.length) {
    console.warn(
      `The following tests were explicitly marked as skipped and were not extracted:\n${skipped
        .map((f) => `- ${f}`)
        .join("\n")}`,
    );
  }
}
