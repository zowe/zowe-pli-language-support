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

/// <reference path="../../fourslash/framework.ts" />

// A floating-point precision cannot include a scaling factor.
// @compiler: true
// @filename: ngfltscl.pli
// @wrap: main
//// DCL RATE FLOAT DECIMAL <|PREC|>(8,2);
//// RATE = 1;
//// PUT SKIP LIST(RATE);

verify.expectDiagnosticsAt("PREC", code.Error.IBM2424I);
