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

// Inside MY_PROC, assigning to A and reading A both resolve to the A declared in the
// enclosing procedure.
// @compiler: true
// @filename: impnest.pli
// @wrap: main
//// DCL 1 <|1:A|> CHAR(10) INIT('123');
//// MY_PROC: PROC;
////   <|1>A = 123;
////   PUT LIST(<|1>A);
//// END MY_PROC;
//// CALL MY_PROC; /* Avoid unused label warning */
//// PUT LIST(<|1>A);

verify.noDiagnostics();
linker.expectLinks();
