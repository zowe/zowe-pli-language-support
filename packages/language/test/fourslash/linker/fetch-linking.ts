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

// The name A in FETCH A resolves to the ENTRY declaration for A.
// @compiler: true
// @filename: fetchlnk.pli
// @wrap: main
//// dcl <|a:A|> entry;
//// fetch <|a>A;

linker.expectLinks();
