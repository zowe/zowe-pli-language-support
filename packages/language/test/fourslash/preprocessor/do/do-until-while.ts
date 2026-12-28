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

// With UNTIL followed by WHILE, X stays positive and the loop emits 1, 2, and 3 before
// the UNTIL condition ends it.
// @compiler: true
// @filename: dountwhl.pli
// @wrap: main
// @wrapTokens
//// %DCL X FIXED;
//// %X = 1;
//// %DO
////   UNTIL(X > 3)
////   WHILE(X > 0);
////   PUT LIST(X);
////   %X = X + 1;
//// %END;

preprocessor.expectTokens("PUT LIST(1); PUT LIST(2); PUT LIST(3);");
