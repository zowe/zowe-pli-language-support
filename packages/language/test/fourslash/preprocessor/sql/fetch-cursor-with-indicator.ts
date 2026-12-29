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

// FETCH writes a column and its null indicator into separate PL/I host variables.
// @compiler: true
// @filename: dbfetch.pli
// @wrap: main
//// EXEC SQL INCLUDE SQLCA;
//// DCL <|value:DEPT_NAME|> CHAR(36) VARYING;
//// DCL <|indicator:NULL_IND|> FIXED BIN(15);
//// EXEC SQL DECLARE DEPTS CURSOR FOR SELECT DEPTNAME FROM DEPT;
//// EXEC SQL OPEN DEPTS;
//// EXEC SQL FETCH DEPTS INTO :<|value>DEPT_NAME :<|indicator>NULL_IND;
//// EXEC SQL CLOSE DEPTS;

verify.noDiagnosticsFrom(languages.Db2Sql);
linker.expectLinks();
