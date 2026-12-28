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

// The WHILE condition is tested before each indexed iteration, so only 1, 2, and 3
// appear in the generated PUT statements.
// @compiler: true
// @filename: dot3whle.pli
// @wrap: main
// @wrapTokens
//// %DCL I FIXED;
//// %DO I = 1 TO 10 WHILE(I < 4);
////   PUT LIST(I);
//// %END;

preprocessor.expectTokens(`
  PUT LIST(1);
  PUT LIST(2);
  PUT LIST(3);
`);
