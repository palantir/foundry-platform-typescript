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
import type * as _Observability from "../_components.js";

//

const _search: $FoundryPlatformMethod<
  (
    $body: _Observability.SearchLogsRequest,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ) => Promise<_Observability.SearchLogsResponse>
> = [1, "/v2/observability/logs/search", 3];

/**
 * Search logs across a non-empty resource or project scope, optionally narrowed by a
 * `where` filter. Matching logs are sorted by time; the default sort order is
 * `TIME_DESC`. The default and maximum page size is 25.
 *
 * If neither `startTime` nor `endTime` is specified, log entries from the last 24
 * hours are returned. A search returns at most 250 logs. The response indicates when
 * additional matching logs were truncated.
 *
 * @alpha
 *
 * Required Scopes: [api:observability-read]
 * URL: /v2/observability/logs/search
 */
export function search(
  $ctx: $Client | $ClientContext | $OldClient | $OldClientContext,
  ...args: [
    $body: _Observability.SearchLogsRequest,
    $queryParams?: { preview?: _Core.PreviewMode | undefined },
  ]
): Promise<_Observability.SearchLogsResponse> {
  return $foundryPlatformFetch($ctx, _search, ...args);
}
