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

// SPOOLOPEN returns the input stream token used by SPOOLCLOSE KEEP.
// @compiler: true
// @filename: cxspool.pli
// @wrap: main
//// DCL <|token:SPOOL_TOKEN|> CHAR(8);
//// EXEC CICS SPOOLOPEN INPUT TOKEN(<|token>SPOOL_TOKEN) USERID('READER');
//// EXEC CICS SPOOLCLOSE TOKEN(<|token>SPOOL_TOKEN) KEEP;

verify.noDiagnosticsFrom(languages.Cics);
linker.expectLinks();
