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

// The preprocessor skips the invalid text and the increment inside %DO SKIP, so the
// following PUT statement still contains 1.
// @compiler: true
// @filename: skigninv.pli
// @wrap: main
// @wrapTokens
//// %DCL X FIXED;
//// %X = 1;
//// %DO SKIP;
////   invalid_code;
////   WHILE(X <= 3);
////   %X = X + 1;
//// %END;
//// PUT LIST(X);

preprocessor.expectTokens("PUT LIST(1);");
