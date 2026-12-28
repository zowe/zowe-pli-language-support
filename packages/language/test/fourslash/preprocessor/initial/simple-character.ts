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

// The character macro A holds the text Y, so its expansion makes PUT LIST refer to the
// declared PL/I variable Y.
// @compiler: true
// @filename: simpchar.pli
// @wrap: main
// @wrapTokens
//// DCL Y CHAR(1) INIT('Y');
//// %DECLARE A CHAR INIT('Y');
//// PUT LIST(A);

preprocessor.expectTokens(`
  DCL Y CHAR(1) INIT('Y');
  PUT LIST(Y);
`);
