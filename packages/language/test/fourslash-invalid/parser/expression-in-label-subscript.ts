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

// A subscripted statement label requires an integer constant.
// @compiler: true
// @filename: nglblsub.pli
// @wrap: main
//// DCL STEP(3) LABEL;
//// STEP(<|index:1|> + 1): PUT SKIP LIST('DONE');

verify.expectDiagnosticsAt("index", code.Severe.IBM3988I, {
  listing: code.Error.IBM1352I,
});
