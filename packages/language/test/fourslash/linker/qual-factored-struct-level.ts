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

// The B in A.B resolves to the level-2 member even when the declaration encloses the
// level and name in parentheses.
// @compiler: true
// @filename: qfactlvl.pli
// @wrap: main
//// DCL
////   1 A,
////     (2 <|1:B|>) FIXED BIN(31) INIT(0);
//// PUT LIST(A.<|1>B);

linker.expectLinks();
