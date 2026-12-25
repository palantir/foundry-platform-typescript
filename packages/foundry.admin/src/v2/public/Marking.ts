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
import type * as _Admin from "../_components.js";

//

const _create: $FoundryPlatformMethod<
  ($body: _Admin.CreateMarkingRequest) => Promise<_Admin.Marking>
> = [1, "/v2/admin/markings", 1];

/**
 * Creates a new Marking.
 *
 * @public
 *
 * Required Scopes: [api:admin-write]
 * URL: /v2/admin/markings
 */
export function create(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [$body: _Admin.CreateMarkingRequest]
): Promise<_Admin.Marking> {
  return $foundryPlatformFetch($ctx, _create, ...args);
}

const _list: $FoundryPlatformMethod<
  ($queryParams: {
    includeDeleted?: boolean | undefined;
    markingType?: _Admin.MarkingType | undefined;
    categoryIds: Array<_Admin.MarkingCategoryId>;
    roles: Array<_Admin.MarkingRoleFilter>;
    pageSize?: _Core.PageSize | undefined;
    pageToken?: _Core.PageToken | undefined;
  }) => Promise<_Admin.ListMarkingsResponse>
> = [0, "/v2/admin/markings", 2];

/**
 * Default page size 100. Maximum page size 1000.
 *
 * @public
 *
 * Required Scopes: [api:admin-read]
 * URL: /v2/admin/markings
 */
export function list(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [
    $queryParams: {
      includeDeleted?: boolean | undefined;
      markingType?: _Admin.MarkingType | undefined;
      categoryIds: Array<_Admin.MarkingCategoryId>;
      roles: Array<_Admin.MarkingRoleFilter>;
      pageSize?: _Core.PageSize | undefined;
      pageToken?: _Core.PageToken | undefined;
    },
  ]
): Promise<_Admin.ListMarkingsResponse> {
  return $foundryPlatformFetch($ctx, _list, ...args);
}

const _get: $FoundryPlatformMethod<
  (markingId: _Core.MarkingId) => Promise<_Admin.Marking>
> = [0, "/v2/admin/markings/{0}"];

/**
 * Get the Marking with the specified id.
 *
 * @public
 *
 * Required Scopes: [api:admin-read]
 * URL: /v2/admin/markings/{markingId}
 */
export function get(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [markingId: _Core.MarkingId]
): Promise<_Admin.Marking> {
  return $foundryPlatformFetch($ctx, _get, ...args);
}

const _getBatch: $FoundryPlatformMethod<
  (
    $body: Array<_Admin.GetMarkingsBatchRequestElement>,
  ) => Promise<_Admin.GetMarkingsBatchResponse>
> = [1, "/v2/admin/markings/getBatch", 1];

/**
 * Execute multiple get requests on Marking.
 *
 * The maximum batch size for this endpoint is 500.
 *
 * @public
 *
 * Required Scopes: [api:admin-read]
 * URL: /v2/admin/markings/getBatch
 */
export function getBatch(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [$body: Array<_Admin.GetMarkingsBatchRequestElement>]
): Promise<_Admin.GetMarkingsBatchResponse> {
  return $foundryPlatformFetch($ctx, _getBatch, ...args);
}

const _replace: $FoundryPlatformMethod<
  (
    markingId: _Core.MarkingId,
    $body: _Admin.ReplaceMarkingRequest,
  ) => Promise<_Admin.Marking>
> = [2, "/v2/admin/markings/{0}", 1];

/**
 * Replace the Marking with the specified id.
 *
 * @public
 *
 * Required Scopes: [api:admin-write]
 * URL: /v2/admin/markings/{markingId}
 */
export function replace(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [markingId: _Core.MarkingId, $body: _Admin.ReplaceMarkingRequest]
): Promise<_Admin.Marking> {
  return $foundryPlatformFetch($ctx, _replace, ...args);
}

const _canonicalize: $FoundryPlatformMethod<
  (
    $body: _Admin.CanonicalizeMarkingsRequest,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ) => Promise<_Admin.CanonicalizeMarkingsResponse>
> = [1, "/v2/admin/markings/canonicalize", 3];

/**
 * Returns a canonical set of CBAC marking IDs for the supplied markings. Requires permission to view
 * classification markings.
 *
 * @alpha
 *
 * Required Scopes: [api:admin-read]
 * URL: /v2/admin/markings/canonicalize
 */
export function canonicalize(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [
    $body: _Admin.CanonicalizeMarkingsRequest,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ]
): Promise<_Admin.CanonicalizeMarkingsResponse> {
  return $foundryPlatformFetch($ctx, _canonicalize, ...args);
}

const _flatten: $FoundryPlatformMethod<
  (
    $body: _Admin.FlattenMarkingExpressionsRequest,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ) => Promise<_Admin.FlattenMarkingExpressionsResponse>
> = [1, "/v2/admin/markings/flatten", 3];

/**
 * Flattens up to 1,000 marking expressions. For each expression, returns a set of markings with the same
 * access requirement, or a stricter one if an exact flat representation is unavailable. You must have
 * permission to view every input marking. Each clause must contain markings from one category; a clause
 * in a conjunctive category must contain exactly one marking.
 *
 * @alpha
 *
 * Required Scopes: [api:admin-read]
 * URL: /v2/admin/markings/flatten
 */
export function flatten(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [
    $body: _Admin.FlattenMarkingExpressionsRequest,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ]
): Promise<_Admin.FlattenMarkingExpressionsResponse> {
  return $foundryPlatformFetch($ctx, _flatten, ...args);
}

const _parseClassifications: $FoundryPlatformMethod<
  (
    $body: _Admin.ParseClassificationsRequest,
  ) => Promise<_Admin.ParseClassificationsResponse>
> = [1, "/v2/admin/markings/parseClassifications", 1];

/**
 * Parses classification marking strings (e.g. `MTS//MNF`) into their component marking IDs.
 * Strings that cannot be parsed are returned in `errors` with a human-readable message.
 *
 * @public
 *
 * Required Scopes: [api:admin-read]
 * URL: /v2/admin/markings/parseClassifications
 */
export function parseClassifications(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [$body: _Admin.ParseClassificationsRequest]
): Promise<_Admin.ParseClassificationsResponse> {
  return $foundryPlatformFetch($ctx, _parseClassifications, ...args);
}
