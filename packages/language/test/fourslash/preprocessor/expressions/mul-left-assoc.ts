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

// Chained multiplication is left-associative. The macro expression 2 * 3 * 4 expands
// to 24 in the PUT statement.
// @compiler: true
// @filename: mulleft.pli
// @wrap: main
// @wrapTokens
//// %DCL X FIXED;
//// %X = 2 * 3 * 4;
//// PUT LIST(X);

preprocessor.expectTokens("PUT LIST(24);");
