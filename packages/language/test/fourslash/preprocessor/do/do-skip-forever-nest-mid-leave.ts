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

/// <reference path="../../framework.ts" />

// The outer loop increments VAR once, then skips the inner loop's increment and exits
// with X set to 1.
// @compiler: true
// @filename: skfnmid.pli
// @wrap: main
// @wrapTokens
//// DCL X FIXED BIN(31);
//// %DCL VAR FIXED;
//// %VAR = 0;
//// %outer: DO FOREVER;
////   %VAR = VAR + 1;
////   %inner: DO SKIP; FOREVER;
////     %VAR = VAR + 2;
////     %LEAVE inner;
////   %END;
////   %LEAVE;
//// %END;
//// X = VAR;

preprocessor.expectTokens(`
  DCL X FIXED BIN(31);
  X = 1;
`);
