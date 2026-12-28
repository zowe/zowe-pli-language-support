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

// The linker resolves B.C and B.D to different structures even though both qualified
// names omit the intermediate level K.
// @compiler: true
// @filename: qnampart.pli
// @wrap: main
//// DCL 1 A,
////        2 <|b1:B|>,
////          3 K, /* Should be skipped in qualification */
////            4 <|c:C|> CHAR(8) INIT('C');
//// DCL 1 A2,
////        2 <|b2:B|>,
////          3 K, /* Should be skipped in qualification */
////            4 <|d:D|> CHAR(8) INIT('D');
//// PUT LIST(<|b1>B.<|c>C);
//// PUT LIST(<|b2>B.<|d>D);

linker.expectLinks();
