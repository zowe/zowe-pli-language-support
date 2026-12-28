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

// In a type 3 DO loop, the control variable in DO I = 0 TO 10 and the I in PUT LIST(I)
// resolve to the same declaration.
// @compiler: true
// @filename: dot3link.pli
// @wrap: main
//// DCL <|1:I|> FIXED;
//// DO <|1>I = 0 TO 10;
////   PUT LIST(<|1>I);
//// END;

linker.expectLinks();
