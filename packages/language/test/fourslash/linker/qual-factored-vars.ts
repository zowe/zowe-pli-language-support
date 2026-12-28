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

// One declaration gives A and B the same CHAR(8) attributes, but each PUT reference
// resolves to its own variable.
// @compiler: true
// @filename: qfactvar.pli
// @wrap: main
//// DCL (
////   <|1:A|>,
////   <|2:B|>
//// ) CHAR(8);
//// PUT LIST(<|1>A);
//// PUT LIST(<|2>B);

linker.expectLinks();
