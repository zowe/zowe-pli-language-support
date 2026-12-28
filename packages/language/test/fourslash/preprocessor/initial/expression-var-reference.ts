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

// Initializing B directly from the already initialized macro A copies the value 42
// into the generated PUT statement.
// @compiler: true
// @filename: expvref.pli
// @wrap: main
// @wrapTokens
//// %DECLARE A FIXED INIT(42);
//// %DCL B FIXED INIT(A);
//// PUT LIST(B);

preprocessor.expectTokens("PUT LIST(42);");
