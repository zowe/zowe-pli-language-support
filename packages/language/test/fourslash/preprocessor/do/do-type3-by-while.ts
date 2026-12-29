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

// The counter steps from 10 to 20, and the WHILE condition prevents the next value of
// 30 from being emitted.
// @compiler: true
// @filename: dot3bywh.pli
// @wrap: main
// @wrapTokens
//// %DCL I FIXED;
//// %DO I = 10 TO 30 BY 10 WHILE(I < 25);
////   PUT LIST(I);
//// %END;

preprocessor.expectTokens(`
  PUT LIST(10);
  PUT LIST(20);
`);
