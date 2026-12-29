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

// Skipping the outer FOREVER loop also skips the nested loop and both counter updates,
// so the generated assignment sets X to zero.
// @compiler: true
// @filename: skfnlve.pli
// @wrap: main
// @wrapTokens
//// DCL X FIXED BIN(31);
//// %DCL VAR FIXED;
//// %VAR = 0;
//// %outer: DO SKIP; FOREVER;
////   %VAR = VAR + 1;
////   %DO FOREVER;
////     %VAR = VAR + 2;
////     %LEAVE outer;
////   %END;
//// %END;
//// X = VAR;

preprocessor.expectTokens(`
  DCL X FIXED BIN(31);
  X = 0;
`);
