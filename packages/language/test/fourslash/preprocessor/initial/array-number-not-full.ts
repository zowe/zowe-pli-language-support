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

// A four-element numeric macro array initialized with 10, 20, and 30 supplies zero for
// the fourth entry in the PUT list.
// @compiler: true
// @filename: arnumprt.pli
// @wrap: main
// @wrapTokens
//// %DECLARE A(4) FIXED INIT(10, 20, 30);
//// %A1 = A(1);
//// %A2 = A(2);
//// %A3 = A(3);
//// %A4 = A(4);
//// %ACT A1, A2, A3, A4;
//// PUT LIST(A1, A2, A3, A4);

// Should initialize missing values to 0
preprocessor.expectTokens("PUT LIST(10, 20, 30, 0);");
