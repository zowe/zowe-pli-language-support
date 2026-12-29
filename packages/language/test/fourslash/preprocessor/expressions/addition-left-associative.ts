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

// The macro expression 1 + 2 + 3 + 4 expands to a single numeric value of 10 in the
// PUT statement.
// @compiler: true
// @filename: addleft.pli
// @wrap: main
// @wrapTokens
//// %DCL X FIXED;
//// %X = 1 + 2 + 3 + 4;
//// PUT LIST(X);

preprocessor.expectTokens("PUT LIST(10);");
