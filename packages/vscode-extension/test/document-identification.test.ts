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

import { beforeEach, expect, test, vi } from "vitest";
import * as vscode from "vscode";
import { URI } from "../../language/src/utils/uri";
import { registerPliDocumentIdentifier } from "../src/extension/document-identification";

const readFile = vi.fn<() => Promise<Uint8Array>>();

vi.mock("vscode", () => ({
  Uri: { parse: (uri: string) => URI.parse(uri) },
  Disposable: { from: () => ({}) },
  TabInputTextDiff: class {},
  workspace: {
    textDocuments: [],
    get fs() {
      return { readFile };
    },
    onDidOpenTextDocument: vi.fn(),
    openTextDocument: vi.fn(async (uri) => ({
      uri,
      validateRange: (range: unknown) => range,
    })),
  },
  window: {
    activeTextEditor: undefined,
    tabGroups: { activeTabGroup: { activeTab: undefined } },
    onDidChangeActiveTextEditor: vi.fn(),
    showTextDocument: vi.fn(),
  },
}));

const source = "zowe-ds:/DEV/APP.PLI/ADDLEFT.pli";
const window = vscode.window as any;
let ibm1047: boolean | undefined;
let configReloaded: () => void;

const client = {
  sendRequest: vi.fn(async () => ({
    existing: false,
    programMatch: "none",
    ibm1047,
  })),
  onNotification: (_method: string, handler: () => void) => {
    configReloaded = handler;
  },
  warn: vi.fn(),
};

/** Starts the extension with `uri` in the active editor. */
async function start(uri = source, text = "\ufffd\ufffd") {
  window.activeTextEditor = {
    document: {
      uri: URI.parse(uri),
      isDirty: false,
      languageId: "pli",
      getText: () => text,
    },
  };
  registerPliDocumentIdentifier(client as any);
  await settle();
}
const settle = () => new Promise((resolve) => setTimeout(resolve));

beforeEach(() => {
  vi.clearAllMocks();
  ibm1047 = true;
  window.tabGroups.activeTabGroup.activeTab = undefined;
  // " DCL" in EBCDIC
  readFile.mockResolvedValue(Uint8Array.of(0x40, 0xc4, 0xc3, 0xd3, 0x15));
});

test("a raw member opens in its decoded view", async () => {
  await start();
  expect(window.showTextDocument).toHaveBeenCalledTimes(1);
});

test("an open member is decoded once its library gets configured", async () => {
  ibm1047 = undefined;
  await start();
  expect(window.showTextDocument).not.toHaveBeenCalled();
  ibm1047 = true;
  configReloaded();
  await settle();
  expect(window.showTextDocument).toHaveBeenCalledTimes(1);
});

test("translated members stay in the editable native editor", async () => {
  await start(source, " DCL X FIXED;\x15");
  readFile.mockResolvedValue(
    Uint8Array.from(" /* \xe9 */\x15", (ch) => ch.charCodeAt(0)),
  );
  await start(source, " /* \ufffd */\x15");
  expect(window.showTextDocument).not.toHaveBeenCalled();
});

test("diff and conflict editors are left alone", async () => {
  await start(source + "?conflict=true");
  window.tabGroups.activeTabGroup.activeTab = {
    input: new (vscode.TabInputTextDiff as any)(),
  };
  await start();
  expect(window.showTextDocument).not.toHaveBeenCalled();
});
