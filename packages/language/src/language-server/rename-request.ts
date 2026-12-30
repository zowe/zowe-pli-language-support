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

import { DocumentUri } from "vscode-languageserver-types";
import { Location } from "./types";
import { groupBy } from "../utils/common";
import {
  findTokenElementReference,
  getElementReferenceLocations,
  getTokenAt,
} from "../linking/resolver";
import { getNameToken } from "../linking/tokens";
import { DatasetViewUriSchema, URI, UriUtils } from "../utils/uri";
import { CompilationUnit } from "../workspace/compilation-unit";
import { BuiltinsUriSchema } from "../workspace/builtins-constants";

export type RenameResult =
  | { kind: "edits"; changes: Record<DocumentUri, Location[]> }
  /** No renameable symbol at the given position. */
  | { kind: "none" }
  /** The symbol's declaration only exists in preprocessor-generated text - renaming it is impossible. */
  | { kind: "generated"; name: string }
  /** The symbol is a built-in and cannot be renamed. */
  | { kind: "builtin"; name: string }
  /** The symbol occurs in the read-only decoded view of a Zowe member. */
  | { kind: "readonly"; name: string };

export function renameRequest(
  unit: CompilationUnit,
  uri: URI,
  offset: number,
): RenameResult {
  const token = getTokenAt(unit, uri, offset);
  const element = token && findTokenElementReference(token);
  if (!element) {
    return { kind: "none" };
  }
  // A symbol declared only in preprocessor-generated text (e.g. the CICS `DFH*` declarations)
  // cannot be renamed.
  const nameToken = getNameToken(element);
  if (nameToken?.synthetic) {
    return { kind: "generated", name: nameToken.image };
  } else if (nameToken?.uri?.scheme === BuiltinsUriSchema) {
    return { kind: "builtin", name: nameToken.image };
  }

  // Locations of `synthetic` usage tokens are already suppressed by
  // `getElementReferenceLocations`, so the edit set only touches real source text.
  const references = getElementReferenceLocations(unit, element);
  // Renaming only the writable files would leave them out of sync with the member.
  if (
    references.some(
      (ref) => UriUtils.toUri(ref.uri).scheme === DatasetViewUriSchema,
    )
  ) {
    return { kind: "readonly", name: nameToken?.image ?? token.image };
  }
  return { kind: "edits", changes: groupBy(references, (ref) => ref.uri) };
}
