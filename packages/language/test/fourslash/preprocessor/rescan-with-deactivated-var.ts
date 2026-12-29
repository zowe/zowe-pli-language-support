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

// After %DEACTIVATE B, rescanning A's replacement text B+C preserves B as a PL/I
// identifier in the generated expression.
// @compiler: true
// @filename: rscdatdv.pli
// @wrap: main
// @wrapTokens
//// DCL X FIXED BIN(31), (B,C) FIXED BIN(31) INIT(0);
//// %DECLARE A CHARACTER, B FIXED;
//// %A = 'B+C';
//// %B = 2;
//// %DEACTIVATE B;
//// X = A;

preprocessor.expectTokens(`
  DCL X FIXED BIN(31), (B,C) FIXED BIN(31) INIT(0);
  X = B + C;
`);
