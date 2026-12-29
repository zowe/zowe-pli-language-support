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

// An XML host variable declaration requires AS before its LOB type.
// @compiler: true
// @filename: ndbxml.pli
// @wrap: main
//// DCL XML_DATA SQL TYPE IS XML <|lob:BLOB|>(16);

verify.expectDiagnosticsAt("lob", code.Severe.IBM3782I);
