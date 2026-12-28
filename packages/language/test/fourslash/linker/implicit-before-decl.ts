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

// A read and an assignment before DCL A resolve to the same declaration as the read
// that follows it.
// @compiler: true
// @filename: impbfdcl.pli
// @wrap: main
//// PUT LIST(<|a>A);
//// <|a>A = 'A2';
//// DCL <|a:A|> CHAR(8) INIT('A');
//// PUT LIST(<|a>A);

linker.expectLinks();
