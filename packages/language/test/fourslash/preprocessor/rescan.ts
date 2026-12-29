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

// On rescanning A's replacement text B+C, the preprocessor expands B to 2 and leaves
// the PL/I identifier C in the expression.
// @compiler: true
// @filename: rescan.pli
// @wrap: main
// @wrapTokens
//// DCL X FIXED BIN(31), C FIXED BIN(31) INIT(0);
//// %DECLARE A CHARACTER, B FIXED;
//// %A = 'B+C';
//// %B = 2;
//// X = A;

preprocessor.expectTokens(`
  DCL X FIXED BIN(31), C FIXED BIN(31) INIT(0);
  X = 2 + C;
`);
