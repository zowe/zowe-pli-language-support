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

import { readFile } from "node:fs/promises";

export const jobcard = new URL("./jobcard/", import.meta.url);
export type JobcardValues = typeof import("./jobcard/values.example.json");

export async function readJobcardValues(file?: string): Promise<JobcardValues> {
  try {
    return JSON.parse(
      await readFile(file ?? new URL("values.json", jobcard), "utf8"),
    );
  } catch (error) {
    if (
      file === undefined &&
      (error as NodeJS.ErrnoException).code === "ENOENT"
    ) {
      throw new Error(
        "Copy scripts/jobcard/values.example.json to scripts/jobcard/values.json and configure your mainframe target and output paths.",
      );
    }
    throw error;
  }
}

export async function getJobcardPath(
  key: "GENERATED_SRC" | "TEST_COMPILER_OUTPUT",
): Promise<string> {
  const values = await readJobcardValues();
  const value = values[key];
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(
      `Set ${key} to a directory path in scripts/jobcard/values.json`,
    );
  }
  return value;
}
