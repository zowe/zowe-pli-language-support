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

// Starting from 5, the macro assignment A *= 8 must expand to the PL/I assignment X =
// 40.
// @compiler: true
// @filename: asgnmult.pli
// @wrap: main
// @wrapTokens
//// DCL X FIXED BIN(31);
//// %DCL A FIXED;
//// %A = 5;
//// %A *= 8;
//// X = A;

preprocessor.expectTokens(`
  DCL X FIXED BIN(31);
  X = 40;
`);
