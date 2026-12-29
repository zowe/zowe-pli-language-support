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

// CHILD is first defined as an unspecified structure, so that PARENT can hold a handle
// to it, and later defined with its members. A handle to CHILD reaches the members of
// that later definition through `=>`. The member PARENT of CHILD does not collide with
// the structure type PARENT, nor does the member CHILD_DATA with the variable CHILD_DATA.
// @compiler: true
// @filename: hndlfwd.pli
// @wrap: main
//// DEFINE STRUCTURE 1 CHILD;
//// DEFINE STRUCTURE
////   1 PARENT,
////     2 <|fc:FIRST_CHILD|> HANDLE CHILD,
////     2 <|pd:PARENT_DATA|> FIXED BIN(31);
//// DEFINE STRUCTURE
////   1 CHILD,
////     2 <|p:PARENT|> HANDLE PARENT,
////     2 <|nc:NEXT_CHILD|> HANDLE CHILD,
////     2 <|cd:CHILD_DATA|> FIXED BIN(31);
//// DCL <|hp:HP|> HANDLE PARENT;
//// DCL <|hc:HC|> HANDLE CHILD;
//// DCL <|v:CHILD_DATA|> FIXED BIN(31);
//// <|hp>HP = NEW(:PARENT:);
//// <|hc>HC = NEW(:CHILD:);
//// <|hp>HP=><|fc>FIRST_CHILD = <|hc>HC;
//// <|hc>HC=><|p>PARENT = <|hp>HP;
//// <|hc>HC=><|nc>NEXT_CHILD = <|hc>HC;
//// <|hc>HC=><|cd>CHILD_DATA = <|hp>HP=><|pd>PARENT_DATA;
//// <|v>CHILD_DATA = <|hc>HC=><|cd>CHILD_DATA;

linker.expectLinks();
verify.noDiagnostics();
