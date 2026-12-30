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

import { afterEach, describe, expect, test, vi } from "vitest";
import * as api from "preprocessor-api";
import { PreprocessorContext } from "../../src/preprocessor/preprocessor-context";
import {
  CompilationUnit,
  createCompilationUnit,
} from "../../src/workspace/compilation-unit";
import {
  createTestWorkspace,
  defaultTestWorkspace,
  setDefaultTestWorkspace,
} from "../test-workspace";
import { UriUtils } from "../../src/utils/uri";
import { Severity } from "../../src/language-server/types";
import { VirtualFileSystemProvider } from "../../src/workspace/file-system-provider";
import { makeProcessGroup, makeProgramConfig } from "../config-fixtures";
import { deserializeProcessGroup } from "../../src/workspace/plugin-configuration-provider";

const uri = UriUtils.toUri("memory:///context-test.pli");

/** Builds a context backed by a real (but library-less) CompilationUnit. */
async function createContext(text: string): Promise<PreprocessorContext> {
  const unit = await createCompilationUnit(uri, defaultTestWorkspace());
  return new PreprocessorContext(uri, text, unit);
}

const workspaceUri = UriUtils.toUri("/workspace");
const mainUri = UriUtils.toUri("/workspace/main.pli");

/**
 * Builds a CompilationUnit whose workspace has a virtual `cpy` lib populated with the
 * given files (absolute paths), so `resolveInclude` can actually resolve names.
 */
async function setupIncludeWorkspace(
  files: Record<string, string>,
): Promise<CompilationUnit> {
  const vfs = new VirtualFileSystemProvider();
  const workspace = createTestWorkspace(vfs);
  setDefaultTestWorkspace(workspace);
  for (const [path, content] of Object.entries(files)) {
    await vfs.writeFile(UriUtils.toUri(path), content);
  }
  await workspace.config.init(workspaceUri);
  await workspace.config.setProcessGroupConfigs([
    makeProcessGroup({
      name: "default",
      libs: ["cpy"],
      includeExtensions: [".pli"],
    }),
  ]);
  workspace.config.setProgramConfigs(workspaceUri, [
    makeProgramConfig({ program: "*.pli", pgroup: "default" }),
  ]);
  return createCompilationUnit(mainUri, workspace);
}

afterEach(() => {
  setDefaultTestWorkspace(undefined);
});

describe("PreprocessorContext.build - no edits", () => {
  test("returns the input text verbatim with an identity-like source map", async () => {
    const context = await createContext("EXEC SQL X;");
    const { text, sourceMap } = context.build();
    expect(text).toBe("EXEC SQL X;");
    expect(sourceMap.mapToOriginal(0)).toEqual({ uri, offset: 0 });
    expect(sourceMap.mapToOriginal(10)).toEqual({ uri, offset: 10 });
  });

  test("handles empty input without producing an unusable map", async () => {
    const context = await createContext("");
    const { text, sourceMap } = context.build();
    expect(text).toBe("");
    expect(sourceMap.mapToOriginal(0)).toEqual({ uri, offset: 0 });
  });
});

