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

// The indexed loop emits 1 and 2, then stops when I = 3 makes its WHILE condition
// false.
// @compiler: true
// @filename: t3whfals.pli
// @wrap: main
// @wrapTokens
//// %DCL I FIXED;
//// %DO I = 1 TO 10 WHILE(I <= 2);
////   PUT LIST(I);
//// %END;

preprocessor.expectTokens(`
  PUT LIST(1);
  PUT LIST(2);
`);
