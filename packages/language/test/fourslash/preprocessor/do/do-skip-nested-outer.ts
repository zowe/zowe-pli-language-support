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

// A %DO SKIP around a nested FOREVER loop suppresses its declaration and leaves the
// generated loop body empty.
// @compiler: true
// @filename: sknouter.pli
// @wrap: main
// @wrapTokens
//// %DCL X FIXED;
//// %X = 1;
//// %DO SKIP;
////   %DO FOREVER;
////     DCL Variable%;X FIXED;
////     %LEAVE;
////   %END;
//// %END;

preprocessor.expectTokens(``);
