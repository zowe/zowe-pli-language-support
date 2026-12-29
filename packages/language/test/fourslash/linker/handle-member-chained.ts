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

// Each name after `=>` resolves within the structure type of the handle before it: a
// handle member continues the chain into its own type (also when that type is first
// defined as an unspecified structure), a member can be qualified further with `.`, and
// the level-1 type name designates the whole structure. A name that is not a member of
// the handle's type does not resolve, even when it is a member of another type.
// @wrap: main
//// DEFINE STRUCTURE 1 <|in:INNER_T|>, 2 <|val:VAL|> FIXED BIN(31);
//// DEFINE STRUCTURE 1 LATER_T;
//// DEFINE STRUCTURE
////   1 <|out:OUTER_T|>,
////     2 <|nx:NEXT|> HANDLE(<|in>INNER_T),
////     2 <|lt:LATER|> HANDLE(LATER_T),
////     2 <|grp:GRP|>,
////       3 <|k:K|> FIXED BIN(31);
//// DEFINE STRUCTURE 1 LATER_T, 2 <|lv:LV|> FIXED BIN(31);
//// DCL <|o:O|> HANDLE(<|out>OUTER_T);
//// DCL <|cp:COPY|> TYPE(<|out>OUTER_T);
//// DCL <|x:X|> FIXED BIN(31);
//// <|x>X = <|o>O=><|nx>NEXT=><|val>VAL;
//// <|x>X = <|o>O=><|lt>LATER=><|lv>LV;
//// <|x>X = <|o>O=><|grp>GRP.<|k>K;
//// <|cp>COPY = <|o>O=><|out>OUTER_T;
//// <|x>X = <|o>O=><|bad:VAL|>;

linker.expectLinks();
verify.expectExclusiveDiagnosticsAt("bad", code.LSP.UnknownIdentifier);