describe("PreprocessorContext.build - replace", () => {
  test("a single replace splices the new text in and keeps the surrounding text verbatim", async () => {
    const context = await createContext("EXEC SQL X;");
    // Replace "SQL X" (offsets 5-9) with "DO; END;"
    context.replace({ start: 5, end: 10 }, "DO; END;");
    const { text, sourceMap } = context.build();

    expect(text).toBe("EXEC DO; END;;");
    expect(sourceMap.mapToOriginal(0)).toEqual({ uri, offset: 0 }); // "E" of EXEC, untouched
    expect(sourceMap.mapToOriginal(4)).toEqual({ uri, offset: 4 }); // space before the block
    expect(sourceMap.mapToOriginal(9)).toEqual({ uri, offset: 5 }); // inside "DO; END;"
    expect(sourceMap.mapToOriginal(13)).toEqual({ uri, offset: 10 }); // trailing ";"
  });

  test("local token offsets are translated to their final position in the generated text", async () => {
    const context = await createContext("EXEC SQL X;");
    context.replace({ start: 5, end: 10 }, "DO; END;", [
      {
        name: "X",
        // "X" sits at local offset 8 within the *original* text ("SQL X"), not the
        // replacement - use a token local to the replacement text ("DO; END;") instead,
        // e.g. pretend the call site wants to flag offsets 4-7 ("END;") within it.
        startOffset: 4,
        endOffset: 7,
        originalImage: "END;",
      },
    ]);
    const { sourceMap } = context.build();
    const segment = sourceMap.segmentAt(9); // "EXEC " (5 chars) + local offset 4 = 9
    expect(segment?.tokens?.[0]).toMatchObject({
      name: "X",
      startOffset: 9,
      endOffset: 12,
    });
  });

  test("multiple non-adjacent replaces compose correctly regardless of call order", async () => {
    const context = await createContext("AA%1BBB%2CC");
    // Call out of document order on purpose - build() must sort by offset.
    context.replace({ start: 7, end: 9 }, "TWO");
    context.replace({ start: 2, end: 4 }, "ONE");
    const { text, sourceMap } = context.build();

    expect(text).toBe("AAONEBBBTWOCC");
    expect(sourceMap.mapToOriginal(0)).toEqual({ uri, offset: 0 });
    expect(sourceMap.mapToOriginal(5)).toEqual({ uri, offset: 4 }); // "B" right after ONE
    expect(sourceMap.mapToOriginal(11)).toEqual({ uri, offset: 9 }); // "C" right after TWO
  });

  test("an overlapping edit is dropped with a diagnostic instead of throwing", async () => {
    const context = await createContext("ABCDEFGH");
    context.replace({ start: 2, end: 5 }, "X");
    context.insert(3, "Y"); // falls inside the previous replace's range
    // Edits come from external preprocessor plugins - a throw here would kill
    // tokenization of the whole document, so build() must degrade instead.
    const { text, diagnostics } = context.build();
    expect(text).toBe("ABXFGH");
    expect(diagnostics).toHaveLength(1);
    expect(diagnostics[0].severity).toBe(Severity.E);
    expect(diagnostics[0].message).toMatch(/overlapping/i);
    expect(diagnostics[0].uri).toBe(uri.toString());
    expect(diagnostics[0].range).toEqual({ start: 3, end: 3 });
  });

  test("an overlapping replace is dropped while the accepted edits still apply", async () => {
    const context = await createContext("ABCDEFGH");
    context.replace({ start: 2, end: 5 }, "X");
    context.replace({ start: 4, end: 6 }, "Y"); // overlaps the tail of the first replace
    const { text, diagnostics } = context.build();
    expect(text).toBe("ABXFGH");
    expect(diagnostics).toHaveLength(1);
    expect(diagnostics[0].range).toEqual({ start: 4, end: 6 });
  });
});

describe("PreprocessorContext.build - insert", () => {
  test("a zero-width insert splices text in without consuming any original characters", async () => {
    const context = await createContext("AB");
    context.insert(1, "X");
    const { text, sourceMap } = context.build();

    expect(text).toBe("AXB");
    expect(sourceMap.mapToOriginal(0)).toEqual({ uri, offset: 0 }); // A
    expect(sourceMap.mapToOriginal(1)).toEqual({ uri, offset: 1 }); // the inserted X
    expect(sourceMap.mapToOriginal(2)).toEqual({ uri, offset: 1 }); // B
  });

  test("two inserts at the same offset stack in call order", async () => {
    const context = await createContext("AB");
    context.insert(1, "X");
    context.insert(1, "Y");
    const { text } = context.build();
    expect(text).toBe("AXYB");
  });

  test("an insert immediately after a replace is not treated as an overlap", async () => {
    const context = await createContext("ABCD");
    context.replace({ start: 1, end: 3 }, "X"); // replaces "BC"
    context.insert(3, "Y"); // right after the replaced range, at "D"
    const { text } = context.build();
    expect(text).toBe("AXYD");
  });

  test("an insert at a replaced range's start sorts before the replace, regardless of recording order", async () => {
    const context = await createContext("ABCD");
    // Recorded replace-first - the zero-width insert must still land before the
    // consumed range instead of tripping the overlap guard.
    context.replace({ start: 1, end: 3 }, "X");
    context.insert(1, "Y");
    const { text } = context.build();
    expect(text).toBe("AYXD");
  });
});

describe("PreprocessorContext.pushDiagnostic", () => {
  test("diagnostics pushed before build() surface in the result", async () => {
    const context = await createContext("EXEC SQL X;");
    context.pushHostDiagnostic({
      severity: Severity.E,
      message: "test diagnostic",
    });
    const { diagnostics } = context.build();
    expect(diagnostics).toHaveLength(1);
    expect(diagnostics[0].message).toBe("test diagnostic");
  });

  test("an api-shaped diagnostic gets this context's uri and keeps its range", async () => {
    const context = await createContext("EXEC SQL X;");
    context.pushDiagnostic({
      severity: api.Severity.Error,
      message: "api diagnostic",
      code: "X1",
      range: { start: 9, end: 10 },
    });
    const { diagnostics } = context.build();
    // Without a uri and a non-empty range, DiagnosticsStore would silently drop it.
    expect(diagnostics[0].uri).toBe(uri.toString());
    expect(diagnostics[0].range).toEqual({ start: 9, end: 10 });
  });
});

