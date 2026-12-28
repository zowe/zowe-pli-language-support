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

// Macro subtraction groups from the left, so 10 - 5 - 2 evaluates to 3 and the
// generated program contains PUT LIST(3).
// @compiler: true
// @filename: subleft.pli
// @wrap: main
// @wrapTokens
//// %DCL X FIXED;
//// %X = 10 - 5 - 2;
//// PUT LIST(X);

preprocessor.expectTokens("PUT LIST(3);");
