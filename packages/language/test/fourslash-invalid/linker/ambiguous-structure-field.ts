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

// Two structures declare AMOUNT. An unqualified reference is ambiguous.
// @compiler: true
// @filename: ngambfld.pli
// @wrap: main
//// DCL 1 INVOICE, 2 AMOUNT FIXED DECIMAL(7,2);
//// DCL 1 PAYMENT, 2 AMOUNT FIXED DECIMAL(7,2);
//// INVOICE.AMOUNT = 10;
//// PAYMENT.AMOUNT = 20;
//// PUT SKIP LIST(<|AMOUNT|>);

verify.expectDiagnosticsAt("AMOUNT", code.Severe.IBM1881I);
