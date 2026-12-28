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
 *
 */

import path from "node:path";
import { extractCompilerTestFiles } from "../packages/language/test/fourslash-harness/extractor";
import { getJobcardPath } from "./jobcard-paths.mts";

const targetDir = process.argv[2] ?? (await getJobcardPath("GENERATED_SRC"));
if (!targetDir) {
  console.error("Usage: extract-compiler-tests <target-directory>");
  process.exit(1);
}

await extractCompilerTestFiles(path.resolve(targetDir));
