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
import {
  BaseLanguageClient,
  DidChangeWatchedFilesNotification,
  FileChangeType,
} from "vscode-languageclient";
import { Messages } from "../common/messages";
import { onRequest } from "./messages";
import { FileType, UriUtils } from "pli-language";
import {
  datasetViewScheme,
  readDataset,
  registerDatasetViews,
} from "./dataset-text";

export function registerFileSystemProvider(
  client: BaseLanguageClient,
): vscode.Disposable {
  onRequest(client, Messages.ReadDataset, (uriString) =>
    readDataset(vscode.Uri.parse(uriString)),
  );
  onRequest(client, Messages.ReadFile, async (uriString: string) => {
    const uri = vscode.Uri.parse(uriString);
    try {
      if (uri.scheme === datasetViewScheme)
        return (await readDataset(uri)).text;
      const data = await vscode.workspace.fs.readFile(uri);
      const textDecoder = new TextDecoder();
      return textDecoder.decode(data);
    } catch {
      return undefined;
    }
  });

  onRequest(client, Messages.FileExists, async (uriString: string) => {
    const uri = vscode.Uri.parse(uriString);
    try {
      await vscode.workspace.fs.stat(uri);
      return true;
    } catch {
      return false;
    }
  });
  onRequest(
    client,
    Messages.FindFile,
    async (params: { path: string; extensions: string[] }) => {
      // Workspace-wide lookup: match a file whose path ends with the given
      // suffix, optionally with one of the configured extensions.
      const uri = vscode.Uri.parse(params.path);
      const suffix = UriUtils.normalizePath(uri.path);
      const exts =
        params.extensions.length > 0
          ? `{,${params.extensions
              .map((e) => (e.startsWith(".") ? e : `.${e}`))
              .join(",")}}`
          : "";
      const matches = await vscode.workspace.findFiles(
        `**${suffix}${exts}`,
        undefined,
        1,
      );
      return matches.length > 0 ? matches[0].path : undefined;
    },
  );
  onRequest(client, Messages.Stat, async (uriString: string) => {
    const uri = vscode.Uri.parse(uriString);
    const stat = await vscode.workspace.fs.stat(uri);
    return {
      isFile: stat.type === vscode.FileType.File,
      isDirectory: stat.type === vscode.FileType.Directory,
    };
  });
  onRequest(
    client,
    Messages.WriteFile,
    async ([uriString, value]: [string, string]) => {
      const uri = vscode.Uri.parse(uriString);
      await vscode.workspace.fs.writeFile(uri, new TextEncoder().encode(value));
    },
  );
  onRequest(client, Messages.ReadDir, async (uriString: string) => {
    const uri = vscode.Uri.parse(uriString);
    const result = await vscode.workspace.fs.readDirectory(uri);
    // For some reason, the FileType from vscode is not compatible with the one from pli-language
    // Even though they are structurally the same
    return result as unknown as [string, FileType][];
  });
  return registerDatasetViews((uri) => {
    if (!client.isRunning()) return;
    void client.sendNotification(DidChangeWatchedFilesNotification.type, {
      changes: [{ uri: uri.toString(), type: FileChangeType.Changed }],
    });
  });
}
