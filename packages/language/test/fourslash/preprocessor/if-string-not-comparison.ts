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

// Comparing 'HELLO' with itself using <> selects the ELSE branch and emits PUT
// LIST('CORRECT').
// @compiler: true
// @filename: ifstrnot.pli
// @wrap: main
// @wrapTokens
//// %A = 'HELLO';
//// %IF A <> 'HELLO' %THEN DO;
////   PUT LIST('ERROR');
//// %END;
//// %ELSE DO;
////   PUT LIST('CORRECT');
//// %END;

preprocessor.expectTokens("PUT LIST('CORRECT');");
