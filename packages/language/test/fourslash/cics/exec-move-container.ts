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

// MOVE CONTAINER accepts a new name with AS and source or destination qualifiers for
// activities, processes, and channels.
// @compiler: true
// @filename: movecont.pli
// @wrap: main
//// DCL NAME CHAR(16) INITIAL('NAME');
//// DCL NEWNAME CHAR(16) INITIAL('NEWNAME');
//// DCL ACT CHAR(16) INITIAL('0');
//// EXEC CICS MOVE CONTAINER(NAME) AS(NEWNAME);
//// EXEC CICS MOVE CONTAINER(NAME) AS(NEWNAME) FROMPROCESS;
//// EXEC CICS MOVE CONTAINER(NAME) AS(NEWNAME) FROMACTIVITY(ACT);
//// EXEC CICS MOVE CONTAINER(NAME) AS(NEWNAME) TOPROCESS;
//// EXEC CICS MOVE CONTAINER(NAME) AS(NEWNAME) TOACTIVITY(ACT);
//// EXEC CICS MOVE CONTAINER(NAME) AS(NEWNAME) CHANNEL('CHAN');
//// EXEC CICS MOVE CONTAINER(NAME) AS(NEWNAME) TOCHANNEL('CHAN');
//// EXEC CICS MOVE CONTAINER(NAME) AS(NEWNAME) CHANNEL('CHAN')
////      TOCHANNEL('CHAN2');

verify.noDiagnosticsFrom(languages.Cics);
