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

import path from "path";
import { afterEach, describe, test } from "vitest";
import { parseHarnessTestFile } from "./harness-parser";
import { runHarnessTest } from "./harness-runner";
import { createExpectedTokensWrapper, getWrappers } from "./wrapper";
import {
  extractTestModeFromFileName,
  HarnessTest,
  HarnessTestMode,
} from "./types";
import { LocationOverride, TestBuilder } from "../test-builder";
import { createTestBuilderHarnessImplementation } from "./implementation/test-builder";
import {
  createTestWorkspace,
  defaultTestWorkspace,
  setDefaultTestWorkspace,
} from "../test-workspace";
import { HarnessTesterInterface } from "./harness-interface";
import { UriUtils } from "../../src/utils/uri";
import { VirtualFileSystemProvider } from "../../src/workspace/file-system-provider";
import {
  fixtureSet,
  getFiles,
  getTestFiles,
  projectRoot,
  testsPath,
} from "./utils";
import { checkCompilerRC } from "./fixture-sets";
import { createCompilerTestHarnessImplementation } from "./implementation/compiler-test-builder";
import {
  CompilerTestBuilder,
  indexCompilerListings,
} from "../compiler-test-builder";

afterEach(async () => {
  defaultTestWorkspace().config.setProgramConfigs(UriUtils.toUri(""), []);
  await defaultTestWorkspace().config.setProcessGroupConfigs([]);
  setDefaultTestWorkspace(undefined);
});

function getLocationOverrides(
  testFile: HarnessTest,
  path: string,
): Record<string, LocationOverride> {
  return Object.fromEntries(
    Array.from(testFile.files.entries()).map(([uri, file]) => [
      uri,
      {
        uri: path,
        lineOffset: file.lineOffset,
        characterOffset: file.characterOffset,
      },
    ]),
  );
}

interface FileTree {
  [key: string]: FileTree | string[];
  _files: string[];
}

function getFileTree(files: string[]): FileTree {
  const tree: FileTree = { _files: [] };
  for (const file of files) {
    const segments = file.split(path.sep);
    let current = tree;
    for (let i = 0; i < segments.length; i++) {
      const segment = segments[i];
      if (i === segments.length - 1) {
        current._files.push(segment);
      } else {
        if (!current[segment]) {
          current[segment] = { _files: [] };
        }
        current = current[segment] as FileTree;
      }
    }
  }
  return tree;
}

/**
 * Get all test files in the `tests` directory, parse them, and create a
 * vitest test for each test.
 */
function runHarnessTests() {
  const files = getTestFiles();

  // Get a tree with all files sorted into their relative path.
  const fileTree = getFileTree(files);

  const traverseFileTree = (tree: FileTree, currentPath: string) => {
    for (const key in tree) {
      if (key === "_files") {
        continue;
      }
      describe(key, () => {
        traverseFileTree(tree[key] as FileTree, path.join(currentPath, key));
      });
    }
    for (const file of tree._files) {
      const filepath = path.join(currentPath, file);
      const fullPath = path.resolve(testsPath, filepath);
      runSingleHarnessTest(fullPath);
    }
  };

  traverseFileTree(fileTree, "");
}

/**
 * Run a single harness test file.
 *
 * @param filePath - The path to the test file.
 */
