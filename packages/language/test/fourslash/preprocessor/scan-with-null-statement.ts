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

// When A expands to B, the null macro statement between A and C lets the surrounding
// declaration form the identifier BC.
// @compiler: true
// @filename: scannull.pli
// @wrap: main
// @wrapTokens
//// %dcl A char;
//// %A = 'B';
//// dcl A%;C fixed bin(31);

preprocessor.expectTokens(["DCL", "BC", "FIXED", "BIN", "(", "31", ")", ";"]);
