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

// A selector value of 42 matches the second WHEN clause, so only its assignment Y = 1
// is emitted.
// @compiler: true
// @filename: selvalue.pli
// @wrap: main
// @wrapTokens
//// DCL (X,Y,Z) FIXED BIN(31);
//// %VAR = 42;
//// %SELECT (VAR);
//// %WHEN (21) DO; X = 1; %END;
//// %WHEN (42) DO; Y = 1; %END;
//// %OTHERWISE DO; Z = 1; %END;
//// %END;

preprocessor.expectTokens(`
  DCL (X,Y,Z) FIXED BIN(31);
  Y = 1;
`);
