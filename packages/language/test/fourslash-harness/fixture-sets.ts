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

export const fixtureSets = ["fourslash", "fourslash-invalid"] as const;
export type FixtureSet = (typeof fixtureSets)[number];

export const compilerManifest = "compiler-inputs.json";
export type CompilerInputs = Record<string, FixtureSet>;

export function checkCompilerRC(set: FixtureSet, rc: number | undefined) {
  const invalid = set === "fourslash-invalid";
  if (rc !== undefined && (invalid ? rc >= 8 : rc === 0 || rc === 4)) return;
  const expected = invalid
    ? "compiler rejection (RC 8 or higher)"
    : "RC 0 or 4";
  const actual = rc === undefined ? "no component return code" : `RC ${rc}`;
  throw new Error(`${set} expects ${expected}, got ${actual}.`);
}
