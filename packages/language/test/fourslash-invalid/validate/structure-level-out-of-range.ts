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

// A structure member level must fit in the range 1 through 255.
// @compiler: true
// @filename: nglevel.pli
// @wrap: main
//// DCL 1 RECORD,
////       <|level:256|> AMOUNT FIXED BINARY(31);
//// PUT SKIP LIST(RECORD.AMOUNT);

verify.expectDiagnosticsAt("level", code.Error.IBM1363I);
