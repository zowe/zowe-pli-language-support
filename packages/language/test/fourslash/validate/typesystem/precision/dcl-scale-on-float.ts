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

/// <reference path="../../../framework.ts" />

// The validator accepts FLOAT PREC(10), which specifies a precision of 10 digits
// without a scaling factor.
// float-with-scaling-factor.ts checks the diagnostic when PREC includes a scale.
// @compiler: true
// @filename: dclscflt.pli
// @wrap: main
//// DCL NUMBER FLOAT <|PREC|>(10);

verify.noDiagnostics("PREC");
