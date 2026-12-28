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

// Both PUT statements refer to the same explicitly declared ABC, even though each
// reference occurs at a different source position.
// references-after-redeclaration.ts exercises the duplicate declaration.
// @compiler: true
// @filename: ignredcl.pli
// @wrap: main
//// DCL <|1:ABC|> CHAR(8);
//// PUT LIST(<|1>ABC);
//// PUT LIST(<|1>ABC);

linker.expectLinks();
