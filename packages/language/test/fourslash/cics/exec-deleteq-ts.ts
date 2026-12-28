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

// DELETEQ TS accepts either QNAME or QUEUE to name a temporary storage queue, and
// QUEUE can be paired with SYSID to identify the system.
// @compiler: true
// @filename: delqts.pli
// @wrap: main
//// DCL QN CHAR(16) INITIAL('QN');
//// DCL Q CHAR(8) INITIAL('Q');
//// DCL NAME CHAR(4) INITIAL('N');
//// EXEC CICS DELETEQ TS QNAME(QN);
//// EXEC CICS DELETEQ TS QUEUE(Q);
//// EXEC CICS DELETEQ TS QUEUE(Q) SYSID(NAME);

verify.noDiagnosticsFrom(languages.Cics);
