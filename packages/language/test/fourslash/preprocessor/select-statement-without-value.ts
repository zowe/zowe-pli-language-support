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

// In a %SELECT without a selector expression, the first WHEN condition is false and
// the second is true, so Y is assigned 1.
// @compiler: true
// @filename: selnoval.pli
// @wrap: main
// @wrapTokens
//// DCL (X,Y) FIXED BIN(31);
//// %FAL = 0;
//// %TRU = 1;
//// %SELECT;
//// %WHEN (FAL) DO; X = 1; %END;
//// %WHEN (TRU) DO; Y = 1; %END;
//// %END;

preprocessor.expectTokens(`
  DCL (X,Y) FIXED BIN(31);
  Y = 1;
`);
