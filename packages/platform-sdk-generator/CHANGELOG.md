# @osdk/platform-sdk-generator

## 0.94.0

### Patch Changes

- Updated dependencies
  - @osdk/docs-spec-platform@0.72.0

## 0.93.0

### Patch Changes

- Updated dependencies
  - @osdk/docs-spec-platform@0.71.0

## 0.92.0

### Minor Changes

- 23b95c5: Add a packaged check command that generates and type-checks platform SDKs and documentation from a caller-provided specification file

## 0.91.0

### Patch Changes

- Updated dependencies
  - @osdk/docs-spec-platform@0.10.0

## 0.90.0

### Minor Changes

- 49fb617: Allow the generator to include the Foundry Observability namespace.

### Patch Changes

- Updated dependencies
  - @osdk/docs-spec-platform@0.9.0

## 0.89.0

### Minor Changes

- c4f8d16: Rename Marketplace to DevOps
- 3e8454d: Allow additional fields in generated documentation IR while retaining checks for required fields and known field types.

### Patch Changes

- Updated dependencies [3e8454d]
- Updated dependencies
  - @osdk/docs-spec-platform@0.8.0

## 0.88.0

### Patch Changes

- Updated dependencies [fdc4f3d]
- Updated dependencies
  - @osdk/docs-spec-platform@0.7.0

## 0.87.0

### Minor Changes

- bdcc4e4: Generate `@deprecated` tags for operations with a `DEPRECATED` release stage

### Patch Changes

- Updated dependencies [bdcc4e4]
- Updated dependencies
- Updated dependencies [75fe1c0]
  - @osdk/docs-spec-platform@0.6.0

## 0.86.0

### Patch Changes

- Updated dependencies
  - @osdk/docs-spec-platform@0.5.0

## 0.85.0

### Patch Changes

- Updated dependencies
  - @osdk/docs-spec-platform@0.4.0

## 0.84.0

### Minor Changes

- 5d8a307: Align `pluralName` optionality with the IR
- 9ab42ad: Publish the generator as an installable CLI so other repos can run SDK generation locally. Makes the package public and adds a `platform-sdk-generator` bin. Adds a separate `generate-external --namespace <Name>` command that emits the requested namespace plus its transitive dependency closure as self-contained, inline-compilable source — real `@osdk/shared.*` versions, no workspace protocols, sls, or build scaffolding — for consumption outside this monorepo. It takes the api-gateway IR as input (`--inputFile`/`--irDir`); fetching the IR stays a repo-local dev script (`scripts/getOpenApiIr.sh`) that consumers vendor their own copy of. Optional `--manifestFile` + `--slsPackageJson` flags on `generate-external` write the api-gateway product dependency from `manifest.yml` into a consumer's `package.json` `sls` block, so downstream repos require the api-gateway version the code was generated from. The existing `generate` command is unchanged.

### Patch Changes

- Updated dependencies [5d8a307]
- Updated dependencies
  - @osdk/docs-spec-platform@0.3.0

## 0.83.0

### Minor Changes

- d6111b8: Add Marketplace and Tiles namespaces

### Patch Changes

- Updated dependencies [d6111b8]
- Updated dependencies
  - @osdk/docs-spec-platform@0.2.0

## 0.82.0

### Minor Changes

- 9932017: Handle comment terminators in generated documentation.

### Patch Changes

- Updated dependencies [daffbde]
- Updated dependencies
  - @osdk/docs-spec-platform@0.69.0

## 0.81.0

### Patch Changes

- Updated dependencies [a9fcae6]
  - @osdk/docs-spec-platform@0.68.0

## 0.80.0

### Patch Changes

- Updated dependencies [550de86]
  - @osdk/docs-spec-platform@0.67.0

## 0.79.0

### Patch Changes

- Updated dependencies [79de5f9]
  - @osdk/docs-spec-platform@0.66.0

## 0.78.0

### Minor Changes

