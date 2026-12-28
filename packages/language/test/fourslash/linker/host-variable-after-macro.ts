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

// Go-to-definition on MGR_NUM reaches its PL/I declaration even after macro expansion
// shifts the SQL source offsets. DECLARE CURSOR generates no DSNHLI call, so linking
// this test requires no Db2 stub.
// @compiler: true
// @filename: hostmac.pli
// @wrap: main
//// %DCL T CHAR;
//// %T = 'FIXED BIN(31)';
//// DCL <|1:MGR_NUM|> T;
//// EXEC SQL DECLARE C1 CURSOR FOR
////   SELECT DEPTNO FROM DEPT WHERE MGRNO = :<|1>MGR_NUM;

linker.expectLinks();
