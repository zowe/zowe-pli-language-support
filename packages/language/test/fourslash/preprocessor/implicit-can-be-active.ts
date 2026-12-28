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

// After %ACTIVATE A, the implicitly declared macro substitutes B for A in the
// generated character declaration.
// @compiler: true
// @filename: impcbatv.pli
// @wrap: main
// @wrapTokens
//// %A = 'B';
//// %ACTIVATE A;
//// DCL A CHARACTER;

preprocessor.expectTokens("DCL B CHARACTER;");
