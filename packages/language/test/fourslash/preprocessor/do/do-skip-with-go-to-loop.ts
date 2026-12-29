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

// A two-word %GO TO inside a skipped group produces no jump back to the label and
// emits no declaration.
// @compiler: true
// @filename: skgotolp.pli
// @wrap: main
// @wrapTokens
//// %declare A fixed;
//// %A = 3;
//// %myLoop: DO SKIP;
////   %A = A - 1;
////   %IF A <> 0 %THEN %GO TO myLoop;
////   DCL X%;A FIXED;
//// %END;

preprocessor.expectTokens(``);
