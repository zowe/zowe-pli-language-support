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

/// <reference path="../framework.ts" />

// ADD SUBEVENT uses two PL/I character operands to associate a child event with its parent.
// @compiler: true
// @filename: cxaddevt.pli
// @wrap: main
//// DCL <|child:CHILD_EVENT|> CHAR(16) INIT('PACKED');
//// DCL <|parent:PARENT_EVENT|> CHAR(16) INIT('ORDER_READY');
//// EXEC CICS ADD SUBEVENT(<|child>CHILD_EVENT) EVENT(<|parent>PARENT_EVENT);

verify.noDiagnosticsFrom(languages.Cics);
linker.expectLinks();