- ebad925: Generate versioned Platform SDK subpaths, including Foundry v3 APIs, using API Gateway 1.1795.1. Fix direct resource exports and preserve URL placeholder order in generated method parameters.

### Patch Changes

- Updated dependencies [51b4a34]
- Updated dependencies [ebad925]
  - @osdk/docs-spec-platform@0.65.0

## 0.77.0

### Patch Changes

- Updated dependencies [d1fbe48]
  - @osdk/docs-spec-platform@0.64.0

## 0.76.0

### Patch Changes

- Updated dependencies [a049305]
- Updated dependencies [0630756]
  - @osdk/docs-spec-platform@0.63.0

## 0.75.0

### Patch Changes

- Updated dependencies [57ef640]
  - @osdk/docs-spec-platform@0.62.0

## 0.74.0

### Minor Changes

- 36f7fa2: add sse support

### Patch Changes

- Updated dependencies [36f7fa2]
  - @osdk/docs-spec-platform@0.61.0

## 0.73.0

### Patch Changes

- Updated dependencies [3f31e9f]
  - @osdk/docs-spec-platform@0.60.0

## 0.72.0

### Minor Changes

- 83f24f9: Add check for bumping api gateway version without using our automatic generation flow.

### Patch Changes

- Updated dependencies [0e60c3e]
  - @osdk/docs-spec-platform@0.59.0

## 0.71.0

### Patch Changes

- Updated dependencies [0dc6240]
- Updated dependencies [934f9e1]
  - @osdk/docs-spec-platform@0.58.0

## 0.70.0

### Patch Changes

- Updated dependencies [e0a20ae]
  - @osdk/docs-spec-platform@0.57.0

## 0.69.0

### Patch Changes

- Updated dependencies [be7f6cd]
  - @osdk/docs-spec-platform@0.56.0

## 0.68.0

### Patch Changes

- Updated dependencies [bbdf2b4]
  - @osdk/docs-spec-platform@0.55.0

## 0.67.0

### Patch Changes

- Updated dependencies [7357b5f]
  - @osdk/docs-spec-platform@0.54.0

## 0.66.0

### Patch Changes

- Updated dependencies [241d1bb]
  - @osdk/docs-spec-platform@0.53.0

## 0.65.0

### Patch Changes

- Updated dependencies [0ee40aa]
- Updated dependencies [b53de25]
  - @osdk/docs-spec-platform@0.52.0

## 0.64.0

### Patch Changes

- Updated dependencies [aea64a8]
  - @osdk/docs-spec-platform@0.51.0

## 0.63.0

### Minor Changes

- b54947e: Handle SSE response type and ignore generated packages for cspell

### Patch Changes

- Updated dependencies [b54947e]
- Updated dependencies [70a9bb0]
  - @osdk/docs-spec-platform@0.50.0

## 0.62.0

### Patch Changes

- Updated dependencies [2acaf9e]
  - @osdk/docs-spec-platform@0.49.0

## 0.61.0

### Minor Changes

- 6abd66b: Regenerate SDKs

### Patch Changes

- Updated dependencies [7432721]
- Updated dependencies [6abd66b]
  - @osdk/docs-spec-platform@0.48.0
  - @osdk/docs-spec-core@0.7.0

## 0.60.0

### Minor Changes

- 284eb86: Skip operations with unsupported response types in TS SDK generator

## 0.59.0

### Minor Changes

- d5fa4f1: regenerate platform sdk

### Patch Changes

- Updated dependencies [d5fa4f1]
  - @osdk/docs-spec-platform@0.47.0

## 0.58.0

### Patch Changes

- Updated dependencies [6e1c00d]
- Updated dependencies [f8644e3]
  - @osdk/docs-spec-platform@0.46.0

## 0.57.0

### Minor Changes

- fa3e9fd: regenerate platform sdk
- 268154f: regenerate platform sdk

### Patch Changes

