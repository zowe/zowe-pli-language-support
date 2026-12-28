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

// DOCUMENT CREATE returns a document token that DOCUMENT DELETE takes as input.
// @compiler: true
// @filename: cxdoc.pli
// @wrap: main
//// DCL <|doc:DOC_TOKEN|> CHAR(16);
//// EXEC CICS DOCUMENT CREATE DOCTOKEN(<|doc>DOC_TOKEN);
//// EXEC CICS DOCUMENT DELETE DOCTOKEN(<|doc>DOC_TOKEN);

verify.noDiagnosticsFrom(languages.Cics);
linker.expectLinks();
