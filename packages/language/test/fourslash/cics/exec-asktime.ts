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

// ASKTIME accepts the PL/I variable TIME as the destination for its ABSTIME result.
// @compiler: true
// @filename: exasktim.pli
// @wrap: main
//// DCL TIME FIXED DEC(15);
//// EXEC CICS ASKTIME ABSTIME(TIME);

verify.noDiagnosticsFrom(languages.Cics);
