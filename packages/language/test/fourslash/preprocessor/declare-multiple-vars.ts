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

// One comma-separated %DCL statement initializes A, B, and C, and each name expands to
// its corresponding PL/I variable X, Y, or Z.
// @compiler: true
// @filename: dclmvars.pli
// @wrap: main
// @wrapTokens
//// DCL X CHAR(1) INIT('X'), Y CHAR(1) INIT('Y'), Z CHAR(1) INIT('Z');
//// %DCL A INIT('X'), B INIT('Y'), C INIT('Z');
//// PUT LIST(A, B, C);

preprocessor.expectTokens(`
  DCL X CHAR(1) INIT('X'), Y CHAR(1) INIT('Y'), Z CHAR(1) INIT('Z');
  PUT LIST(X, Y, Z);
`);
