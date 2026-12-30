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
import {
  datasetViewScheme,
  readDataset,
  registerDatasetViews,
} from "../src/extension/dataset-text";

const source = URI.parse("zowe-ds:/DEV/APP.PLI/ADDLEFT.pli");
const view = source.with({ scheme: datasetViewScheme });
const readFile = vi.fn<(uri: URI) => Promise<Uint8Array>>();
const textDocuments: { uri: URI; isDirty: boolean; getText(): string }[] = [];

const hooks = vi.hoisted(() => ({}) as Record<string, (arg: any) => void>);

vi.mock("vscode", () => {
  const hook = (name: string) => (listener: (arg: any) => void) => {
    hooks[name] = listener;
  };
  return {
    Uri: { parse: (uri: string) => URI.parse(uri) },
    RelativePattern: class {},
    Disposable: { from: () => ({}) },
    EventEmitter: class {
      private listeners: ((arg: unknown) => void)[] = [];
      event = (listener: (arg: unknown) => void) =>
        this.listeners.push(listener);
      fire = (arg: unknown) => this.listeners.forEach((l) => l(arg));
    },
    workspace: {
      get fs() {
        return { readFile };
      },
      get textDocuments() {
        return textDocuments;
      },
      createFileSystemWatcher: () => ({ onDidChange: hook("changed") }),
      onDidSaveTextDocument: hook("saved"),
      onDidChangeTextDocument: hook("edited"),
      onDidOpenTextDocument: hook("opened"),
      registerTextDocumentContentProvider: vi.fn(),
    },
  };
});

beforeEach(() => {
  readFile.mockReset();
  textDocuments.length = 0;
});

test("the parser and the decoded view read the same IBM-1047 member", async () => {
  readFile.mockResolvedValue(
    new Uint8Array([
      0x40, 0x6c, 0xc4, 0xc3, 0xd3, 0x40, 0xe7, 0x40, 0xc6, 0xc9, 0xe7, 0xc5,
      0xc4, 0x5e, 0x15, 0xad, 0xbd, 0x5f, 0xb0, 0x4f, 0x15,
    ]),
  );
  const file = await readDataset(source);
  expect(file).toEqual({
    uri: view.toString(),
    text: " %DCL X FIXED;\n[]^¬|\n",
    ebcdic: true,
  });
  expect(await readDataset(view)).toEqual(file);
  expect(readFile.mock.calls.map(([uri]) => uri.toString())).toEqual([
    source.toString(),
    source.toString(),
  ]);
});

test("translated UTF-8 keeps the native Zowe editor and line endings", async () => {
  const text = " DCL X CHAR(1) INIT('é');\r\n";
  readFile.mockResolvedValue(new TextEncoder().encode(text));
  expect(await readDataset(source)).toEqual({
    uri: source.toString(),
    text,
    ebcdic: false,
  });
});

test("translated text with host record delimiters only needs newline conversion", async () => {
  readFile.mockResolvedValue(new TextEncoder().encode(" PUT LIST(X);\x15"));
  expect(await readDataset(source)).toEqual({
    uri: view.toString(),
    text: " PUT LIST(X);\n",
    ebcdic: false,
  });
});

test("blank EBCDIC records remain blank", async () => {
  readFile.mockResolvedValue(Uint8Array.of(0x40, 0x40, 0x15));
  expect((await readDataset(source)).text).toBe("  \n");
});

const encodings: Record<string, number> = { " ": 0x40, ";": 0x5e };
/** Encodes upper-case letters, digits, blanks and semicolons. */
const ebcdic = (text: string) =>
  Array.from(text, (ch) => {
    const code = ch.charCodeAt(0);
    if (ch in encodings) return encodings[ch];
    if (ch <= "9") return 0xf0 + code - 48;
    if (ch <= "I") return 0xc1 + code - 65;
    if (ch <= "R") return 0xd1 + code - 74;
    return 0xe2 + code - 83;
  });

test("text translated to a single-byte code page is not decoded as EBCDIC", async () => {
  const text = " /* caf\xe9 */ DCL X FIXED;\n";
  readFile.mockResolvedValue(Uint8Array.from(text, (ch) => ch.charCodeAt(0)));
  expect(await readDataset(source)).toEqual({
    uri: source.toString(),
    text: text.replace("\xe9", "\ufffd"),
    ebcdic: false,
  });
});

test("fixed-length records without delimiters become lines", async () => {
  const lines = [" DCL X FIXED;", "", " DCL Y FIXED;"].map((l) => l.padEnd(80));
  readFile.mockResolvedValue(Uint8Array.from(lines.flatMap(ebcdic)));
  expect((await readDataset(source)).text).toBe(lines.join("\n") + "\n");
  readFile.mockResolvedValue(new Uint8Array(160).fill(0x40));
  expect((await readDataset(source)).text).toBe(
    (" ".repeat(80) + "\n").repeat(2),
  );
});

test("length-prefixed records become lines", async () => {
  const lines = [" DCL X FIXED;", " DCL LONGER FIXED;"];
  readFile.mockResolvedValue(
    Uint8Array.from(lines.flatMap((l) => [0, 0, 0, l.length, ...ebcdic(l)])),
  );
  expect((await readDataset(source)).text).toBe(lines.join("\n") + "\n");
});

test("an open view never hides the current member content", async () => {
  textDocuments.push({ uri: view, isDirty: false, getText: () => " OLD;" });
  readFile.mockResolvedValue(Uint8Array.from([...ebcdic(" NEW;"), 0x15]));
  expect((await readDataset(source)).text).toBe(" NEW;\n");
});

test("unsaved edits are used with converted newlines", async () => {
  let text = " DCL Y FIXED;";
  textDocuments.push({ uri: source, isDirty: true, getText: () => text });
  expect(await readDataset(source)).toEqual({
    uri: source.toString(),
    text,
    ebcdic: false,
  });
  text = " DCL Y FIXED;\x15 DCL Z FIXED;";
  expect(await readDataset(source)).toEqual({
    uri: view.toString(),
    text: " DCL Y FIXED;\n DCL Z FIXED;",
    ebcdic: false,
  });
  expect(readFile).not.toHaveBeenCalled();
});

test("unsaved edits of undecodable host bytes are ignored", async () => {
  textDocuments.push({
    uri: source,
    isDirty: true,
    getText: () => "@\ufffd\ufffd\ufffd;",
  });
  readFile.mockResolvedValue(Uint8Array.from([...ebcdic(" DCL X;"), 0x15]));
  expect((await readDataset(source)).text).toBe(" DCL X;\n");
});

test("changed members refresh the view and are reported", () => {
  const changed = vi.fn();
  const refreshed = vi.fn();
  registerDatasetViews(changed);
  const [, provider] = vi.mocked(
    vscode.workspace.registerTextDocumentContentProvider,
  ).mock.calls[0];
  provider.onDidChange!(refreshed);

  hooks.changed(source);
  hooks.saved({ uri: source });
  expect(changed.mock.calls).toEqual([[source], [source]]);
  hooks.edited({ document: { uri: source } });
  hooks.saved({ uri: URI.parse("file:///a.pli") });
  hooks.changed(URI.parse("file:///a.pli"));
  expect(changed).toHaveBeenCalledTimes(2);
  expect(refreshed.mock.calls.map(([uri]) => uri.toString())).toEqual(
    Array(3).fill(view.toString()),
  );
});
