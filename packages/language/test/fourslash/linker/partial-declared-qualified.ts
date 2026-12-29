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

// The linker follows each qualification level so that A.B resolves to B and X.Y.Z.W
// resolves to W.
// undeclared-structure-members.ts checks these assignments against incomplete declarations.
// @compiler: true
// @filename: partdclq.pli
// @wrap: main
//// DCL 1 A, 2 <|1:B|> FIXED BIN;
//// DCL 1 X, 2 Y, 3 Z, 4 <|2:W|> FIXED BIN;
//// A.<|1>B = 1;
//// X.Y.Z.<|2>W = 1;

linker.expectLinks();
