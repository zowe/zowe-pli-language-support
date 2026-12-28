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

// The two-word %GO TO returns to the loop label while A is nonzero, so the only
// emitted statement is PUT LIST(0).
// @compiler: true
// @filename: dogotolp.pli
// @wrap: main
// @wrapTokens
//// %declare A fixed;
//// %A = 3;
//// %myLoop: DO;
////   %A = A - 1;
////   %IF A <> 0 %THEN %GO TO myLoop;
////   PUT LIST(A);
//// %END;

preprocessor.expectTokens("PUT LIST(0);");
