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

// The macro evaluates 10 + 5 - 3 + 2 from left to right and substitutes 14 into the
// PUT statement.
// @compiler: true
// @filename: mixsubad.pli
// @wrap: main
// @wrapTokens
//// %DCL X FIXED;
//// %X = 10 + 5 - 3 + 2;
//// PUT LIST(X);

preprocessor.expectTokens("PUT LIST(14);");
