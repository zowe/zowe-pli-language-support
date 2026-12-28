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

// The WITH form of %REPLACE substitutes 5 for X in FIXED BIN(X), giving the generated
// declaration a precision of 5.
// @compiler: true
// @filename: repwnum.pli
// @wrap: main
// @wrapTokens
//// %REPLACE X WITH 5;
//// dcl A fixed bin(X);

preprocessor.expectTokens("dcl A fixed bin(5);");
