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

// DELAY accepts a relative duration expressed with FOR, a target time expressed with
// UNTIL, and the INTERVAL and TIME forms.
// @compiler: true
// @filename: execdlay.pli
// @wrap: main
//// DCL ID CHAR(8) INITIAL('0');
//// EXEC CICS DELAY INTERVAL(100);
//// EXEC CICS DELAY TIME(100);
//// EXEC CICS DELAY FOR HOURS(1) MINUTES(2) SECONDS(3) MILLISECS(4);
//// EXEC CICS DELAY UNTIL HOURS(1) MINUTES(2) SECONDS(3);
//// EXEC CICS DELAY REQID(ID);
//// EXEC CICS DELAY;

verify.noDiagnosticsFrom(languages.Cics);
