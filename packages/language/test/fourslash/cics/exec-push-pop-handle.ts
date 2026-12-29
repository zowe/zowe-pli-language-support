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

// PUSH HANDLE and POP HANDLE are recognized as a pair for saving and restoring the
// current CICS handlers.
// @compiler: true
// @filename: pushpoph.pli
// @wrap: main
//// EXEC CICS PUSH HANDLE;
//// EXEC CICS POP HANDLE;

verify.noDiagnosticsFrom(languages.Cics);
