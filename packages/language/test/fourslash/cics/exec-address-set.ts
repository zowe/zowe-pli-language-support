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

// The ADDRESS SET form accepts a data area as its SET operand and a PL/I pointer as
// its USING operand.
// @compiler: true
// @filename: exadrset.pli
// @wrap: main
//// DCL DATA POINTER;
//// DCL PTR POINTER;
//// EXEC CICS ADDRESS SET(DATA) USING(PTR);

verify.noDiagnosticsFrom(languages.Cics);
