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

// ENQ accepts a named resource, its optional length, and the UOW, TASK, or MAXLIFETIME
// options for the lock.
// @compiler: true
// @filename: execenq.pli
// @wrap: main
//// DCL RES CHAR(8) INITIAL('RES');
//// DCL LEN FIXED BIN(15) INITIAL(0);
//// DCL LEN2 FIXED BIN(31) INITIAL(0);
//// EXEC CICS ENQ RESOURCE(RES);
//// EXEC CICS ENQ RESOURCE(RES) LENGTH(LEN);
//// EXEC CICS ENQ RESOURCE(RES) UOW;
//// EXEC CICS ENQ RESOURCE(RES) MAXLIFETIME(LEN2);
//// EXEC CICS ENQ RESOURCE(RES) TASK;

verify.noDiagnosticsFrom(languages.Cics);
