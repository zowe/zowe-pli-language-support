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

// The skipped FOREVER loop emits none of its body, so the only generated statement is
// the declaration DCL A CHARACTER.
// @compiler: true
// @filename: skfleave.pli
// @wrap: main
// @wrapTokens
//// %DCL VAR CHARACTER;
//// %VAR = 'A';
//// %DO SKIP; FOREVER;
////   VAR = 'B';
////   %LEAVE;
//// %END;
//// DCL VAR CHARACTER;

preprocessor.expectTokens(" DCL A CHARACTER;");
