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

// The inner %DO SKIP contributes no declaration, and the surrounding group still emits
// PUT LIST(1).
// @compiler: true
// @filename: skninner.pli
// @wrap: main
// @wrapTokens
//// %DCL X FIXED;
//// %X = 1;
//// %DO;
////   %DO SKIP; FOREVER;
////     DCL Inner%;X FIXED;
////     %LEAVE;
////   %END;
////   PUT LIST(X);
////   %LEAVE;
//// %END;

preprocessor.expectTokens("PUT LIST(1);");
