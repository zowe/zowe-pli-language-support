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

// A qualified procedure call resolves both SQL arguments against PL/I declarations.
// @compiler: true
// @filename: dbproc.pli
// @wrap: main
//// EXEC SQL INCLUDE SQLCA;
//// DCL <|account:ACCOUNT_NO|> FIXED BIN(31) INIT(100);
//// DCL <|delta:DELTA|> FIXED DEC(7,2) INIT(2.50);
//// EXEC SQL CALL BILLING.ADJUST_BALANCE(:<|account>ACCOUNT_NO, :<|delta>DELTA);

verify.noDiagnosticsFrom(languages.Db2Sql);
linker.expectLinks();
