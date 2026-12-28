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

// The SQL host reference :Z and the later PL/I assignment to Z both resolve to the
// explicitly declared binary variable.
// The warning for an implicit SQL host variable is covered in implicit-host-variable-unset.ts.
// @compiler: true
// @filename: hostwarn.pli
// @wrap: main
//// DCL <|1:Z|> FIXED BIN(31);
//// EXEC SQL INCLUDE SQLCA;
//// EXEC SQL SELECT 1 INTO :<|1>Z FROM T;
//// <|1>Z = 123;

linker.expectLinks();
