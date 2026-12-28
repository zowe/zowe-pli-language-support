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

// Macro division groups from the left, so 100 / 5 / 2 evaluates to 10 and the
// generated program contains PUT LIST(10).
// @compiler: true
// @filename: divleft.pli
// @wrap: main
// @wrapTokens
//// %DCL X FIXED;
//// %X = 100 / 5 / 2;
//// PUT LIST(X);

preprocessor.expectTokens("PUT LIST(10);");
