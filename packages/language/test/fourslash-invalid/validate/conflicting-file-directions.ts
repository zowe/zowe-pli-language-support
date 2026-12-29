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

/// <reference path="../../fourslash/framework.ts" />

// A file declaration can specify only one transmission direction.
// @compiler: true
// @filename: ngfileio.pli
// @wrap: main
//// DCL LEDGER FILE INPUT <|OUTPUT|>;
//// OPEN FILE(LEDGER);
//// CLOSE FILE(LEDGER);

verify.expectDiagnosticsAt("OUTPUT", code.Error.IBM2462I, {
  listing: code.Error.IBM1310I,
});
