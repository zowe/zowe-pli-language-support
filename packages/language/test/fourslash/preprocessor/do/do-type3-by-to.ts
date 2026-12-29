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

// The macro loop accepts BY before TO and expands its PUT statement twice, first with
// 5 and then with 10.
// @compiler: true
// @filename: dot3byto.pli
// @wrap: main
// @wrapTokens
//// %DCL I FIXED;
//// %DO I = 5 BY 5 TO 10;
////   PUT LIST(I);
//// %END;

preprocessor.expectTokens(`
  PUT LIST(5);
  PUT LIST(10);
`);
