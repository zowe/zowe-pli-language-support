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

// Inside LABL, a read before the local declaration of A resolves to that local
// variable. Reads outside LABL resolve to the enclosing A.
// @compiler: true
// @filename: usebdcl1.pli
// @wrap: main
//// DCL <|1:A|> CHAR(8) INIT('A');
//// PUT LIST(<|1>A); /* -> 'A' */
////
//// LABL: PROCEDURE;
////   PUT LIST(<|2>A); /* -> 'A2' */
////   DCL <|2:A|> CHAR(8) INIT('A2');
////   PUT LIST(<|2>A); /* -> 'A2' */
//// END LABL;
////
//// PUT LIST(<|1>A); /* -> 'A' */
//// CALL LABL;
//// PUT LIST(<|1>A); /* -> 'A' */

linker.expectLinks();
