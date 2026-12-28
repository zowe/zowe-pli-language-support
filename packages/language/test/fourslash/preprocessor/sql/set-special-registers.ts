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

// SET CURRENT DEGREE and SET CURRENT OPTIMIZATION HINT accept character host variables.
// @compiler: true
// @filename: dbsetreg.pli
// @wrap: main
//// EXEC SQL INCLUDE SQLCA;
//// DCL <|degree:PARALLELISM|> CHAR(3) INIT('ANY');
//// DCL <|hint:PLAN_HINT|> CHAR(8) INIT('NOHYB');
//// EXEC SQL SET CURRENT DEGREE = :<|degree>PARALLELISM;
//// EXEC SQL SET CURRENT OPTIMIZATION HINT = :<|hint>PLAN_HINT;

verify.noDiagnosticsFrom(languages.Db2Sql);
linker.expectLinks();
