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

// The fourth element of a character macro array has no initializer and expands to
// empty text after the literal 'e'.
// @compiler: true
// @filename: archpart.pli
// @wrap: main
// @wrapTokens
//// %DECLARE A(4) CHAR INIT('''a''', '''b''', '''c''');
//// %A1 = A(1);
//// %A2 = A(2);
//// %A3 = A(3);
//// %A4 = A(4);
//// %ACT A1, A2, A3, A4;
//// PUT LIST(A1, A2, A3, 'e' A4);

// Should initialize missing values to an empty string
preprocessor.expectTokens("PUT LIST('a', 'b', 'c', 'e');");
