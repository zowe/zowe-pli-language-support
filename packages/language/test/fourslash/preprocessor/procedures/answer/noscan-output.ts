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

/// <reference path="../../../framework.ts" />

// ANSWER NOSCAN emits the identifier VAL in the assignment even though the active
// macro variable of the same name holds 100.
// @compiler: true
// @filename: noscnout.pli
//// %DCL VAL FIXED;
//// %VAL = 100;
//// %DEACTIVATE VAL;
//// %MYMACRO: PROC;
////   ANSWER ('VAR = VAL;') NOSCAN;
//// %END;
//// %ACTIVATE MYMACRO;
//// MAIN: PROC OPTIONS(MAIN);
//// DCL VAL FIXED;
//// VAL = 200;
//// DCL VAR FIXED;
//// %ACTIVATE VAL;
//// MYMACRO
//// END MAIN;

preprocessor.expectTokens(`
    MAIN: PROC OPTIONS(MAIN);
    DCL VAL FIXED;
    VAL = 200;
    DCL VAR FIXED; 
    VAR = VAL;
    END MAIN;
`);
verify.noDiagnostics();
