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

// Comparing the macro value 12 with 3 makes the equality false, so the ELSE branch
// emits PUT LIST('CORRECT').
// @compiler: true
// @filename: ifnumneg.pli
// @wrap: main
// @wrapTokens
//// %A = 12;
//// %IF A = 3 %THEN DO;
////   PUT LIST('ERROR');
//// %END;
//// %ELSE DO;
////   PUT LIST('CORRECT');
//// %END;

preprocessor.expectTokens("PUT LIST('CORRECT');");