- Updated dependencies [fa3e9fd]
- Updated dependencies [268154f]
  - @osdk/docs-spec-platform@0.45.0

## 0.56.0

### Minor Changes

- ac64eb8: Regenerate platform SDKs.

### Patch Changes

- Updated dependencies [ac64eb8]
  - @osdk/docs-spec-platform@0.44.0

## 0.55.0

### Patch Changes

- Updated dependencies [ce95560]
  - @osdk/docs-spec-platform@0.43.0

## 0.54.0

### Patch Changes

- Updated dependencies [fa24a66]
  - @osdk/docs-spec-platform@0.42.0

## 0.53.0

### Minor Changes

- d1a0cd3: Regenerating platform sdks.

### Patch Changes

- Updated dependencies [d1a0cd3]
  - @osdk/docs-spec-platform@0.41.0

## 0.52.0

### Patch Changes

- Updated dependencies [085010e]
  - @osdk/docs-spec-platform@0.40.0

## 0.51.0

### Patch Changes

- Updated dependencies [61dbb74]
  - @osdk/docs-spec-platform@0.39.0

## 0.50.0

### Patch Changes

- Updated dependencies [cefa77b]
  - @osdk/docs-spec-platform@0.38.0

## 0.49.0

### Patch Changes

- Updated dependencies [e7d3aec]
  - @osdk/docs-spec-platform@0.37.0

## 0.48.0

### Patch Changes

- Updated dependencies [ed3ac19]
  - @osdk/docs-spec-platform@0.36.0

## 0.47.0

### Patch Changes

- Updated dependencies [21e4edc]
  - @osdk/docs-spec-platform@0.35.0

## 0.46.0

### Minor Changes

- 0a561e6: Fix cyclic dependency

### Patch Changes

- Updated dependencies [0a561e6]
  - @osdk/docs-spec-platform@0.34.0

## 0.45.0

### Patch Changes

- Updated dependencies [aabad9b]
  - @osdk/docs-spec-platform@0.33.0

## 0.44.0

### Minor Changes

- 1e53a63: Regenerate Platform SDKs

### Patch Changes

- Updated dependencies [1e53a63]
  - @osdk/docs-spec-core@0.6.0
  - @osdk/docs-spec-platform@0.32.0

## 0.43.0

### Patch Changes

- Updated dependencies [cb3d72c]
  - @osdk/docs-spec-platform@0.31.0

## 0.42.0

### Patch Changes

- Updated dependencies [843a406]
  - @osdk/docs-spec-platform@0.30.0

## 0.41.0

### Patch Changes

- Updated dependencies [a6bf99a]
  - @osdk/docs-spec-platform@0.29.0

## 0.40.0

### Minor Changes

- 8ee27bc: fix error generator

### Patch Changes

- Updated dependencies [fb159c9]
  - @osdk/docs-spec-platform@0.28.0

## 0.39.0

### Patch Changes

- Updated dependencies [4ea7d3a]
  - @osdk/docs-spec-platform@0.27.0

## 0.38.0

### Patch Changes

- Updated dependencies [840b37a]
  - @osdk/docs-spec-platform@0.26.0

## 0.37.0

### Minor Changes

- 549beb2: Bump SDKs and add Notepad namespace

### Patch Changes

- Updated dependencies [549beb2]
  - @osdk/docs-spec-platform@0.25.0

## 0.36.0

### Patch Changes

- Updated dependencies [f76d849]
  - @osdk/docs-spec-platform@0.24.0

## 0.35.0

### Minor Changes

- daa53c5: Update Foundry API SDKs

### Patch Changes

- Updated dependencies [daa53c5]
  - @osdk/docs-spec-platform@0.23.0

## 0.34.0

### Patch Changes

- Updated dependencies [7c587d4]
- Updated dependencies [dfa9cd5]
  - @osdk/docs-spec-platform@0.22.0

## 0.33.0

### Patch Changes

