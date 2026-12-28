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

import { readdirSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { HarnessTest, UnnamedFile } from "./types";
import { PliTestFile } from "../utils";
import { fixtureSets, type FixtureSet } from "./fixture-sets";

export const frameworkFileName = "framework.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * The root of the project.
 */
export const projectRoot = path.join(__dirname, "../../../..");

export const testsPath = path.dirname(__dirname);
export const harnessPath = __dirname;

export function fixtureSet(relativePath: string): FixtureSet {
  const directory = relativePath.split(path.sep)[0];
  const set = fixtureSets.find((name) => name === directory);
  if (!set)
    throw new Error(`Expected a fourslash fixture, got ${relativePath}`);
  return set;
}

export function getTestFiles(): string[] {
  return fixtureSets.flatMap((set) =>
    readdirSync(path.join(testsPath, set), {
      recursive: true,
      encoding: "utf8",
    })
      .filter((file) => file.endsWith(".ts") && file !== frameworkFileName)
      .map((file) => path.join(set, file)),
  );
}

/**
 * Get the files to load for a harness test.
 *
 * @param testFile - The test file to get the files for.
 * @returns The files to load for the harness test.
 */
export function getFiles(testFile: HarnessTest): PliTestFile[] {
  return Array.from(testFile.files.entries()).map(([uri, file]) => ({
    uri: uri,
    content: file.content,
  }));
}

export function getFileName(
  fileName: string | undefined,
): string | UnnamedFile {
  if (fileName === undefined) {
    return UnnamedFile;
  }

  return fileName;
}
