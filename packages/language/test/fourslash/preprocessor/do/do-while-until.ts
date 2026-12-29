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

// With WHILE followed by UNTIL, the loop emits the three positive values through 3 and
// stops when X exceeds 3.
// @compiler: true
// @filename: dowhlunt.pli
// @wrap: main
// @wrapTokens
//// %DCL X FIXED;
//// %X = 1;
//// %DO
////   WHILE(X > 0)
////   UNTIL(X > 3);
////   PUT LIST(X);
////   %X = X + 1;
//// %END;

preprocessor.expectTokens("PUT LIST(1); PUT LIST(2); PUT LIST(3);");
