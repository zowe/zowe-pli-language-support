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

// Declaring the built-in ABS explicitly with BUILTIN is valid. The call ABS(-1)
// resolves to that declaration without a diagnostic.
// @compiler: true
// @filename: rptbidcl.pli
// @wrap: main
//// DCL <|1:ABS|> BUILTIN;
//// PUT LIST(<|1>ABS(-1));

verify.noDiagnostics();
linker.expectLinks();
