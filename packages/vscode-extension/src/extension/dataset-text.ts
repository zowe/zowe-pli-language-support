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

import * as vscode from "vscode";
import { DatasetViewUriSchema as datasetViewScheme } from "pli-language";

export { datasetViewScheme };

// IBM-1047 indexed by byte, as in the Zowe COBOL extension. The browser
// TextDecoder does not support EBCDIC.
const ibm1047 =
  "\x00\x01\x02\x03\x9c\x09\x86\x7f\x97\x8d\x8e\x0b\x0c\x0d\x0e\x0f" +
  "\x10\x11\x12\x13\x9d\x85\x08\x87\x18\x19\x92\x8f\x1c\x1d\x1e\x1f" +
  "\x80\x81\x82\x83\x84\x0a\x17\x1b\x88\x89\x8a\x8b\x8c\x05\x06\x07" +
  "\x90\x91\x16\x93\x94\x95\x96\x04\x98\x99\x9a\x9b\x14\x15\x9e\x1a" +
  " \xa0âäàáãåçñ¢.<(+|" +
  "&éêëèíîïìß!$*);^" +
  "-/ÂÄÀÁÃÅÇÑ¦,%_>?" +
  "øÉÊËÈÍÎÏÌ\x60:#@'=\"" +
  "Øabcdefghi«»ðýþ±" +
  "°jklmnopqrªºæ¸Æ¤" +
  "µ~stuvwxyz¡¿Ð[Þ®" +
  "¬£¥·©§¶¼½¾Ý¨¯]´×" +
  "{ABCDEFGHI\xadôöòóõ" +
  "}JKLMNOPQR¹ûüùúÿ" +
  "\\÷STUVWXYZ²ÔÖÒÓÕ" +
  "0123456789³ÛÜÙÚ\x9f";

const utf8 = new TextDecoder("utf-8", { fatal: true });

export interface DatasetText {
  /** The native member, or its view if the text differs from the native editor. */
  uri: string;
  text: string;
  /** The member holds host bytes, so its native editor shows no readable text. */
  ebcdic: boolean;
}

/**
 * Invalid UTF-8 alone does not prove EBCDIC: a member translated to a single-byte
 * code page fails to decode as well. Blanks, letters and digits, which make up
 * most of any source, have disjoint values in ASCII and EBCDIC.
 */
function looksEbcdic(bytes: Uint8Array): boolean {
  let score = 0;
  for (const byte of bytes) {
    if (byte === 0x40 || (byte > 0x80 && /[a-z0-9]/i.test(ibm1047[byte]))) {
      score++;
    } else if (/[ a-z0-9]/i.test(String.fromCharCode(byte)) && byte < 0x80) {
      score--;
    }
  }
  return score > 0;
}

/** Splits host bytes that carry no newlines into their records. */
function splitRecords(bytes: Uint8Array): Uint8Array[] | undefined {
  // Zowe's "record" encoding puts a 4-byte length in front of every record.
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const records: Uint8Array[] = [];
  let offset = 0;
  while (offset + 4 <= bytes.length) {
    const end = offset + 4 + view.getUint32(offset);
    if (end > bytes.length) break;
    records.push(bytes.subarray(offset + 4, end));
    offset = end;
  }
  if (records.length > 0 && offset === bytes.length) return records;

  // A binary read of a fixed-length library has no delimiters at all. The file
  // system API does not expose the record length; source libraries use 80.
  if (
    bytes.length === 0 ||
    bytes.length % 80 !== 0 ||
    bytes.includes(0x15) ||
    bytes.includes(0x25)
  ) {
    return undefined;
  }
  return Array.from({ length: bytes.length / 80 }, (_, index) =>
    bytes.subarray(index * 80, (index + 1) * 80),
  );
}

function decodeIbm1047(bytes: Uint8Array): string {
  const decode = (part: Uint8Array) =>
    Array.from(part, (byte) => ibm1047[byte])
      .join("")
      .replace(/\x85/g, "\n");
  const records = splitRecords(bytes);
  return records
    ? records.map((record) => decode(record) + "\n").join("")
    : decode(bytes);
}

export async function readDataset(uri: vscode.Uri): Promise<DatasetText> {
  const source = uri.with({ scheme: "zowe-ds" });
  const nativeUri = source.toString();
  const viewUri = source.with({ scheme: datasetViewScheme }).toString();
  // Some providers translate the text but leave host newlines intact.
  const translated = (text: string): DatasetText =>
    text.includes("\x15")
      ? { uri: viewUri, text: text.replace(/\x15/g, "\n"), ebcdic: false }
      : { uri: nativeUri, text, ebcdic: false };

  const dirty = vscode.workspace.textDocuments.find(
    (doc) => doc.isDirty && doc.uri.toString() === nativeUri,
  );
  const edited = dirty?.getText();
  // Edits on top of undecodable host bytes are not usable source text.
  if (edited !== undefined && !edited.includes("\ufffd")) {
    return translated(edited);
  }

  const bytes = await vscode.workspace.fs.readFile(source);
  let text: string | undefined;
  try {
    text = utf8.decode(bytes);
    // Blank EBCDIC records (0x40 padding, with or without NL) are valid UTF-8.
    if (
      /^[@\x15]+$/.test(text) &&
      (text.includes("\x15") || text.length % 80 === 0)
    ) {
      text = undefined;
    }
  } catch {
    // Keep the text that the native editor shows unless these are host bytes.
    if (!looksEbcdic(bytes)) text = new TextDecoder().decode(bytes);
  }
  if (text !== undefined) return translated(edited ?? text);
  return { uri: viewUri, text: decodeIbm1047(bytes), ebcdic: true };
}

/**
 * @param onMemberChanged Called when a member was saved or changed on the host.
 *   These events do not reach the language server through its workspace watcher.
 */
export function registerDatasetViews(
  onMemberChanged: (uri: vscode.Uri) => void,
): vscode.Disposable {
  const viewChanged = new vscode.EventEmitter<vscode.Uri>();
  const refreshView = (uri: vscode.Uri) =>
    viewChanged.fire(uri.with({ scheme: datasetViewScheme, query: "" }));
  const memberChanged = (uri: vscode.Uri) => {
    if (uri.scheme !== "zowe-ds") return;
    refreshView(uri);
    onMemberChanged(uri);
  };
  const watcher = vscode.workspace.createFileSystemWatcher(
    new vscode.RelativePattern(vscode.Uri.parse("zowe-ds:/"), "**/*"),
    true,
    false,
    true,
  );
  return vscode.Disposable.from(
    viewChanged,
    watcher,
    watcher.onDidChange(memberChanged),
    vscode.workspace.onDidSaveTextDocument((doc) => memberChanged(doc.uri)),
    vscode.workspace.onDidChangeTextDocument(({ document }) => {
      if (document.uri.scheme === "zowe-ds") refreshView(document.uri);
    }),
    vscode.workspace.registerTextDocumentContentProvider(datasetViewScheme, {
      onDidChange: viewChanged.event,
      async provideTextDocumentContent(uri) {
        return (await readDataset(uri)).text;
      },
    }),
    vscode.workspace.onDidOpenTextDocument((doc) => {
      if (doc.uri.scheme === datasetViewScheme && doc.languageId !== "pli") {
        void vscode.languages.setTextDocumentLanguage(doc, "pli");
      }
    }),
  );
}
