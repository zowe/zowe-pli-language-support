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

// The name after `=>` resolves to a member of the structure type named in the
// handle's HANDLE attribute, whether the handle is declared directly or through an
// alias. The typed structure's member names form their own name space, so the
// ordinary variable ENV_TYP_CD does not hide the member ENV_TYP_CD.
// @compiler: true
// @filename: hndlmemb.pli
// @wrap: main
//// DEFINE STRUCTURE
////   1 <|t:ENV_INFO|>,
////     2 <|typ:ENV_TYP_CD|> CHAR(4),
////     2 CTX,
////       3 <|job:JOB_NM|> CHAR(8);
//// DEFINE ALIAS <|a:ENV_INFO_HANDLE|> HANDLE(<|t>ENV_INFO);
//// DCL <|h:H|> HANDLE(<|t>ENV_INFO);
//// DCL <|ha:HA|> TYPE(<|a>ENV_INFO_HANDLE);
//// DCL <|v:ENV_TYP_CD|> CHAR(4);
//// <|h>H = NEW(:ENV_INFO:);
//// <|ha>HA = <|h>H;
//// <|v>ENV_TYP_CD = <|h>H=><|typ>ENV_TYP_CD;
//// <|v>ENV_TYP_CD = <|ha>HA=><|typ>ENV_TYP_CD;
//// PUT SKIP LIST(<|h>H=><|job>JOB_NM);

linker.expectLinks();
verify.noDiagnostics();
