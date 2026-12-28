# Testing

The PL/I language server features a sophisticated testing infrastructure via the fourslash framework.

It enables developers to easily create individual workspaces of PL/I code and run tests against those snippets. The tests themselves run as simple JavaScript inside of a node.js sandbox.

## Running the tests

Running all tests is as simple as running `pnpm test` in your terminal. Additional testing scripts can be found in the `package.json` of the root project. Running the fourslash tests only can be done via the `pnpm test:fourslash` script.

The harness also discovers [fourslash-invalid](../packages/language/test/fourslash-invalid). Put a deliberately invalid program there and mark the offending token with a fourslash range. Use `verify.expectDiagnosticsAt` with the expected IBM diagnostic so the same fixture checks the language server and the compiler listing. To run just these fixtures against the language server, use `pnpm test:fourslash -t fourslash-invalid`.

When the language server and compiler diagnose the same error differently, specify the listing's diagnostics explicitly, for example `verify.expectDiagnosticsAt("OUTPUT", code.Error.IBM2462I, { listing: code.Error.IBM1310I })`. The report shows both expectations in the expanded row. Without this option, both runs use the same expectation.

## Running the compiler tests

An additional benefit to the fourslash infrastructure is the ability to run the tests against the compiler. This enables developers to confirm that the behavior of the language server aligns to the behavior of the compiler.

Before the first mainframe run, copy [values.example.json](../scripts/jobcard/values.example.json) to `scripts/jobcard/values.json`. Set `PROFILE` to your z/OSMF profile, `DATASET_NAME` to the library where the script will write source and JCL members, `MODEL_DATASET` to the model library, and `JOBACCT` and `ACCT` to your installation's job accounting values. Git ignores this local configuration.

Run the complete workflow from the workspace root. Each stage starts only after the previous one succeeds.

```sh
pnpm verifyWithListings
```

1. `pnpm extractTestsToCompile` writes the inputs tagged `@compiler: true` from both fixture sets directly into the directory specified by `GENERATED_SRC` in your local configuration. The generated `compiler-inputs.json` records each PL/I member's fixture set. To choose a different directory for one extraction, run `pnpm extract-compiler-tests <directory>`. Names that differ only in letter case count as duplicates across both sets.
2. `pnpm compileTestsOnMF` compiles the members in the manifest. For a source directory without a manifest, it uses the top-level `.pli` files as ordinary compiler fixtures. It synchronizes source and JCL members, submits up to six jobs at a time, and prints their JES IDs. Members from `fourslash` must compile with RC 0 or 4. Members from `fourslash-invalid` must complete with RC 8 or higher. After all jobs meet their expected outcomes, the command retrieves each compiler step's `SYSPRINT` into `TEST_COMPILER_OUTPUT` as `<source filename>.listing`.
3. `pnpm test:fourslash --mode compiler-listings` verifies the newly downloaded listings. Compilation and verification both use `TEST_COMPILER_OUTPUT` from the same values file when run through `verifyWithListings`. The harness looks up each fixture by its declared PL/I filename, ignoring case. For `dclscflt.pli` it tries `dclscflt.pli.listing`, `dclscflt.pli.list`, `DCLSCFLT.LISTING`, and `DCLSCFLT.LIST` in that order. Files directly in the listings directory take precedence over nested copies. If multiple files match at the same priority, the harness reports their paths.

The verification stage writes [the HTML comparison report](../fourslash-report/fourslashTestComparision-report.html) on both passing and failing test runs. Each row pairs a fixture's Vitest result with its PL/I member and the highest component return code in its listing. Filter by fixture set to inspect the invalid programs. A rejection counts as a passing comparison only when the fixture assertions also pass. Expand a row to see compiler and preprocessor codes, diagnostics, harness notes, and links to the fixture and listing. The report directory is ignored by Git.

To recheck existing listings and refresh the report, run the third command on its own. To check a different directory for one run, set `TEST_COMPILER_OUTPUT` explicitly.

```sh
npx cross-env TEST_COMPILER_OUTPUT=../output/listings pnpm test:fourslash
npx cross-env TEST_COMPILER_OUTPUT=<directory>/listings pnpm test:fourslash
```

Note that not all testing functions are actually implemented for the compiler tests, as the compiler does not provide all of the necessary data. Calling such a non-implemented testing function will result in a `console.warn` output.

### Mainframe compilation settings

The script loads your named z/OSMF profile and its credentials from the same Zowe team configuration used by Zowe Explorer. The user must have permission to update the target members, submit jobs, and read their output. [Zowe Files SDK samples](https://docs.zowe.org/stable/typedoc/modules/_zowe_zos_files_for_zowe_sdk) · [Zowe Jobs SDK samples](https://docs.zowe.org/stable/typedoc/modules/_zowe_zos_jobs_for_zowe_sdk)

- `GENERATED_SRC` and `TEST_COMPILER_OUTPUT` in your local configuration select the source and listing directories. Relative paths resolve from the working directory.
- To compile into a new dataset, set `DATASET_NAME` to its name and keep `MODEL_DATASET` pointing to the existing reference library. The script allocates a missing target with the model's attributes, then populates it with the source members and their job cards. The reference library uses 80-byte fixed records. [Zowe allocate-like API](https://docs.zowe.org/stable/typedoc/classes/_zowe_zos_files_for_zowe_sdk.create)
- The [job card](../scripts/jobcard/compile.jcl) comes from `ALOCJCL`. The [member map](../scripts/jobcard/members.json) assigns each source its JES job name and its PL/I, CICS, macro, SQL, or macro-plus-SQL compiler settings. Add new fixtures under the appropriate mode. The `MEMBER_NAME` and `JOBNAME` pair in the values file can override a mapping or supply one additional member using `PREPROCESSOR`.
- To rerun one member, use `pnpm compile-tests --member EXECALOC`. To select different settings or inputs, use `pnpm compile-tests --values path/to/values.json` or `pnpm compile-tests path/to/generated_src`. For standalone compilation, an exported `TEST_COMPILER_OUTPUT` overrides the listing directory unless you pass `--use-configured-output`.
