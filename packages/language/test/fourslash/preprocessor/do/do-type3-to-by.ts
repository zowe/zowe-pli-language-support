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

// The loop captures a bound of 4 and an increment of 2 on entry, so changing both
// variables in the body still emits only 2 and 4.
// @compiler: true
// @filename: dot3toby.pli
// @wrap: main
// @wrapTokens
//// %DCL I FIXED;
//// %DCL X FIXED;
//// %X = 4;
//// %Y = 2;
//// %DO I = 2 TO X BY Y;
////   %X = X + 1;
////   %Y = Y + 1;
////   PUT LIST(I);
//// %END;

preprocessor.expectTokens(`
  PUT LIST(2);
  PUT LIST(4);
`);
