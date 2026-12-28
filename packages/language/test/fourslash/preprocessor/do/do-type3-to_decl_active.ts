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

// The indexed %DO implicitly declares I as an inactive counter starting at 1.
// Activating I inside the loop substitutes 1 and 2 into successive PUT statements.
// @compiler: true
// @filename: t3todact.pli
// @wrap: main
// @wrapTokens
//// %DO I = 1 TO 2;
////   %ACTIVATE I;
////   PUT LIST(I);
//// %END;

preprocessor.expectTokens(`
  PUT LIST(1);
  PUT LIST(2);
`);
