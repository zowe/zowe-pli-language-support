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

// CANCEL accepts a request ID qualified by SYSID or TRANSID, and separate forms
// identify a named activity, an acquired activity, or an acquired process.
// @compiler: true
// @filename: execcncl.pli
// @wrap: main
//// DCL ID CHAR(8) INITIAL('0');
//// DCL NAME CHAR(4) INITIAL('NAME');
//// DCL NAME16 CHAR(16) INITIAL('NAME16');
//// EXEC CICS CANCEL;
//// EXEC CICS CANCEL REQID(ID);
//// EXEC CICS CANCEL REQID(ID) SYSID(NAME);
//// EXEC CICS CANCEL REQID(ID) TRANSID(NAME);
//// EXEC CICS CANCEL ACTIVITY(NAME16);
//// EXEC CICS CANCEL ACQACTIVITY;
//// EXEC CICS CANCEL ACQPROCESS;

verify.noDiagnosticsFrom(languages.Cics);
