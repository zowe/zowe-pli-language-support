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

// The BFSTRING used by PUT inside the WHEN group resolves to the declaration in that
// same group.
// @compiler: true
// @filename: selwhen.pli
// @wrap: main
//// SELECT (123);
////    WHEN (123)
////    DO;
////        DCL <|1:BFSTRING|> CHAR(255);
////        PUT SKIP LIST(<|1>BFSTRING);
////    END;
//// END;

linker.expectLinks();