describe("PreprocessorContext.resolveInclude", () => {
  test.each([undefined, "IBM-1047", "ibm1047", "UTF-8"])(
    "keeps the editor URI and the parsed include text together for encoding %s",
    async (encoding) => {
      const lib = "zowe-ds:/DEV/APP.PLI";
      const source = UriUtils.toUri(lib + "/ADDLEFT.pli");
      const view = source.with({ scheme: "pli-zowe-copybook" });
      const readDataset = vi.fn(async () => ({
        uri: view.toString(),
        text: " DCL DECODED FIXED;",
      }));
      const fs = Object.assign(new VirtualFileSystemProvider(true), {
        readDataset,
      });
      await fs.writeFile(source, " DCL NATIVE FIXED;");
      const workspace = createTestWorkspace(fs);
      await workspace.config.init(workspaceUri);
      await workspace.config.setProcessGroupConfigs([
        deserializeProcessGroup({
          name: "batch",
          libs: [lib],
          "include-extensions": [".pli"],
          "copybook-file-encoding": encoding,
        }),
      ]);
      workspace.config.setProgramConfigs(workspaceUri, [
        makeProgramConfig({ program: "*.pli", pgroup: "batch" }),
      ]);
      const unit = await createCompilationUnit(mainUri, workspace);
      const context = new PreprocessorContext(
        mainUri,
        "EXEC SQL INCLUDE ADDLEFT;",
        unit,
      );
      const nested = await context.resolveInclude("ADDLEFT");
      const native = encoding === "UTF-8";
      expect(readDataset).toHaveBeenCalledTimes(native ? 0 : 1);
      expect(nested?.text).toBe(
        native ? " DCL NATIVE FIXED;" : " DCL DECODED FIXED;",
      );
      expect(nested?.documentUri).toBe((native ? source : view).toString());
      const [attempt] = context.getIncludeAttempts();
      expect(attempt.document?.uri).toBe(nested?.documentUri);
    },
  );

  test("an unresolvable include (no process group/program config) returns undefined and a diagnostic, rather than throwing", async () => {
    const context = await createContext("EXEC SQL INCLUDE MISSING;");
    const included = await context.resolveInclude("MISSING");
    expect(included).toBeUndefined();

    const { diagnostics } = context.build();
    expect(diagnostics.length).toBeGreaterThan(0);
  });

  test("the unresolved-include diagnostic is anchored to the member name when ranges are given", async () => {
    const context = await createContext("EXEC SQL INCLUDE MISSING;");
    const included = await context.resolveInclude(
      "MISSING",
      { start: 0, end: 25 },
      { start: 17, end: 24 },
    );
    expect(included).toBeUndefined();

    const { diagnostics } = context.build();
    // Without uri + range, DiagnosticsStore drops the diagnostic and the user never
    // sees the failed include.
    expect(diagnostics[0].uri).toBe(uri.toString());
    expect(diagnostics[0].range).toEqual({ start: 17, end: 24 });
  });
});

describe("PreprocessorContext.resolveInclude - include cycles", () => {
  test("a self-include is rejected like a failed resolution instead of recursing", async () => {
    const unit = await setupIncludeWorkspace({
      "/workspace/cpy/self.pli": "EXEC SQL INCLUDE self;",
    });
    // Mimics what an engine does: process every nested context `include` returns and
    // act on its own include statements. Without the ancestor-chain guard this would
    // recurse without bound (nested context -> include -> nested context -> ...).
    const context = new PreprocessorContext(
      mainUri,
      "EXEC SQL INCLUDE self;",
      unit,
    );
    const included = await context.resolveInclude("self", {
      start: 0,
      end: 22,
    });
    // The first include of the file is legal - only the file's include of *itself*
    // (an ancestor) is blocked.
    expect(included).toBeDefined();
    const again = await included!.include(
      "self",
      { start: 0, end: included!.text.length },
      { start: 17, end: 21 },
    );
    expect(again).toBeUndefined();
    const { diagnostics } = included!.build();
    // Mirrors the macro %INCLUDE path: a recursive include raises the same
    // diagnostic as an unresolvable one.
    expect(diagnostics.some((d) => d.code?.includes("IBM1848"))).toBe(true);
    // The recursive attempt is recorded as unresolved.
    expect(included!.getIncludeAttempts()).toHaveLength(1);
    expect(included!.getIncludeAttempts()[0].uri).toBeUndefined();
  });

  test("a mutual A->B->A cycle is blocked at the closing edge", async () => {
    const unit = await setupIncludeWorkspace({
      "/workspace/cpy/a.pli": "EXEC SQL INCLUDE b;",
      "/workspace/cpy/b.pli": "EXEC SQL INCLUDE a;",
    });
    const main = new PreprocessorContext(mainUri, "EXEC SQL INCLUDE a;", unit);
    const a = await main.resolveInclude("a", { start: 0, end: 19 });
    expect(a).toBeDefined();
    const b = await a!.resolveInclude("b", { start: 0, end: 19 });
    expect(b).toBeDefined();
    // b including a again closes the cycle - a is an ancestor of b.
    const aAgain = await b!.resolveInclude("a", { start: 0, end: 19 });
    expect(aAgain).toBeUndefined();
    const { diagnostics } = b!.build();
    expect(diagnostics.some((d) => d.code?.includes("IBM1848"))).toBe(true);
  });

  test("including the same file twice sequentially (siblings) stays legal", async () => {
    const unit = await setupIncludeWorkspace({
      "/workspace/cpy/lib.pli": "DCL X FIXED;",
    });
    const main = new PreprocessorContext(
      mainUri,
      "EXEC SQL INCLUDE lib;\nEXEC SQL INCLUDE lib;",
      unit,
    );
    const first = await main.resolveInclude("lib", { start: 0, end: 21 });
    const second = await main.resolveInclude("lib", { start: 22, end: 43 });
    // A *sibling* re-include is not a cycle - only ancestor repeats are.
    expect(first).toBeDefined();
    expect(second).toBeDefined();
    expect(main.build().diagnostics).toHaveLength(0);
  });
});

