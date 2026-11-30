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

/**
 * A macro variable expansion that opens a construct (`PUT (A`) is completed by the tokens
 * *following* the variable reference in the original source (`);`) - the expansion glues
 * directly onto them because the reference itself was immediately followed by `)`.
 */
// @compiler: true
// @wrap: main
// @wrapTokens
//// DCL A FIXED BIN(31) INIT(0);
//// %DECLARE V CHARACTER;
//// %V = 'PUT LIST(A';
//// V);

preprocessor.expectTokens(`
  DCL A FIXED BIN(31) INIT(0);
  PUT LIST(A);
`);
