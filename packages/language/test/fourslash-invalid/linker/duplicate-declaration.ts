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

/// <reference path="../../fourslash/framework.ts" />

// The second declaration of TOTAL repeats a name in the same block.
// @compiler: true
// @filename: ngredcl.pli
// @wrap: main
//// DCL TOTAL FIXED BINARY(31);
//// DCL <|TOTAL|> CHARACTER(8);
//// TOTAL = 1;
//// PUT SKIP LIST(TOTAL);

verify.expectDiagnosticsAt("TOTAL", code.Error.IBM1306I);
