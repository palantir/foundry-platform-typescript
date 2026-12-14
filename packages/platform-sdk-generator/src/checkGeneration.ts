/*
 * Copyright 2026 Palantir Technologies, Inc. All rights reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import type { ApiSpec } from "@osdk/docs-spec-platform";
import { findUp } from "find-up";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { generatePlatformSdks } from "./generatePlatformSdks.js";

export async function bundledDeprecatedFiles(): Promise<string[]> {
  const manifest = await findUp("package.json", {
    cwd: path.dirname(fileURLToPath(import.meta.url)),
  });
  if (manifest == null) throw new Error("Cannot locate generator package");
  return ["internal.foundry.core", "foundry.core"].map(name =>
    path.join(path.dirname(manifest), "resources", "deprecated", `${name}.json`)
  );
}

export interface GenerationCheckOptions {
  inputFile: string;
  outputDir: string;
  deprecatedFile?: string[];
}

export async function checkGeneration(
  options: GenerationCheckOptions,
): Promise<void> {
  const output = path.resolve(options.outputDir);
  const ir: ApiSpec = JSON.parse(await fs.readFile(options.inputFile, "utf8"));
  const deprecated = await Promise.all(
    (options.deprecatedFile ?? await bundledDeprecatedFiles()).map(async file =>
      JSON.parse(await fs.readFile(file, "utf8")) as ApiSpec
    ),
  );
  await fs.mkdir(output, { recursive: true });
  if ((await fs.readdir(output)).length !== 0) {
    throw new Error(`Output directory must be empty: ${output}`);
  }
  const packages = await generatePlatformSdks(ir, output, deprecated);
  const docsDirectory = path.join(output, "docs-spec-platform");
  const docsModule = fileURLToPath(
    import.meta.resolve("@osdk/docs-spec-platform"),
  );
  await fs.cp(
    path.join(path.dirname(docsModule), "ir"),
    path.join(docsDirectory, "src", "ir"),
    {
      recursive: true,
    },
  );
  await fs.writeFile(
    path.join(docsDirectory, "package.json"),
    JSON.stringify({ type: "module" }),
  );
  await typecheckGeneratedPackages(packages);
}

export async function typecheckGeneratedPackages(
  packages: string[],
): Promise<void> {
  const paths: Record<string, string[]> = {};
  const rootNames: string[] = [];
  for (const directory of packages) {
    const name = `@osdk/${path.basename(directory)}`;
    const source = path.join(directory, "src");
    paths[name] = [path.join(source, "index.ts")];
    paths[`${name}/*`] = [path.join(source, "public", "*.ts")];
    for (const version of ["v1", "v2", "v3"]) {
      paths[`${name}/${version}/*`] = [
        path.join(source, version, "public", "*.ts"),
      ];
    }
    rootNames.push(
      ...ts.sys.readDirectory(source, [".ts"], undefined, ["**/*.ts"]),
    );
  }
  for (
    const name of [
      "@osdk/docs-spec-core",
      "@osdk/shared.client",
      "@osdk/shared.client2",
      "@osdk/shared.net.platformapi",
    ]
  ) {
    const resolved = ts.resolveModuleName(
      name,
      fileURLToPath(import.meta.url),
      {
        moduleResolution: ts.ModuleResolutionKind.NodeNext,
        module: ts.ModuleKind.NodeNext,
      },
      ts.sys,
      undefined,
      undefined,
      ts.ModuleKind.ESNext,
    ).resolvedModule;
    if (resolved == null) {
      throw new Error(`Cannot resolve checker dependency: ${name}`);
    }
    paths[name] = [resolved.resolvedFileName];
  }
  const program = ts.createProgram(rootNames, {
    noEmit: true,
    strict: true,
    skipLibCheck: true,
    isolatedModules: true,
    esModuleInterop: true,
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.NodeNext,
    moduleResolution: ts.ModuleResolutionKind.NodeNext,
    types: [],
    paths,
  });
  const diagnostics = ts.getPreEmitDiagnostics(program);
  if (diagnostics.length > 0) {
    throw new Error(ts.formatDiagnosticsWithColorAndContext(diagnostics, {
      getCanonicalFileName: file => file,
      getCurrentDirectory: () => process.cwd(),
      getNewLine: () => "\n",
    }));
  }
}
