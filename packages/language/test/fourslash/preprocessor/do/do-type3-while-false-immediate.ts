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

/// <reference path="../../framework.ts" />

// The initial counter value already fails the WHILE condition, so the indexed loop
// emits no tokens.
// @compiler: true
// @filename: t3whfimm.pli
// @wrap: main
// @wrapTokens
//// %DCL I FIXED;
//// %DO I = 1 TO 1 WHILE(I < 1);
////   I
//// %END;

preprocessor.expectTokens("");
