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

// Each %ITERATE skips the declaration below it, and %LEAVE ends the loop when A
// reaches zero, so no declaration is emitted.
// @compiler: true
// @filename: dofiter.pli
// @wrap: main
// @wrapTokens
//// %declare A fixed;
//// %A = 3;
//// %DO FOREVER;
////   %A = A - 1;
////   %IF A = 0 %THEN %LEAVE;
////   %ELSE %ITERATE;
////   dcl X%;A fixed;
//// %END;

preprocessor.expectTokens([]);
