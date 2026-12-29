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

// On rescanning A's replacement text B+C, the preprocessor expands both macro
// variables and emits the expression 2 + 3.
// @compiler: true
// @filename: rescn2x.pli
// @wrap: main
// @wrapTokens
//// DCL X FIXED BIN(31);
//// %DECLARE A CHARACTER, B FIXED, C FIXED;
//// %A = 'B+C';
//// %B = 2;
//// %C = 3;
//// X = A;

preprocessor.expectTokens(`
  DCL X FIXED BIN(31);
  X = 2 + 3;
`);
