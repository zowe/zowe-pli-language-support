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

// With no macro directives present, the preprocessor passes through the tokens of a
// normal FIXED BIN(31) declaration.
// @compiler: true
// @filename: normfile.pli
// @wrap: main
// @wrapTokens
//// dcl A fixed bin(31);

preprocessor.expectTokens(["DCL", "A", "FIXED", "BIN", "(", "31", ")", ";"]);
