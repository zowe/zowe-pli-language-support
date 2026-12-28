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

// VARBINARY(2K) expands to a varying PL/I character variable with a 2048-byte limit.
// @compiler: true
// @filename: dbvarbin.pli
// @wrap: main
// @wrapTokens
//// DCL <|payload:PAYLOAD|> SQL TYPE IS VARBINARY(2K);
//// <|payload>PAYLOAD = 'AB';
//// PUT SKIP LIST(LENGTH(<|payload>PAYLOAD));

verify.noDiagnostics();
linker.expectLinks();
preprocessor.expectTokens(`
  DCL PAYLOAD CHAR(2048) VARYING;
  PAYLOAD = 'AB';
  PUT SKIP LIST(LENGTH(PAYLOAD));
`);
