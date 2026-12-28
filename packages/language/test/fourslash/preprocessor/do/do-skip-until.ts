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

// A skipped UNTIL loop emits no generated declarations, even though its initial value
// would allow the loop body to run.
// @compiler: true
// @filename: skuntil.pli
// @wrap: main
// @wrapTokens
//// %DCL X FIXED;
//// %X = 1;
//// %DO SKIP;
////   UNTIL(X > 3);
////   DCL Variable%;X FIXED;
////   %X = X + 1;
//// %END;

preprocessor.expectTokens(``);
