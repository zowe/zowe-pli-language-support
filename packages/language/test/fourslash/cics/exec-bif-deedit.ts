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

/// <reference path="../framework.ts" />

// BIF DEEDIT accepts a field on its own and also accepts an explicit LENGTH for that
// same field.
// @compiler: true
// @filename: bifdeedt.pli
// @wrap: main
//// DCL LEN FIXED BIN(15) INITIAL(0);
//// DCL AREA FIXED INITIAL(0);
//// EXEC CICS BIF DEEDIT FIELD(AREA);
//// EXEC CICS BIF DEEDIT FIELD(AREA) LENGTH(LEN);

verify.noDiagnosticsFrom(languages.Cics);
