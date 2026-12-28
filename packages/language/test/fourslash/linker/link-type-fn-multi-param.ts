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

// The BIND call resolves its first argument to the structure type A and its second
// argument to the pointer variable H.
// @compiler: true
// @filename: lnkfnpar.pli
//// TEST_PCK: PACKAGE;
//// DEFINE STRUCT 1 <|A|>, 2 B FIXED;
//// TEST: PROC OPTIONS(MAIN);
////   DCL <|H|> POINTER;
////   DCL VAR HANDLE(A);
////   VAR = BIND(:<|A>A, <|H>H:);
//// END TEST;
//// END TEST_PCK;

linker.expectLinks();
verify.noParserDiagnostics();
