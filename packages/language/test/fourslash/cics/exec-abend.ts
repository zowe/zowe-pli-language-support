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

// EXEC CICS ABEND accepts ABCODE and NODUMP individually or together. The test also
// covers ABEND alone and ABEND CANCEL.
// @compiler: true
// @filename: execabnd.pli
// @wrap: main
//// EXEC CICS ABEND;
//// EXEC CICS ABEND ABCODE('LGCA');
//// EXEC CICS ABEND NODUMP;
//// EXEC CICS ABEND CANCEL;
//// EXEC CICS ABEND ABCODE('LGCA') NODUMP;

verify.noDiagnosticsFrom(languages.Cics);
