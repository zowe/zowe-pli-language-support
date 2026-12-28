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

// The ABC inside OUTER resolves to its local declaration, while the references before
// and after OUTER resolve to the enclosing ABC.
// @compiler: true
// @filename: procscop.pli
// @wrap: main
//// DCL <|1:ABC|> CHAR(8);
//// PUT LIST(<|1>ABC);
////
//// OUTER: PROCEDURE;
////  DCL <|2:ABC|> CHAR(8);
////  PUT LIST(<|2>ABC);
//// END OUTER;
////
//// PUT LIST(<|1>ABC);

linker.expectLinks();