function runSingleHarnessTest(filePath: string, timeout = 10_000) {
  const relativePath = path.relative(testsPath, filePath);
  const set = fixtureSet(relativePath);
  // e.g. 'packages/language/test/fourslash/linker/implicit-declaration.ts'
  const relativePathToProjectRoot = path.relative(projectRoot, filePath);
  const testName = path.basename(relativePath);

  const testMode = extractTestModeFromFileName(testName);
  let testFn: typeof test.todo = test;
  if (testMode === HarnessTestMode.Todo) {
    testFn = test.todo;
  } else if (testMode === HarnessTestMode.Skip) {
    testFn = test.skip;
  } else if (testMode === HarnessTestMode.Fail) {
    testFn = test.fails;
  }

  testFn(
    `${testName}`,
    {
      timeout,
      meta: { fixture: filePath, fixtureSet: set },
    },
    async (testRun) => {
      const wrappers = getWrappers();
      const testFile = await parseHarnessTestFile(relativePath, filePath, {
        wrappers,
      });

      const locationOverrides = getLocationOverrides(
        testFile,
        relativePathToProjectRoot,
      );

      // We want to load the files in reverse order, so that the included files are inserted in the correct order.
      const files = getFiles(testFile).toReversed();
      // Tests tagged with `@wrapTokens` describe the preprocessor output without the wrapper's header/footer.
      const lastFile = Array.from(testFile.files.values()).at(-1);
      const wrapTokens = createExpectedTokensWrapper(
        testFile.tags["wrapTokens"] === "true" && lastFile?.wrap
          ? wrappers[lastFile.wrap]
          : undefined,
      );
      let implementation: HarnessTesterInterface;
      if (findCompilerListing) {
        if (testFile.tags["compiler"] !== "true") {
          // If the test is not marked as a compiler test, simply skip it
          testRun.skip();
        }
        testRun.task.meta.pliFilename = UriUtils.basename(
          UriUtils.toUri(files[0].uri),
        );
        // Compiler fixtures describe their intent immediately above the @compiler directive.
        const note = testFile.commands.match(
          /((?:^\/\/ [^@\r\n][^\r\n]*\r?\n)+)^\/\/\s*@compiler\b/m,
        );
        testRun.task.meta.fixtureNote = note?.[1]
          .trimEnd()
          .replace(/^\/\/ /gm, "")
          .replace(/\r?\n/g, " ");
        const testBuilder = await CompilerTestBuilder.create(
          files,
          findCompilerListing,
        );
        testRun.task.meta.listing = testBuilder.evidence;
        // Older positive listings can omit the component summary.
        if (
          set === "fourslash-invalid" ||
          testBuilder.evidence.rc !== undefined
        )
          checkCompilerRC(set, testBuilder.evidence.rc);
        implementation = await createCompilerTestHarnessImplementation(
          testBuilder,
          wrapTokens,
        );
      } else {
        const fs = new VirtualFileSystemProvider(
          testFile.tags["case-sensitive"] === "true",
        );
        setDefaultTestWorkspace(createTestWorkspace(fs));
        const testBuilder = await TestBuilder.create(files, {
          fs,
          validate: true,
          locationOverrides,
          // Keep the plugin configuration loaded after the build so that
          // config-dependent features (e.g. UnknownProcessGroup quick fixes)
          // can be exercised by harness tests. The afterEach hook above resets
          // the workspace config between tests, so this can't leak across tests.
          preservePluginConfiguration: true,
          // Skip default config creation if @noDefaultConfig directive is present
          noDefaultConfig: testFile.tags["noDefaultConfig"] === "true",
        });
        implementation = createTestBuilderHarnessImplementation(
          testBuilder,
          wrapTokens,
        );
      }

      await runHarnessTest(testFile, implementation);
    },
  );
}

/**
 * Used by launch.json to run a single test file
 */
const { HARNESS_TEST_FILE } = process.env;
/**
 * Used by the compiler tests, not set by the normal test runs
 */
const { TEST_COMPILER_OUTPUT } = process.env;
const findCompilerListing = TEST_COMPILER_OUTPUT
  ? indexCompilerListings(TEST_COMPILER_OUTPUT)
  : undefined;

/**
 * If HARNESS_TEST_FILE is set, run the test file specified by the environment variable.
 */
if (!HARNESS_TEST_FILE) {
  describe("Harness tests", runHarnessTests);
} else {
  const fullPath = path.resolve(HARNESS_TEST_FILE);
  runSingleHarnessTest(fullPath, 600_000); // 10 minute timeout for debugging
}