- Updated dependencies [1f4aa71]
  - @osdk/docs-spec-platform@0.21.0

## 0.32.0

### Patch Changes

- Updated dependencies [3b147c5]
  - @osdk/docs-spec-platform@0.20.0

## 0.31.0

### Minor Changes

- 0a711d1: Introduce error descriptions

## 0.30.0

### Minor Changes

- 85be85a: Regenerated SDKs

### Patch Changes

- Updated dependencies [85be85a]
  - @osdk/docs-spec-platform@0.19.0

## 0.29.0

### Patch Changes

- Updated dependencies [763137d]
  - @osdk/docs-spec-platform@0.18.0

## 0.28.0

### Patch Changes

- Updated dependencies [365da44]
  - @osdk/docs-spec-platform@0.17.0

## 0.27.0

### Minor Changes

- 8d43b96: Regenerate SDKs

### Patch Changes

- Updated dependencies [8d43b96]
- Updated dependencies [5724c96]
  - @osdk/docs-spec-platform@0.16.0

## 0.26.0

### Minor Changes

- 6472e27: The generation scripts will now generate both Gotham and Foundry packages automatically.

## 0.25.0

### Minor Changes

- 8e258f6: Ignore new Gotham API namespaces from Foundry sdk generation

### Patch Changes

- Updated dependencies [07f10f2]
  - @osdk/docs-spec-platform@0.15.0

## 0.24.0

### Patch Changes

- Updated dependencies [88ba5b2]
  - @osdk/docs-spec-platform@0.14.0

## 0.23.0

### Patch Changes

- Updated dependencies [8260ef7]
  - @osdk/docs-spec-platform@0.13.0

## 0.22.0

### Patch Changes

- Updated dependencies [bf77097]
  - @osdk/docs-spec-platform@0.12.0

## 0.21.0

### Patch Changes

- Updated dependencies [da76626]
  - @osdk/docs-spec-platform@0.11.0

## 0.20.0

### Patch Changes

- Updated dependencies [f2c6b67]
  - @osdk/docs-spec-platform@0.10.0

## 0.19.0

### Patch Changes

- Updated dependencies [90311af]
  - @osdk/docs-spec-platform@0.9.0

## 0.18.0

### Patch Changes

- Updated dependencies [5045ed3]
- Updated dependencies [b0d931f]
  - @osdk/platform-docs-spec@0.8.0

## 0.17.0

### Minor Changes

- d89bef7: Use the pluralName field on the IR instead of relying on pluralize to name resources
- 539c731: Regenerate Platform SDKs

### Patch Changes

- Updated dependencies [539c731]
  - @osdk/docs-spec-platform@0.7.0

## 0.16.0

### Minor Changes

- 98ec492: Update Platform SDKs
- d41a131: Update docs spec

### Patch Changes

- Updated dependencies [98ec492]
- Updated dependencies [d41a131]
  - @osdk/docs-spec-platform@0.6.0
  - @osdk/docs-spec-core@0.5.0

## 0.15.0

### Patch Changes

- Updated dependencies [37b4958]
  - @osdk/docs-spec-core@0.4.0
  - @osdk/docs-spec-platform@0.5.0

## 0.14.0

### Minor Changes

- f355209: Update helpers for platform docs and drop variables in platform docs spec

### Patch Changes

- Updated dependencies [0965559]
- Updated dependencies [f355209]
- Updated dependencies [38b4379]
  - @osdk/docs-spec-platform@0.4.0
  - @osdk/docs-spec-core@0.3.0

## 0.13.0

### Patch Changes

- Updated dependencies [db7ee48]
  - @osdk/docs-spec-platform@0.3.0

## 0.12.0

### Patch Changes

- Updated dependencies [1a50672]
- Updated dependencies [45b549f]
  - @osdk/docs-spec-core@0.2.0
  - @osdk/docs-spec-platform@0.2.0

## 0.11.0

### Minor Changes

- d7161f2: Platform docs spec

