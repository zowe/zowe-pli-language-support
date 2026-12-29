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

// A macro variable declaration cannot specify FLOAT.
// @compiler: true
// @filename: ngppflt.pli
// @wrap: main
//// %DCL RATE <|FLOAT|>;
//// PUT SKIP LIST('DONE');

verify.expectDiagnosticsAt("FLOAT", code.Error.IBM3552I, {
  listing: [code.Error.IBM3552I, code.Warning.IBM3258I, code.Warning.IBM3325I],
});
