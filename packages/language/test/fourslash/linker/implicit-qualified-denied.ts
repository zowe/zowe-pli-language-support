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

// The B in the assignment A.B = 1 resolves to the level-2 member B declared under A.
// undeclared-qualified-name.ts checks the diagnostic for the same assignment without a declaration.
// @compiler: true
// @filename: impqdeny.pli
// @wrap: main
//// DCL 1 A, 2 <|1:B|> FIXED BIN(31);
//// A.<|1>B = 1;

linker.expectLinks();
