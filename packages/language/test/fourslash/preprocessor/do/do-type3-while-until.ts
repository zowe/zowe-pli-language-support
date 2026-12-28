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

// With WHILE before UNTIL, the loop emits the running sums 1, 3, 6, 10, and 15,
// stopping when the sum exceeds 13.
// @compiler: true
// @filename: t3whlunt.pli
// @wrap: main
// @wrapTokens
//// %DCL COUNT FIXED;
//// %DCL SUM FIXED;
//// %SUM = 0;
//// %DO COUNT = 1 TO 20 WHILE(COUNT <= 10) UNTIL(SUM > 13);
////   %SUM = SUM + COUNT;
////   PUT LIST(COUNT, SUM);
//// %END;

preprocessor.expectTokens(`
  PUT LIST(1, 1);
  PUT LIST(2, 3);
  PUT LIST(3, 6);
  PUT LIST(4, 10);
  PUT LIST(5, 15);
`);
