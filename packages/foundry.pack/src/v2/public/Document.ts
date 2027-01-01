/*
 * Copyright 2024 Palantir Technologies, Inc. All rights reserved.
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

import type * as _Core from "@osdk/foundry.core/v2";
import type {
  SharedClient as $OldClient,
  SharedClientContext as $OldClientContext,
} from "@osdk/shared.client";
import type {
  SharedClient as $Client,
  SharedClientContext as $ClientContext,
} from "@osdk/shared.client2";
import type { FoundryPlatformMethod as $FoundryPlatformMethod } from "@osdk/shared.net.platformapi";
import { foundryPlatformFetch as $foundryPlatformFetch } from "@osdk/shared.net.platformapi";
import type * as _Pack from "../_components.js";

//

const _create: $FoundryPlatformMethod<
  (
    $body: _Pack.CreateDocumentRequest,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ) => Promise<_Pack.Document>
> = [1, "/v2/pack/documents", 3];

/**
 * Deprecated: use `createV2` instead, which takes the document parent (namespace or folder)
 * directly on the request.
 *
 * @alpha
 *
 * Required Scopes: [api:pack-write]
 * URL: /v2/pack/documents
 */
export function create(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [
    $body: _Pack.CreateDocumentRequest,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ]
): Promise<_Pack.Document> {
  return $foundryPlatformFetch($ctx, _create, ...args);
}

const _deleteDocument: $FoundryPlatformMethod<
  (
    documentId: _Pack.DocumentRid,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ) => Promise<void>
> = [3, "/v2/pack/documents/{0}", 2];

/**
 * Delete the Document with the specified id.
 *
 * @alpha
 *
 * Required Scopes: [api:pack-write]
 * URL: /v2/pack/documents/{documentId}
 */
export function deleteDocument(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [
    documentId: _Pack.DocumentRid,

    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ]
): Promise<void> {
  return $foundryPlatformFetch($ctx, _deleteDocument, ...args);
}

const _get: $FoundryPlatformMethod<
  (
    documentId: _Pack.DocumentRid,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ) => Promise<_Pack.Document>
> = [0, "/v2/pack/documents/{0}", 2];

/**
 * Get the Document with the specified id.
 *
 * @alpha
 *
 * Required Scopes: [api:pack-read]
 * URL: /v2/pack/documents/{documentId}
 */
export function get(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [
    documentId: _Pack.DocumentRid,

    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ]
): Promise<_Pack.Document> {
  return $foundryPlatformFetch($ctx, _get, ...args);
}

const _getBatch: $FoundryPlatformMethod<
  (
    $body: Array<_Pack.GetDocumentsBatchRequestElement>,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ) => Promise<_Pack.GetDocumentsBatchResponse>
> = [1, "/v2/pack/documents/getBatch", 3];

/**
 * Gets multiple Documents in a single request. Provide an array of objects, each containing a `documentId`.
 * Returns a response with a `data` map keyed by Document RID. Documents that do not exist or that the
 * requesting user does not have permission to view are omitted from `data`.
 *
 * The maximum batch size for this endpoint is 100.
 *
 * @alpha
 *
 * Required Scopes: [api:pack-read]
 * URL: /v2/pack/documents/getBatch
 */
export function getBatch(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [
    $body: Array<_Pack.GetDocumentsBatchRequestElement>,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ]
): Promise<_Pack.GetDocumentsBatchResponse> {
  return $foundryPlatformFetch($ctx, _getBatch, ...args);
}

const _search: $FoundryPlatformMethod<
  (
    $body: _Pack.SearchDocumentsRequest,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ) => Promise<_Pack.DocumentSearchResponse>
> = [1, "/v2/pack/documents/search", 3];

/**
 * Loads all PACK Documents visible to the user of the provided Document Type Name. If a search request
 * is provided, filters and sorts the results based on the user's query, sort, and pagination options.
 * When an ontology RID is provided on the request, results are scoped to that ontology; otherwise the
 * document type name is searched across all ontologies.
 *
 * @alpha
 *
 * Required Scopes: [api:pack-read]
 * URL: /v2/pack/documents/search
 */
export function search(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [
    $body: _Pack.SearchDocumentsRequest,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ]
): Promise<_Pack.DocumentSearchResponse> {
  return $foundryPlatformFetch($ctx, _search, ...args);
}

const _update: $FoundryPlatformMethod<
  (
    documentId: _Pack.DocumentRid,
    $body: _Pack.UpdateDocumentRequest,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ) => Promise<_Pack.Document>
> = [1, "/v2/pack/documents/{0}/update", 3];

/**
 * Updates the metadata (name, description, and/or security) of a PACK Document.
 *
 * @alpha
 *
 * Required Scopes: [api:pack-write]
 * URL: /v2/pack/documents/{documentId}/update
 */
export function update(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [
    documentId: _Pack.DocumentRid,
    $body: _Pack.UpdateDocumentRequest,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ]
): Promise<_Pack.Document> {
  return $foundryPlatformFetch($ctx, _update, ...args);
}

const _resolveApplication: $FoundryPlatformMethod<
  (
    documentId: _Pack.DocumentRid,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ) => Promise<_Pack.ResolveDocumentApplicationResponse>
