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

// The macro reads all three elements of a character array and adds quotes so the
// generated assignment sets X to the string 'ABC'.
// @compiler: true
// @filename: arraydcl.pli
// @wrap: main
// @wrapTokens
//// DCL X CHAR(3);
//// %DECLARE A(3) CHARACTER;
//// %A(1) = 'A';
//// %A(2) = 'B';
//// %A(3) = 'C';
//// %DECLARE Y CHAR;
//// %Y = A(1) || A(2) || A(3);
//// %Y = '''' || Y || '''';
//// X = Y;

preprocessor.expectTokens(`
  DCL X CHAR(3);
  X = 'ABC';
`);
