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

// A bare RETURN in a function leaves its declared return value missing.
// @compiler: true
// @filename: ngretval.pli
// @wrap: main
//// PUT SKIP LIST(BALANCE());
//// BALANCE: PROC RETURNS(FIXED BINARY(31));
////   <|RETURN|>;
//// END BALANCE;

verify.expectDiagnosticsAt("RETURN", code.Error.IBM2409I);
