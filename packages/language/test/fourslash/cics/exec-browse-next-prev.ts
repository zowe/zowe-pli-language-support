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

// A file browse reads in both directions and closes the same request ID.
// @compiler: true
// @filename: cxbrowse.pli
// @wrap: main
//// DCL ROW_KEY CHAR(8) INIT('00000001');
//// DCL <|req:BROWSE_ID|> FIXED BIN(15) INIT(1);
//// DCL ROW_DATA CHAR(80);
//// EXEC CICS STARTBR FILE('ORDERS') RIDFLD(ROW_KEY) REQID(<|req>BROWSE_ID);
//// EXEC CICS READNEXT FILE('ORDERS') REQID(<|req>BROWSE_ID)
////      RIDFLD(ROW_KEY) INTO(ROW_DATA);
//// EXEC CICS READPREV FILE('ORDERS') REQID(<|req>BROWSE_ID)
////      RIDFLD(ROW_KEY) INTO(ROW_DATA);
//// EXEC CICS ENDBR FILE('ORDERS') REQID(<|req>BROWSE_ID);

verify.noDiagnosticsFrom(languages.Cics);
linker.expectLinks();
