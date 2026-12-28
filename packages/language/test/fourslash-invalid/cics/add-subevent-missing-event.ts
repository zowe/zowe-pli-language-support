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

// ADD SUBEVENT requires the parent EVENT operand.
// @compiler: true
// @filename: ncaddevt.pli
// @wrap: main
//// EXEC CICS ADD <|child:SUBEVENT('PACKED')|>;

verify.expectDiagnosticsAt(
  "child",
  {
    source: languages.Cics,
    severity: constants.Severity.E,
    message: "Missing required option: EVENT",
  },
  {
    listing: {
      source: languages.Cics,
      severity: constants.Severity.S,
      message: /^DFH7229I S\s+'EVENT\(\)' REQUIRED/,
    },
  },
);
