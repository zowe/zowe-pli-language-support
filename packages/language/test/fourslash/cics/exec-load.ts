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

// LOAD accepts a program name and can return the program address through SET and its
// length through LENGTH or FLENGTH.
// @compiler: true
// @filename: execload.pli
// @wrap: main
//// DCL LEN FIXED BIN(15) INITIAL(0);
//// DCL LEN2 FIXED BIN(31) INITIAL(0);
//// DCL NAME CHAR(8) INITIAL('NAME');
//// DCL PTR POINTER;
//// EXEC CICS LOAD PROGRAM(NAME);
//// EXEC CICS LOAD PROGRAM(NAME) SET(PTR);
//// EXEC CICS LOAD PROGRAM(NAME) SET(PTR) LENGTH(LEN);
//// EXEC CICS LOAD PROGRAM(NAME) SET(PTR) FLENGTH(LEN2);

verify.noDiagnosticsFrom(languages.Cics);
