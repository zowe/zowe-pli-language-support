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

/*
 * For a detailed explanation regarding each configuration property and type check, visit:
 * https://vitest.dev/config/
 */
import { env } from "process";
import { fileURLToPath } from "url";
import { defineConfig, type TestUserConfig } from "vitest/config";
import { getJobcardPath } from "./scripts/jobcard-paths.mts";

export default defineConfig(async ({ mode }) => ({
  resolve: {
    alias: [
      {
        // Extension tests import the flow diagram protocol through the package entry point;
        // use its source so the tests don't depend on a prior build of `pli-language`.
        find: /^pli-language\/flow-diagram$/,
        replacement: fileURLToPath(
          new URL(
            "./packages/language/src/flow-diagram/flow-diagram-protocol.ts",
            import.meta.url,
          ),
        ),
      },
    ],
  },
  test: {
    ...(mode === "compiler-listings" && {
      reporters: [
        "default",
        "./packages/language/test/fourslash-harness/listing-reporter.ts",
      ],
      env: {
        TEST_COMPILER_OUTPUT: await getJobcardPath("TEST_COMPILER_OUTPUT"),
      },
    }),
    deps: {
      interopDefault: true,
    },
    watchTriggerPatterns: [
      {
        pattern: /packages\/preprocessor-cics\/src\/test\/positives\.txt$/,
        testsToRun: () => {
          return ["packages/preprocessor-cics/src/test/positives.test.ts"];
        },
      },
      {
        pattern: /packages\/preprocessor-db2\/test\/positives\.sql$/,
        testsToRun: () => {
          return ["packages/preprocessor-db2/test/positives.test.ts"];
        },
      },
      {
        pattern: /packages\/language\/test\/fourslash(?:-invalid)?\/.*\.ts$/,
        testsToRun: (file) => {
          env.HARNESS_TEST_FILE = file;
          return ["packages/language/test/fourslash-harness/execute.test.ts"];
        },
      },
    ],
    include: ["packages/**/test/**/*.test.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      include: ["packages/language/src/**/*.ts"],
      thresholds: {
        lines: 83,
        statements: 83,
        branches: 75,
        functions: 65,
      },
    },
  } satisfies TestUserConfig,
}));
