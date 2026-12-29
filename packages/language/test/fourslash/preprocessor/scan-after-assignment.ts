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

// The character macro holds the text '123', which is rescanned as the numeric literal
// 123 in the assignment to WHAT.
// @compiler: true
// @filename: scanasgn.pli
// @wrap: main
// @wrapTokens
//// DCL WHAT FIXED;
//// %DECLARE A CHARACTER;
//// %A = '123';
//// WHAT = A;

preprocessor.expectTokens(`
  DCL WHAT FIXED;
  WHAT = 123;
`);
