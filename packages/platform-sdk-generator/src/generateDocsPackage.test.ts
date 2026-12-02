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
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import ts from "typescript";
import { afterEach, describe, expect, it } from "vitest";
import { generateDocsPackage } from "./generateDocsPackage.js";

const temporaryDirectories: string[] = [];

afterEach(async () => {
  await Promise.all(
    temporaryDirectories.splice(0).map(directory =>
      fs.rm(directory, { recursive: true, force: true })
    ),
  );
});

function createIr() {
  return {
    irVersion: "v2.1",
    namespaces: [{
      name: "Core",
      version: "v2",
      components: [{
        locator: { namespaceName: "Core", localName: "Item" },
        type: {
          type: "object",
          object: {
            properties: {
              names: {
                type: {
                  type: "list",
                  list: {
                    subType: {
                      type: "builtin",
                      builtin: { type: "string", string: {} },
                    },
                  },
                },
                safety: "SAFE",
                documentation: {},
              },
            },
          },
        },
        safety: "SAFE",
        documentation: {},
        identifiesResourceTypes: [],
      }],
      resources: [{
        component: { namespaceName: "Core", localName: "Item" },
        documentation: {},
        operations: [{
          name: "getItem",
          verb: "get",
          auth: { includeAuthHeader: true, scopes: [], expandedScopes: [] },
          auditCategories: [],
          releaseStage: "STABLE",
          throwableErrors: [],
          http: {
            path: "/v2/items/{itemId}",
            httpMethod: "GET",
            parameters: [{
              name: "itemId",
              inputType: "PATH",
              type: {
                type: {
                  type: "builtin",
                  builtin: { type: "string", string: {} },
                },
                safety: "SAFE",
              },
            }],
            response: {
              code: "204",
              body: { type: "noContent", noContent: {} },
            },
          },
        }],
      }],
      errors: [{
        locator: { namespaceName: "Core", localName: "ItemNotFound" },
        errorType: "NOT_FOUND",
        documentation: {},
        parameters: {},
      }],
    }],
  } satisfies ApiSpec;
}

async function generateAndTypecheck(ir: ApiSpec) {
  const outputDirectory = await fs.mkdtemp(
    path.join(os.tmpdir(), "platform-docs-generator-"),
  );
  temporaryDirectories.push(outputDirectory);
  const packageDirectory = await generateDocsPackage(ir, outputDirectory);
  await fs.cp(
    new URL("../../docs-spec-platform/src/ir", import.meta.url),
    path.join(packageDirectory, "src", "ir"),
    { recursive: true },
  );

  const program = ts.createProgram(
    [path.join(packageDirectory, "src", "generated", "ir.ts")],
    {
      strict: true,
      noEmit: true,
      skipLibCheck: true,
      types: [],
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.NodeNext,
    },
  );
  return ts.getPreEmitDiagnostics(program).map(diagnostic =>
    ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n")
  );
}

describe(generateDocsPackage, () => {
  it("accepts an IR without optional fields", async () => {
    expect(await generateAndTypecheck(createIr())).toEqual([]);
  });

  it("accepts additional fields throughout the IR", async () => {
    const ir = createIr();
    const namespace = ir.namespaces[0];
    const component = namespace.components[0];
    const property = component.type.object.properties.names;
    const resource = namespace.resources[0];
    const operation = resource.operations[0];
    const parameter = operation.http.parameters[0];
    for (
      const value of [
        ir,
        namespace,
        component,
        component.locator,
        component.documentation,
        component.type,
        component.type.object,
        property,
        property.type,
        property.type.list,
        property.type.list.subType,
        property.type.list.subType.builtin,
        property.type.list.subType.builtin.string,
        resource,
        resource.documentation,
        operation,
        operation.auth,
        operation.http,
        parameter,
        parameter.type,
        operation.http.response,
        operation.http.response.body,
        operation.http.response.body.noContent,
        namespace.errors[0],
      ]
    ) {
      Object.assign(value, { futureMetadata: { enabled: true } });
    }

    expect(await generateAndTypecheck(ir)).toEqual([]);
  });

  it.each(
    [
      ["namespace", "components", (ir) => ir.namespaces[0]],
      [
        "component",
        "identifiesResourceTypes",
        (ir) => ir.namespaces[0].components[0],
      ],
      ["component", "safety", (ir) => ir.namespaces[0].components[0]],
      [
        "property",
        "type",
        (ir) => ir.namespaces[0].components[0].type.object.properties.names,
      ],
      [
        "list",
        "subType",
        (ir) =>
          ir.namespaces[0].components[0].type.object.properties.names.type.list,
      ],
      [
        "operation",
        "auth",
        (ir) => ir.namespaces[0].resources[0].operations[0],
      ],
      [
        "parameter",
        "type",
        (ir) => ir.namespaces[0].resources[0].operations[0].http.parameters[0],
      ],
      [
        "response",
        "body",
        (ir) => ir.namespaces[0].resources[0].operations[0].http.response,
      ],
      ["error", "parameters", (ir) => ir.namespaces[0].errors[0]],
    ] satisfies [string, string, (ir: ReturnType<typeof createIr>) => object][],
  )(
    "rejects a missing required %s field: %s",
    async (_, field, target) => {
      const ir = createIr();
      Reflect.deleteProperty(target(ir), field);

      expect(await generateAndTypecheck(ir)).toEqual([
        expect.stringContaining(`Property '${field}' is missing`),
      ]);
    },
  );

  it("rejects incorrect types for known fields", async () => {
    const ir = createIr();
    Object.assign(ir.namespaces[0].components[0], { safety: 42 });

    expect(await generateAndTypecheck(ir)).toEqual([
      expect.stringContaining("Type 'number' is not assignable"),
    ]);
  });

  it("rejects a primitive value for a no-content response payload", async () => {
    const ir = createIr();
    Object.assign(
      ir.namespaces[0].resources[0].operations[0].http.response.body,
      {
        noContent: 42,
      },
    );

    expect(await generateAndTypecheck(ir)).toEqual([
      expect.stringContaining("Type 'number' is not assignable"),
    ]);
  });

  it("rejects unknown union variants", async () => {
    const ir = createIr();
    Object.assign(ir.namespaces[0].components[0].type, { type: "future" });

    expect(await generateAndTypecheck(ir)).toEqual([
      expect.stringContaining("Type '\"future\"' is not assignable"),
    ]);
  });
});
