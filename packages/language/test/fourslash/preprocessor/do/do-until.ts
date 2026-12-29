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

// The loop emits the current value before incrementing X, so UNTIL(X > 3) leaves three
// PUT statements containing 1, 2, and 3.
// @compiler: true
// @filename: dountil.pli
// @wrap: main
// @wrapTokens
//// %DCL X FIXED;
//// %X = 1;
//// %DO
////   UNTIL(X > 3);
////   PUT LIST(X);
////   %X = X + 1;
//// %END;

preprocessor.expectTokens("PUT LIST(1); PUT LIST(2); PUT LIST(3);");
