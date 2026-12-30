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

import { beforeEach, describe, expect, test, vi } from "vitest";
import { FileChangeType } from "vscode-languageserver";
import { TextDocument } from "vscode-languageserver-textdocument";
import { TestGlobalConfigLoader, VirtualFileSystemProvider } from "../../src";
import { renameRequest } from "../../src/language-server/rename-request";
import {
  EditorDocuments,
  resetDocumentProviders,
} from "../../src/language-server/text-documents";
import { LongRunningOperationImpl } from "../../src/utils/promises";
import { UriUtils } from "../../src/utils/uri";
import { CompilationUnitHandler } from "../../src/workspace/compilation-unit";
import { deserializeProcessGroup } from "../../src/workspace/plugin-configuration-provider";
import { makeProgramConfig } from "../config-fixtures";

const program = UriUtils.toUri("memory:///test/prog.pli");
const member = UriUtils.toUri("zowe-ds:/DEV/APP.PLI/ADDLEFT.pli");
const view = member.with({ scheme: "pli-zowe-copybook" });
const programText = ` PROG: PROC;
 %INCLUDE ADDLEFT;
 CUST_ID = 1;
 END;`;

describe("Programs including a decoded Zowe member", () => {
  const readDataset = vi.fn();
  let handler: CompilationUnitHandler;

  const settled = async () => {
    await handler.globalMutex.read(async () => {});
    const unit = handler.getCompilationUnit(program)!;
    await unit.mutex.read(async () => {});
    return unit;
  };

  beforeEach(async () => {
    readDataset.mockReset();
    readDataset.mockResolvedValue({
      uri: view.toString(),
      text: " DCL CUST_ID FIXED;",
    });
    const fs = Object.assign(new VirtualFileSystemProvider(true), {
      readDataset,
    });
    await fs.writeFile(member, "");
    resetDocumentProviders(fs);
    handler = new CompilationUnitHandler(
      fs,
      new TestGlobalConfigLoader({}),
      LongRunningOperationImpl.Dummy,
    );
    const connection = {
      sendDiagnostics: vi.fn(),
      sendNotification: vi.fn(),
      languages: { semanticTokens: { refresh: vi.fn() } },
    };
    Object.assign(handler, { connection });
    await handler.initializeFallbackFolder();
    const root = UriUtils.toUri("memory:///test");
    const { config } = await handler.initializeWorkspaceFolder(root);
    await config.setProcessGroupConfigs([
      deserializeProcessGroup({
        name: "batch",
        libs: ["zowe-ds:/DEV/APP.PLI"],
        "include-extensions": [".pli"],
      }),
    ]);
    config.setProgramConfigs(root, [
      makeProgramConfig({ program: "*.pli", pgroup: "batch" }),
    ]);
    handler.markReady();
    EditorDocuments.set(
      TextDocument.create(program.toString(), "pli", 0, programText),
    );
    await handler.updateUri(program);
    const unit = await settled();
    expect([...unit.services.files.keys()]).toContain(view.toString());
    expect(readDataset).toHaveBeenCalledTimes(1);
  });

  test("are analyzed again when the native member is edited", async () => {
    await handler.updateUri(member);
    await settled();
    expect(readDataset).toHaveBeenCalledTimes(2);
  });

  test("are analyzed again when the member changes on the host", async () => {
    await handler.triggerOnFileChange({
      changes: [{ uri: member.toString(), type: FileChangeType.Changed }],
    });
    await settled();
    expect(readDataset).toHaveBeenCalledTimes(2);
  });

  test("refuse to rename a variable that is declared in the member", async () => {
    const unit = await settled();
    expect(
      renameRequest(unit, program, programText.indexOf("CUST_ID")),
    ).toEqual({ kind: "readonly", name: "CUST_ID" });
  });
});
