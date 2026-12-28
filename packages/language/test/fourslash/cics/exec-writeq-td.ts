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

// WRITEQ TD accepts a transient data queue and a source buffer, with or without an
// explicit buffer length.
// @compiler: true
// @filename: writeqtd.pli
// @wrap: main
//// DCL NAME CHAR(4) INITIAL('NAME');
//// DCL QAREA FIXED BIN(15) INITIAL(0);
//// DCL LEN FIXED BIN(15) INITIAL(0);
//// EXEC CICS WRITEQ TD QUEUE(NAME) FROM(QAREA);
//// EXEC CICS WRITEQ TD QUEUE(NAME) FROM(QAREA) LENGTH(LEN);

verify.noDiagnosticsFrom(languages.Cics);
