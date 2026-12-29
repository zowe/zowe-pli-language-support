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

// The scalar macro initializer lists 1, 2, 3, 4, and 5, and the generated PUT
// statement uses the first value, 1.
// @compiler: true
// @filename: simpmnum.pli
// @wrap: main
// @wrapTokens
//// %DECLARE A FIXED INIT(1, 2, 3, 4, 5);
//// PUT LIST(A);

// It should only pick the first one
// TODO: Consider showing a warning for multiple initial values
preprocessor.expectTokens("PUT LIST(1);");
