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

// SPOOLCLOSE cannot both keep and delete the same spool file.
// @compiler: true
// @filename: ncspool.pli
// @wrap: main
//// DCL SPOOL_TOKEN CHAR(8) INIT('TOKEN');
//// EXEC CICS SPOOLCLOSE TOKEN(SPOOL_TOKEN) KEEP <|disposition:DELETE|>;

verify.expectDiagnosticsAt(
  "disposition",
  {
    source: languages.Cics,
    severity: constants.Severity.E,
    message:
      "Exactly one option required, options are mutually exclusive: KEEP or DELETE",
  },
  {
    listing: {
      source: languages.Cics,
      severity: constants.Severity.E,
      message: /^DFH7230I E\s+'DELETE' CONFLICTS WITH 'KEEP'/,
    },
  },
);
