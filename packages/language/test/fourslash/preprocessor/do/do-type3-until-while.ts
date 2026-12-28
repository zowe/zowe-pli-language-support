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

// With UNTIL before WHILE, the indexed loop emits five products, ending when the
// product reaches 120 and exceeds 50.
// @compiler: true
// @filename: t3untwhl.pli
// @wrap: main
// @wrapTokens
//// %DCL NUM FIXED;
//// %DCL PRODUCT FIXED;
//// %PRODUCT = 1;
//// %DO NUM = 1 TO 15 UNTIL(PRODUCT > 50) WHILE(NUM <= 8);
////   %PRODUCT = PRODUCT * NUM;
////   PUT LIST(NUM, PRODUCT);
//// %END;

preprocessor.expectTokens(`
  PUT LIST(1, 1);
  PUT LIST(2, 2);
  PUT LIST(3, 6);
  PUT LIST(4, 24);
  PUT LIST(5, 120);
`);