### Patch Changes

- Updated dependencies [85f2000]
- Updated dependencies [d7161f2]
- Updated dependencies [cde3ab6]
  - @osdk/docs-spec-core@0.1.0
  - @osdk/docs-spec-platform@0.1.0

## 0.10.0

### Minor Changes

- 0d34388: Migrates components and errors from Core to Ontologies namespaces, and deprecates old components.
- b61dd32: Release a new version of the SDKs

## 0.9.0

### Minor Changes

- 19b5edf: Updating platform sdks with semantic search capabilities and other improvements.

## 0.8.0

### Minor Changes

- b025652: Update APIs and make backend dependency non-optional.

## 0.7.0

### Minor Changes

- bd6d407: Adds a "default" export entry
- 7e79126: Updates the response type of methods that returned Blob to return Response

## 0.7.0-beta.0

### Minor Changes

- 7e79126: Updates the response type of methods that returned Blob to return Response

## 0.6.0

### Minor Changes

- 02fc65d: Fix codegen for new APIs.
- bd00a28: Fix deps issue.
- ca65018: Updating deps for platform sdk.

## 0.6.0-beta.0

### Minor Changes

- 02fc65d: Fix codegen for new APIs.

## 0.5.0

### Minor Changes

- 5d6d5ab: Use the "verb" where possible
- 0441dab: Generates @alpha/@beta/@public jsdoc tags
- 1770490: URLs in jsdoc now link to palantir.com
- 5d6d5ab: Internal improvement to type references
- 5d6d5ab: We now generate error types
- 5d6d5ab: Internally refactored to support new API versions
- 5d6d5ab: Autofill Content-Length and Content-Type headers in API's that accept Blobs
- 885c8e4: Fixing bug for codegen on windows machines, where we would use backslashes instead of forward slashes for import paths, which should be OS agnostic.
- 5d6d5ab: SLS dependencies are optional
- d4d6605: Audited and cleaned up deps

## 0.5.0-beta.5

### Minor Changes

- 5d6d5ab: Internal improvement to type references
- d4d6605: Audited and cleaned up deps

## 0.5.0-beta.4

### Minor Changes

- 885c8e4: Fixing bug for codegen on windows machines, where we would use backslashes instead of forward slashes for import paths, which should be OS agnostic.

## 0.5.0-beta.3

### Minor Changes

- 5d6d5ab: Internally refactored to support new API versions

## 0.5.0-beta.2

### Minor Changes

- 5d6d5ab: We now generate error types

## 0.5.0-beta.1

### Minor Changes

- 5d6d5ab: Autofill Content-Length and Content-Type headers in API's that accept Blobs
- 5d6d5ab: SLS dependencies are optional

## 0.5.0-beta.0

### Minor Changes

- 0441dab: Generates @alpha/@beta/@public jsdoc tags
- 1770490: URLs in jsdoc now link to palantir.com

## 0.4.0

### Minor Changes

- af1d316: Added support to omni api code gen for binary type bodies in requests.
- 388dba9: Change all internal dependencies to be tilde not caret
- bc89b62: Spelling fixes and spell check in CI
- 9405a3e: Handle new Core namespace
- a8dc51a: Modified codegen so that return types now include Blobs.

## 0.4.0-beta.2

### Minor Changes

- bc89b62: Spelling fixes and spell check in CI

## 0.4.0-beta.1

### Minor Changes

- 388dba9: Change all internal dependencies to be tilde not caret
- a8dc51a: Modified codegen so that return types now include Blobs.

## 0.4.0-beta.0

### Minor Changes

- af1d316: Added support to omni api code gen for binary type bodies in requests.

## 0.3.0

### Minor Changes

- e0eb7f8: Prepare foundry platform sdk for shipping

## 0.2.0

### Minor Changes

- 63ff4b2: Only producing ESM now

## 0.1.0

### Minor Changes

- 9906a41: Foundry Platform support
