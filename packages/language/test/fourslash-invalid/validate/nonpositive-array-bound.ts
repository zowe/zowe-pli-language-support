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

// An array with an implicit lower bound of one cannot have a negative upper bound.
// @compiler: true
// @filename: ngarrbnd.pli
// @wrap: main
//// DCL READINGS<|bound:(|>-2) FIXED BINARY(15);
//// PUT SKIP LIST(READINGS(1));

verify.expectDiagnosticsAt("bound", code.Error.IBM1295I);
