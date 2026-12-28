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

// The null macro statement between A and B lets their character values join into the
// single PL/I identifier HelloWorld.
// @compiler: true
// @filename: factvars.pli
// @wrap: main
// @wrapTokens
//// DCL HELLOWORLD FIXED BIN(31);
//// %declare (A, B) character;
//// %A = 'Hello';
//// %B = 'World';
//// A%;B = 123;

preprocessor.expectTokens(`
  DCL HELLOWORLD FIXED BIN(31);
  HelloWorld = 123;
`);
