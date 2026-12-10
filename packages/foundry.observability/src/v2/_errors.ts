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

export type LooselyBrandedString<T extends string> = string & {
  __LOOSE_BRAND?: T;
};

/**
 * Global log search is not available in this environment.
 *
 * Log Safety: SAFE
 */
export interface GlobalSearchLogsUnavailable {
  errorCode: "INVALID_ARGUMENT";
  errorName: "GlobalSearchLogsUnavailable";
  errorDescription: "Global log search is not available in this environment.";
  errorInstanceId: string;
  parameters: {};
}

/**
   * The provided execution filter is invalid. This may be due to missing required fields
or other malformed filter parameters.
   *
   * Log Safety: SAFE
   */
export interface InvalidExecutionFilter {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidExecutionFilter";
  errorDescription:
    "The provided execution filter is invalid. This may be due to missing required fields or other malformed filter parameters.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * The provided token does not have permission to list executions for this resource.
 *
 * Log Safety: UNSAFE
 */
export interface ListExecutionsPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "ListExecutionsPermissionDenied";
  errorDescription:
    "The provided token does not have permission to list executions for this resource.";
  errorInstanceId: string;
  parameters: {
    resourceRid: unknown;
  };
}

/**
 * Could not listExecutions the Resource.
 *
 * Log Safety: UNSAFE
 */
export interface ListExecutionsResourcePermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "ListExecutionsResourcePermissionDenied";
  errorDescription: "Could not listExecutions the Resource.";
  errorInstanceId: string;
  parameters: {
    resourceRid: unknown;
  };
}

/**
 * The log search could not be completed because of an internal search failure.
 *
 * Log Safety: SAFE
 */
export interface SearchLogsFailed {
  errorCode: "INTERNAL";
  errorName: "SearchLogsFailed";
  errorDescription:
    "The log search could not be completed because of an internal search failure.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * The provided log search filter is invalid.
 *
 * Log Safety: UNSAFE
 */
export interface SearchLogsInvalidFilter {
  errorCode: "INVALID_ARGUMENT";
  errorName: "SearchLogsInvalidFilter";
  errorDescription: "The provided log search filter is invalid.";
  errorInstanceId: string;
  parameters: {
    message: unknown;
  };
}

/**
 * The provided log search scope is empty, unsupported, or otherwise invalid.
 *
 * Log Safety: SAFE
 */
export interface SearchLogsInvalidScope {
  errorCode: "INVALID_ARGUMENT";
  errorName: "SearchLogsInvalidScope";
  errorDescription:
    "The provided log search scope is empty, unsupported, or otherwise invalid.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * The log search start time must be before the end time.
 *
 * Log Safety: SAFE
 */
export interface SearchLogsInvalidTimeRange {
  errorCode: "INVALID_ARGUMENT";
  errorName: "SearchLogsInvalidTimeRange";
  errorDescription: "The log search start time must be before the end time.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * Could not search the Log.
 *
 * Log Safety: SAFE
 */
export interface SearchLogsPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "SearchLogsPermissionDenied";
  errorDescription: "Could not search the Log.";
  errorInstanceId: string;
  parameters: {};
}

/**
   * The search scope resolved to too many trace-owning resources. Narrow the resource or
project scope and retry.
   *
   * Log Safety: SAFE
   */
export interface SearchLogsQueryTooBroad {
  errorCode: "INVALID_ARGUMENT";
  errorName: "SearchLogsQueryTooBroad";
  errorDescription:
    "The search scope resolved to too many trace-owning resources. Narrow the resource or project scope and retry.";
  errorInstanceId: string;
  parameters: {
    attemptedTraceOwningRids: unknown;
    maximumTraceOwningRids: unknown;
  };
}

/**
 * The log search result exceeded the backend byte limit. Narrow the query and retry.
 *
 * Log Safety: SAFE
 */
export interface SearchLogsResultTooLarge {
  errorCode: "INVALID_ARGUMENT";
  errorName: "SearchLogsResultTooLarge";
  errorDescription:
    "The log search result exceeded the backend byte limit. Narrow the query and retry.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * The log search did not complete before the request deadline.
 *
 * Log Safety: SAFE
 */
export interface SearchLogsTimedOut {
  errorCode: "TIMEOUT";
  errorName: "SearchLogsTimedOut";
  errorDescription:
    "The log search did not complete before the request deadline.";
  errorInstanceId: string;
  parameters: {};
}