> = [0, "/v2/pack/documents/{0}/resolveApplication", 2];

/**
 * Resolves a PACK Document to the application that owns its Document Type. Returns the owning
 * application id from the document type metadata, or empty if none is configured.
 *
 * @alpha
 *
 * Required Scopes: [api:pack-read]
 * URL: /v2/pack/documents/{documentId}/resolveApplication
 */
export function resolveApplication(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [
    documentId: _Pack.DocumentRid,

    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ]
): Promise<_Pack.ResolveDocumentApplicationResponse> {
  return $foundryPlatformFetch($ctx, _resolveApplication, ...args);
}

const _recordView: $FoundryPlatformMethod<
  (
    documentId: _Pack.DocumentRid,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ) => Promise<_Pack.RecordDocumentViewResponse>
> = [1, "/v2/pack/documents/{0}/recordView", 2];

/**
 * Records that the requesting user has just viewed the document, updating their per-user last-view time, and
 * returns the newly recorded time and the user's previous last-view time. Requires view permissions on the document.
 * Only artifact-backed documents track per-user views; recording a view on a Compass-backed document throws
 * RecordViewNotSupportedForFileSystem.
 *
 * @alpha
 *
 * Required Scopes: [api:pack-read]
 * URL: /v2/pack/documents/{documentId}/recordView
 */
export function recordView(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [
    documentId: _Pack.DocumentRid,

    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ]
): Promise<_Pack.RecordDocumentViewResponse> {
  return $foundryPlatformFetch($ctx, _recordView, ...args);
}

const _contents: $FoundryPlatformMethod<
  (
    documentId: _Pack.DocumentRid,
    $body: _Pack.GetDocumentContentsRequest,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ) => Promise<_Pack.DocumentContentsPage>
> = [1, "/v2/pack/documents/{0}/contents", 3];

/**
 * Deprecated: use `getDocumentContent` instead, which streams a Document's current content as a binary Yjs
 * update. Returns a page of a PACK Document's edit history, newest event first, paging backwards by revision.
 *
 * @alpha
 *
 * Required Scopes: [api:pack-read]
 * URL: /v2/pack/documents/{documentId}/contents
 */
export function contents(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [
    documentId: _Pack.DocumentRid,
    $body: _Pack.GetDocumentContentsRequest,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ]
): Promise<_Pack.DocumentContentsPage> {
  return $foundryPlatformFetch($ctx, _contents, ...args);
}

const _content: $FoundryPlatformMethod<
  (
    documentId: _Pack.DocumentRid,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ) => Promise<Response>
> = [0, "/v2/pack/documents/{0}/content", 2, , "application/octet-stream"];

/**
 * Streams a PACK Document's current content as a merged binary Yjs update, with no metadata and no schema
 * decoration. Requires view permissions on the document.
 *
 * @alpha
 *
 * Required Scopes: [api:pack-read]
 * URL: /v2/pack/documents/{documentId}/content
 */
export function content(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [
    documentId: _Pack.DocumentRid,

    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ]
): Promise<Response> {
  return $foundryPlatformFetch($ctx, _content, ...args);
}

const _createChild: $FoundryPlatformMethod<
  (
    $body: _Pack.CreateDocumentAsChildRequest,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ) => Promise<_Pack.Document>
> = [1, "/v2/pack/documents/createChild", 3];

/**
 * Creates a PACK Document as a hidden child of the given folder or document, inheriting its security and staying
 * in sync as the parent's security changes.
 *
 * @alpha
 *
 * Required Scopes: [api:pack-write]
 * URL: /v2/pack/documents/createChild
 */
export function createChild(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [
    $body: _Pack.CreateDocumentAsChildRequest,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ]
): Promise<_Pack.Document> {
  return $foundryPlatformFetch($ctx, _createChild, ...args);
}

const _createMatchingSecurity: $FoundryPlatformMethod<
  (
    $body: _Pack.CreateDocumentWithMatchingSecurityRequest,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ) => Promise<_Pack.Document>
> = [1, "/v2/pack/documents/createMatchingSecurity", 3];

/**
 * Creates a PACK Document that copies the directly-applied security markings of a source Document. The
 * new Document's security is independent of the source's afterward.
 *
 * @alpha
 *
 * Required Scopes: [api:pack-write]
 * URL: /v2/pack/documents/createMatchingSecurity
 */
export function createMatchingSecurity(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [
    $body: _Pack.CreateDocumentWithMatchingSecurityRequest,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ]
): Promise<_Pack.Document> {
  return $foundryPlatformFetch($ctx, _createMatchingSecurity, ...args);
}

const _createV2: $FoundryPlatformMethod<
  (
    $body: _Pack.CreateDocumentV2Request,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ) => Promise<_Pack.Document>
> = [1, "/v2/pack/documents/createV2", 3];

/**
 * Creates a PACK Document and returns it.
 *
 * @alpha
 *
 * Required Scopes: [api:pack-write]
 * URL: /v2/pack/documents/createV2
 */
export function createV2(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [
    $body: _Pack.CreateDocumentV2Request,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ]
): Promise<_Pack.Document> {
  return $foundryPlatformFetch($ctx, _createV2, ...args);
}
