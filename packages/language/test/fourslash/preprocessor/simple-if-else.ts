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

// The macro condition is zero, so the preprocessor emits the ELSE assignment Y = 1.
// @compiler: true
// @filename: ifelse.pli
// @wrap: main
// @wrapTokens
//// DCL (X,Y) FIXED BIN(31);
//// %IF 0 %THEN DO; X = 1; %END;
//// %ELSE DO; Y = 1; %END;

preprocessor.expectTokens(`
  DCL (X,Y) FIXED BIN(31);
  Y = 1;
`);
