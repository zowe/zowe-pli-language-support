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

/// <reference path="../framework.ts" />

// The abbreviated %ACT directive activates the implicitly declared macro A, so the
// generated declaration uses its value B as the name.
// @compiler: true
// @filename: impcbact.pli
// @wrap: main
// @wrapTokens
//// %A = 'B';
//// %ACT A;
//// DCL A CHARACTER;

preprocessor.expectTokens("DCL B CHARACTER;");
