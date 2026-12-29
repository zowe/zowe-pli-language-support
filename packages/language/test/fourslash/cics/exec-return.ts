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

// RETURN can end the task on its own or name the next transaction with TRANSID and
// pass data in a communication area or channel.
// @compiler: true
// @filename: exreturn.pli
// @wrap: main
//// DCL COMMAREA AREA;
//// DCL AREA AREA;
//// EXEC CICS RETURN;
//// EXEC CICS RETURN TRANSID('SSC1') COMMAREA(COMMAREA);
//// EXEC CICS RETURN TRANSID('SSC1') COMMAREA(COMMAREA) LENGTH(100);
//// EXEC CICS RETURN TRANSID('SSP1') CHANNEL('NAME');
//// EXEC CICS RETURN TRANSID('SSP1') IMMEDIATE;
//// EXEC CICS RETURN INPUTMSG(AREA);
//// EXEC CICS RETURN INPUTMSG(AREA) INPUTMSGLEN(32500);
//// EXEC CICS RETURN ENDACTIVITY;
//// EXEC CICS RETURN TRANSID('SSP2') COMMAREA(COMMAREA);
//// EXEC CICS RETURN TRANSID('SSP3') COMMAREA(COMMAREA);
//// EXEC CICS RETURN TRANSID('SSP4') COMMAREA(COMMAREA);

verify.noDiagnosticsFrom(languages.Cics);
