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

// SEND MAP accepts a named map and map set, and recognizes DATAONLY and MAPONLY as
// separate ways to select the output.
// @compiler: true
// @filename: sendmap.pli
// @wrap: main
//// DCL PTR POINTER;
//// DCL VALUE FIXED BIN(15) INITIAL(0);
//// DCL AREA AREA;
//// DCL NAMEO CHAR(8);
//// EXEC CICS SEND MAP('NAME');
//// EXEC CICS SEND MAP('NAME') MAPSET('MAPSET');
//// EXEC CICS SEND MAP('NAME') FROM(AREA);
//// EXEC CICS SEND MAP('NAME') DATAONLY;
//// EXEC CICS SEND MAP('NAME') FROM(AREA) LENGTH(100);
//// EXEC CICS SEND MAP('NAME') MAPONLY;
//// EXEC CICS SEND MAP('NAME') CURSOR;
//// EXEC CICS SEND MAP('NAME') CURSOR(VALUE);
//// EXEC CICS SEND MAP('NAME') FORMFEED;
//// EXEC CICS SEND MAP('NAME') ERASE;
//// EXEC CICS SEND MAP('NAME') ERASE ALTERNATE;
//// EXEC CICS SEND MAP('NAME') ERASE DEFAULT;
//// EXEC CICS SEND MAP('NAME') ERASEAUP;
//// EXEC CICS SEND MAP('NAME') PRINT;
//// EXEC CICS SEND MAP('NAME') FREEKB;
//// EXEC CICS SEND MAP('NAME') ALARM;
//// EXEC CICS SEND MAP('NAME') FRSET;
//// EXEC CICS SEND MAP('NAME') NLEOM;
//// EXEC CICS SEND MAP('NAME') MSR(100);
//// EXEC CICS SEND MAP('NAME') FMHPARM('NAME');
//// EXEC CICS SEND MAP('NAME') OUTPARTN('NA');
//// EXEC CICS SEND MAP('NAME') ACTPARTN('NA');
//// EXEC CICS SEND MAP('NAME') LDC('NA');
//// EXEC CICS SEND MAP('NAME') ACCUM;
//// EXEC CICS SEND MAP('NAME') TERMINAL;
//// EXEC CICS SEND MAP('NAME') SET(PTR);
//// EXEC CICS SEND MAP('NAME') PAGING;
//// EXEC CICS SEND MAP('NAME') TERMINAL WAIT;
//// EXEC CICS SEND MAP('NAME') TERMINAL WAIT LAST;
//// EXEC CICS SEND MAP('NAME') TERMINAL LAST;
//// EXEC CICS SEND MAP('NAME') REQID('NA');
//// EXEC CICS SEND MAP('NAME') HONEOM;
//// EXEC CICS SEND MAP('NAME') L40;
//// EXEC CICS SEND MAP('NAME') L64;
//// EXEC CICS SEND MAP('NAME') L80;

verify.noDiagnosticsFrom(languages.Cics);
