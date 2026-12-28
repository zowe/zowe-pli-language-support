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

// Assigning 'B' to the implicit macro A leaves it inactive, so the generated
// declaration keeps the identifier A.
// @compiler: true
// @filename: impnoact.pli
// @wrap: main
// @wrapTokens
//// %A = 'B';
//// DCL A CHARACTER;

/* A is not replaced */
preprocessor.expectTokens("DCL A CHARACTER;");
