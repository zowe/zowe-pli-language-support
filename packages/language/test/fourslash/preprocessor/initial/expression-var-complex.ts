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

// B is initialized from A + 2, so the earlier initializer A = 40 makes the generated
// PUT statement contain 42.
// @compiler: true
// @filename: expvcmpl.pli
// @wrap: main
// @wrapTokens
//// %DECLARE A FIXED INIT(40);
//// %DCL B FIXED INIT(A + 2);
//// PUT LIST(B);

preprocessor.expectTokens("PUT LIST(42);");
