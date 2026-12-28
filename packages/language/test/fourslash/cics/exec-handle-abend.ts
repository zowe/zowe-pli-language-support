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

// HANDLE ABEND accepts a program name for the handler and the CANCEL and RESET forms
// for changing abend handling.
// @compiler: true
// @filename: hndlabnd.pli
// @wrap: main
//// EXEC CICS HANDLE ABEND;
//// EXEC CICS HANDLE ABEND CANCEL;
//// EXEC CICS HANDLE ABEND PROGRAM('AAAAAAAA');
//// /* LABEL not supported in PL/I: */
//// /* EXEC CICS HANDLE ABEND LABEL(L); */
//// EXEC CICS HANDLE ABEND RESET;

verify.noDiagnosticsFrom(languages.Cics);
