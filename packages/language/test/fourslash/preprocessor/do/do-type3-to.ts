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

// The loop captures the TO bound of 2 on entry, so incrementing X inside the body
// still produces just I = 1 and I = 2.
// @compiler: true
// @filename: dot3to.pli
// @wrap: main
// @wrapTokens
//// %DCL I FIXED;
//// %DCL X FIXED;
//// %X = 2;
//// %DO I = 1 TO X;
////   %X = X + 1;
////   PUT LIST(I);
//// %END;

preprocessor.expectTokens(`
  PUT LIST(1);
  PUT LIST(2);
`);
