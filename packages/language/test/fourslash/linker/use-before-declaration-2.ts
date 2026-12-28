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

// Both PUT statements resolve A to the same declaration, including the one that
// appears before DCL A.
// @compiler: true
// @filename: usebdcl2.pli
// @wrap: main
//// PUT LIST(<|1>A);
//// DCL <|1:A|> CHAR(8) INIT('A');
//// PUT LIST(<|1>A);

linker.expectLinks();
