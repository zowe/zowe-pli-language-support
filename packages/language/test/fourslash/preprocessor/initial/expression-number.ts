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

// The macro evaluates 4 * 10 + 2 inside INIT and substitutes its result of 42 into the
// PUT statement.
// @compiler: true
// @filename: exprnum.pli
// @wrap: main
// @wrapTokens
//// %DECLARE A FIXED INIT(4 * 10 + 2);
//// PUT LIST(A);

preprocessor.expectTokens("PUT LIST(42);");
