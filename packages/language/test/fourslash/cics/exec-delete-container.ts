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

// DELETE CONTAINER accepts a container name on its own or qualified by an activity, a
// process, or a channel.
// @compiler: true
// @filename: delcont.pli
// @wrap: main
//// DCL NAME CHAR(16) INITIAL('NAME');
//// EXEC CICS DELETE CONTAINER(NAME);
//// EXEC CICS DELETE CONTAINER(NAME) ACTIVITY(NAME);
//// EXEC CICS DELETE CONTAINER(NAME) ACQACTIVITY;
//// EXEC CICS DELETE CONTAINER(NAME) PROCESS;
//// EXEC CICS DELETE CONTAINER(NAME) ACQPROCESS;
//// EXEC CICS DELETE CONTAINER(NAME) CHANNEL('CHAN');

verify.noDiagnosticsFrom(languages.Cics);
