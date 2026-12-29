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

// The implicit macro counter stays inactive, so both iterations emit PUT LIST(I)
// referencing the PL/I variable I.
// @compiler: true
// @filename: t3tonoac.pli
// @wrap: main
// @wrapTokens
//// DCL I FIXED BIN(31) INIT(0);
//// %DO I = 1 TO 2;
////   PUT LIST(I);
//// %END;

preprocessor.expectTokens(`
  DCL I FIXED BIN(31) INIT(0);
  PUT LIST(I);
  PUT LIST(I);
`);
