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

// RECEIVE MAP accepts a map name alone or with a destination area, a returned pointer,
// or a terminal partition.
// @compiler: true
// @filename: recvmap.pli
// @wrap: main
//// DCL AREA FIXED INITIAL(0);
//// DCL LEN FIXED BIN(15) INITIAL(0);
//// DCL PTR POINTER;
//// DCL NAME CHAR(2) INITIAL('NM');
//// DCL NAMEI CHAR(2) INITIAL('NM');
//// EXEC CICS RECEIVE MAP('NAME');
//// EXEC CICS RECEIVE MAP('NAME') INTO(AREA);
//// EXEC CICS RECEIVE MAP('NAME') SET(PTR);
//// EXEC CICS RECEIVE MAP('NAME') TERMINAL;
//// EXEC CICS RECEIVE MAP('NAME') FROM(AREA);
//// EXEC CICS RECEIVE MAP('NAME') FROM(AREA) LENGTH(LEN);
//// EXEC CICS RECEIVE MAP('NAME') TERMINAL ASIS;
//// EXEC CICS RECEIVE MAP('NAME') TERMINAL INPARTN(NAME);

verify.noDiagnosticsFrom(languages.Cics);
