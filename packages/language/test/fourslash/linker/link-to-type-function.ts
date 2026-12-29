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

// The type argument T in FIRST(:T:) resolves to the package's ordinal type, and the
// call produces no diagnostic on FIRST.
// @compiler: true
// @filename: lnktypfn.pli
//// TEST_PCK: PACKAGE;
//// DEFINE ORDINAL <|1:T|>(A, B);
//// TEST: PROC;
////   DCL VAR TYPE(T);
////   VAR = <|FIRST|>(:<|1>T:);
//// END TEST;
//// END TEST_PCK;

linker.expectLinks();
// Colons should not generate parser errors
verify.noParserDiagnostics();
// Also, "FIRST" should link to the built-in type function
verify.noDiagnostics("FIRST");
