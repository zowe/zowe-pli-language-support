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

// UNTIL starts false and becomes true when I reaches 3, ending the loop before the TO
// bound of 10.
// @compiler: true
// @filename: t3untrue.pli
// @wrap: main
// @wrapTokens
//// %DCL I FIXED;
//// %DO I = 1 TO 10 UNTIL(I >= 3);
////   PUT LIST(I);
//// %END;

preprocessor.expectTokens(`
  PUT LIST(1);
  PUT LIST(2);
  PUT LIST(3);
`);
