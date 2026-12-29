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

// An assignment to C and a subsequent PUT LIST(C) both resolve to the FIXED
// declaration that follows them.
// @compiler: true
// @filename: impbfuse.pli
// @wrap: main
//// <|1>C = 1;
//// PUT LIST(<|1>C);
//// DCL <|1:C|> FIXED(15) INIT(0);

verify.noDiagnostics();
linker.expectLinks();