describe("PreprocessorContext.resolveInclude - success path", () => {
  test("returns an unprocessed context with prepareText applied and records the attempt", async () => {
    const unit = await setupIncludeWorkspace({
      "/workspace/cpy/lib.pli": "dcl x;",
    });
    const prepareText = (text: string) => text.toUpperCase();
    const main = new PreprocessorContext(
      mainUri,
      "EXEC SQL INCLUDE lib;",
      unit,
      prepareText,
    );
    const included = await main.resolveInclude("lib", { start: 0, end: 21 });
    expect(included).toBeDefined();
    expect(included!.text).toBe("DCL X;");
    expect(included!.getEdits()).toHaveLength(0);
    // Attempt recorded with the resolved uri, the nested context and the *raw* document.
    const [attempt] = main.getIncludeAttempts();
    expect(attempt.uri?.toString()).toContain("lib.pli");
    expect(attempt.range).toEqual({ start: 0, end: 21 });
    expect(attempt.context).toBe(included);
    expect(attempt.document?.getText()).toBe("dcl x;");
  });
});

describe("PreprocessorContext.include", () => {
  test("splices the included file's build result in for the statement and surfaces its diagnostics", async () => {
    const unit = await setupIncludeWorkspace({
      "/workspace/cpy/lib.pli": "DCL X;",
    });
    const main = new PreprocessorContext(mainUri, "AB", unit);
    const nested = await main.include(
      "lib",
      { start: 1, end: 1 },
      { start: 1, end: 1 },
    );
    expect(nested).toBeDefined();
    nested!.pushHostDiagnostic({
      severity: Severity.W,
      message: "nested diag",
    });
    const { text, diagnostics, sourceMap } = main.build();
    // A zero-width statement range: no original character of "AB" is consumed.
    expect(text).toBe("ADCL X;B");
    expect(diagnostics.some((d) => d.message === "nested diag")).toBe(true);
    // The spliced span keeps the *included* file's own positions (foreign segment).
    const mapped = sourceMap.mapToOriginal(1);
    expect(mapped?.uri?.toString()).toContain("lib.pli");
    expect(mapped?.offset).toBe(0);
  });

  test("edits recorded on the nested context after include() returned are applied (lazy build)", async () => {
    const unit = await setupIncludeWorkspace({
      "/workspace/cpy/lib.pli": "DCL X;",
    });
    const main = new PreprocessorContext(mainUri, "AB", unit);
    const nested = await main.include(
      "lib",
      { start: 1, end: 1 },
      { start: 1, end: 1 },
    );
    // What an engine does: process the included text once it has the context.
    nested!.replace({ start: 4, end: 5 }, "Y");
    expect(main.build().text).toBe("ADCL Y;B");
  });

  test("an unresolvable include still blanks the statement and records its tokens", async () => {
    const context = await createContext("EXEC SQL INCLUDE MISSING; X");
    const member: api.Token = {
      image: "MISSING",
      semanticsKind: api.SemanticsKind.Identifier,
      range: { start: 17, end: 24 },
    };
    await context.include("MISSING", { start: 0, end: 25 }, member.range, [
      member,
    ]);
    const { text, diagnostics } = context.build();
    expect(text).toBe(" X");
    expect(diagnostics[0].range).toEqual({ start: 17, end: 24 });
    expect(context.getEdits()[0].apiTokens).toEqual([member]);
  });
});
