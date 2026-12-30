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
import { Settings } from "./settings";
import { BaseLanguageClient } from "vscode-languageclient";
import { Messages, UriUtils } from "pli-language";
import { onNotification, sendRequest } from "./messages";
import { datasetViewScheme, readDataset } from "./dataset-text";

export function registerPliDocumentIdentifier(
  lc: BaseLanguageClient,
  onBecamePli?: (document: vscode.TextDocument) => void,
) {
  const proposedFiles = new Set<string>();
  // Some files might be opened before the extension starts up
  for (const document of vscode.workspace.textDocuments) {
    checkFileType(proposedFiles, document, lc, onBecamePli);
  }
  void showDataset(vscode.window.activeTextEditor, lc);
  onNotification(lc, Messages.PluginConfigReloaded, () => {
    // The active member may belong to a library that was only just configured.
    void showDataset(vscode.window.activeTextEditor, lc);
  });
  return vscode.Disposable.from(
    vscode.workspace.onDidOpenTextDocument((document) => {
      void checkFileType(proposedFiles, document, lc, onBecamePli);
    }),
    vscode.window.onDidChangeActiveTextEditor((editor) =>
      showDataset(editor, lc),
    ),
  );
}

/**
 * Zowe Explorer opens the native URI directly, bypassing include resolution.
 * Only raw EBCDIC members are redirected. Translated members stay in the native
 * editor, because the decoded view is read-only.
 */
async function showDataset(
  editor: vscode.TextEditor | undefined,
  lc: BaseLanguageClient,
) {
  if (!editor) return;
  const doc = editor.document;
  if (
    doc.uri.scheme !== "zowe-ds" ||
    // Zowe marks the documents of its conflict and compare editors with a query.
    doc.uri.query ||
    doc.isDirty ||
    isDiffActive() ||
    (doc.languageId !== "pli" && doc.languageId !== "plaintext") ||
    !doc.getText().includes("\ufffd")
  ) {
    return;
  }
  const stillActive = () =>
    vscode.window.activeTextEditor === editor &&
    !doc.isDirty &&
    !isDiffActive();
  try {
    if (!(await identifyFile(doc, lc)).ibm1047 || !stillActive()) return;
    const file = await readDataset(doc.uri);
    if (!stillActive() || !file.ebcdic) return;
    const decoded = await vscode.workspace.openTextDocument(
      vscode.Uri.parse(file.uri),
    );
    if (stillActive()) {
      await vscode.window.showTextDocument(decoded, {
        viewColumn: editor.viewColumn,
        selection: decoded.validateRange(editor.selection),
      });
    }
  } catch (error) {
    if (stillActive()) lc.warn("Could not open the IBM-1047 include", error);
  }
}

/** The sides of a diff are regular text editors; only the tab tells them apart. */
function isDiffActive(): boolean {
  return (
    vscode.window.tabGroups.activeTabGroup.activeTab?.input instanceof
    vscode.TabInputTextDiff
  );
}

async function checkFileType(
  proposedFiles: Set<string>,
  document: vscode.TextDocument,
  lc: BaseLanguageClient,
  onBecamePli?: (document: vscode.TextDocument) => void,
): Promise<void> {
  if (!Settings.getInstance().autoDetect) {
    // Auto-detection is disabled, so do not propose to set language for any file.
    return;
  }
  if (proposedFiles.has(document.uri.toString())) {
    // We've already proposed to change the language for this document.
    // It was previously declined, so don't propose again.
    return;
  }
  if (
    document.languageId !== "plaintext" ||
    document.uri.scheme === datasetViewScheme
  ) {
    // Only attempt to identify PL/I documents that are currently marked as plaintext
    return;
  }
  if (isNotPliDocument(document)) {
    // Never reclassify obvious non-PL/I files, even if a broad glob matches.
    return;
  }
  const identity = await identifyFile(document, lc);
  if (
    // Program config matches this file
    identity.programMatch !== "none" ||
    // File is part of a compilation unit
    identity.existing ||
    // Heuristic to identify PL/I file content
    isPossiblePliDocument(document)
  ) {
    proposePliLanguage(proposedFiles, document, onBecamePli);
  }
}

const nonPliFileTypes = new Set([
  // VS Code will open .git files as plaintext in memory
  "git",
  // Listing files might contain PL/I code, but they are not PL/I source files
  "lst",
  "list",
  // The compiler also outputs .xml files
  "xml",
]);

function isNotPliDocument(document: vscode.TextDocument): boolean {
  // Look for file types that are likely not PL/I source files
  const ext = UriUtils.extname(document.uri).toLowerCase();
  if (nonPliFileTypes.has(ext)) {
    return true;
  }
  if (document.uri.scheme === "git") {
    // Don't propose on files opened from git
    return true;
  }
  const firstLine = document.lineAt(0).text;
  if (firstLine.startsWith("<?xml")) {
    return true;
  }
  // Example: 15655-PL6  IBM(R) Enterprise PL/I for z/OS
  const listingFileRegex = /^\d+-PL\d+\s+IBM/;
  if (listingFileRegex.test(firstLine)) {
    return true;
  }
  return false;
}

export async function identifyFile(
  document: vscode.TextDocument,
  lc: BaseLanguageClient,
): Promise<Messages.FileIdentification> {
  try {
    return await sendRequest(
      lc,
      Messages.ExistingFile,
      document.uri.toString(),
    );
  } catch {
    return {
      existing: false,
      programMatch: "none",
    };
  }
}

function isPossiblePliDocument(document: vscode.TextDocument): boolean {
  // Try to do a simple check based on file extension first.
  const ext = UriUtils.extname(document.uri).toLowerCase();
  const possibleExt = ["pli", "pl1", "pl", "p1"];
  if (ext && possibleExt.includes(ext)) {
    return true;
  }
  // Then, look for PL/I specific constellations in the first 200 lines of the document.
  const text = document.getText(
    new vscode.Range(0, 0, Math.min(200, document.lineCount), 0),
  );
  const keywordRegex =
    /\b(dcl|declare|:\s*proc(edure)?|then\s*do|else\s*do)\b/i;
  if (keywordRegex.test(text)) {
    return true;
  }
  return false;
}

async function proposePliLanguage(
  proposedFiles: Set<string>,
  document: vscode.TextDocument,
  onBecamePli?: (document: vscode.TextDocument) => void,
) {
  console.log(
    `Proposing to set language of ${document.uri.toString(true)} to PL/I`,
  );
  const fileName = document.uri.path.split("/").pop();
  const selection = await vscode.window.showInformationMessage(
    `The file '${fileName}' looks like a PL/I source file. Do you want to set the language to PL/I?`,
    "Yes",
    "No",
    "Never",
  );
  switch (selection) {
    case "Yes": {
      const pliDocument = await vscode.languages.setTextDocumentLanguage(
        document,
        "pli",
      );
      onBecamePli?.(pliDocument);
      break;
    }
    case "No":
      proposedFiles.add(document.uri.toString());
      break;
    case "Never":
      // Change the settings to never recommend PL/I for any file.
      const settings = Settings.getInstance();
      await settings.setAutoDetect(false);
      break;
  }
}
