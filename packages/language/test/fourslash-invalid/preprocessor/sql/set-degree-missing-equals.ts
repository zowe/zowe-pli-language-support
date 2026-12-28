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

/// <reference path="../../../fourslash/framework.ts" />

// SET CURRENT DEGREE requires an equals sign before its host variable.
// @compiler: true
// @filename: ndbdegr.pli
// @wrap: main
//// EXEC SQL INCLUDE SQLCA;
//// DCL PARALLELISM CHAR(3) INIT('ANY');
//// EXEC SQL SET CURRENT DEGREE <|colon::|>PARALLELISM;

verify.expectDiagnosticsAt(
  "colon",
  {
    source: languages.Db2Sql,
    severity: constants.Severity.E,
    message: "missing '=' at ':'",
  },
  {
    listing: [
      {
        source: languages.Db2Sql,
        severity: constants.Severity.E,
        message: /^DSNH016I\b.*"=" REQUIRED/,
      },
      {
        source: languages.Db2Sql,
        severity: constants.Severity.E,
        message: /^DSNH104I\b.*ILLEGAL SYMBOL ":"/,
      },
    ],
  },
);
