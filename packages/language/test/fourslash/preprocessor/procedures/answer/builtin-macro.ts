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

// ANSWER evaluates the built-in Counter and inserts the five-digit value 00001 into
// the generated assignment.
// @compiler: true
// @filename: bltinmac.pli
//// %MYMACRO: PROC;
////   ANSWER (Counter);
//// %END;
//// %ACTIVATE MYMACRO;
//// MAIN: PROC OPTIONS(MAIN);
//// DCL VAR FIXED;
//// VAR = MYMACRO;
//// END MAIN;

preprocessor.expectTokens(`
    MAIN: PROC OPTIONS(MAIN);
    DCL VAR FIXED;
    VAR = 00001;
    END MAIN;
`);
verify.noDiagnostics();
