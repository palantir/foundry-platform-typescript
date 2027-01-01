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
import type * as _Filesystem from "@osdk/foundry.filesystem/v2";

export type LooselyBrandedString<T extends string> = string & {
  __LOOSE_BRAND?: T;
};

/**
 * Combines multiple filters with AND logic. All filters must match.
 *
 * Log Safety: UNSAFE
 */
export interface AndExecutionFilter {
  filters: Array<ExecutionFilter>;
}

/**
 * Combines a non-empty list of clauses with AND logic. All clauses must match.
 *
 * Log Safety: UNSAFE
 */
export interface AndLogFilter {
  filters: Array<LogFilterClause>;
}

/**
 * The execution ran on the default branch.
 *
 * Log Safety: SAFE
 */
export interface DefaultExecutionBranch {}

/**
 * Matches executions where the specified field equals the value exactly.
 *
 * Log Safety: UNSAFE
 */
export interface EqExecutionFilter {
  field: ExecutionField;
  value: any;
}

/**
   * A single run of a Foundry compute resource (e.g., one function invocation,
one automation run).
   *
   * Log Safety: UNSAFE
   */
export interface Execution {
  traceOwningRid: _Filesystem.ResourceRid;
  foundryTraceId: string;
  resourceRid: _Filesystem.ResourceRid;
  resourceVersion: string;
  status: ExecutionStatus;
  failureReason?: string;
  startTime: string;
  duration: _Core.Duration;
  callerRid?: string;
  userId?: _Core.UserId;
  branch?: ExecutionBranch;
}

/**
 * The branch an execution ran on.
 *
 * Log Safety: UNSAFE
 */
export type ExecutionBranch =
  | ({ type: "default" } & DefaultExecutionBranch)
  | ({ type: "branch" } & FoundryExecutionBranch);

/**
   * The Execution property being filtered. Each field supports a specific set of operators:

status (enum: SUCCEEDED, FAILED): eq, in
duration (Core.Duration): gte, lte
userId (Core.UserId): eq, in, isNull
callerRid (string): eq, in, isNull
resourceVersion (string): eq, in
failureReason (string): eq, in
foundryTraceId (string): eq, in
traceOwningRid (string): eq, in
branch (string): eq, in, isNull. The Foundry branch, specified as either its RID or dataset
branch identifier. Other branch names, including main and master, match the default branch.
RIDs and dataset branch identifiers that cannot be found are rejected with FoundryBranchNotFound.
isNull matches executions with no recorded branch. Omit this field to include executions from all
branches.
   *
   * Log Safety: SAFE
   */
export type ExecutionField =
  | "status"
  | "duration"
  | "userId"
  | "callerRid"
  | "resourceVersion"
  | "failureReason"
  | "foundryTraceId"
  | "traceOwningRid"
  | "branch";

/**
   * Filter for execution search. Operators (eq, gte, lte, in, isNull) are the
discriminator; the field parameter names the Execution property to filter on;
value is the operand. Compose with and, or, and not.
Not every operator is valid for every field; invalid combinations are rejected with
InvalidExecutionFilter. See ExecutionField for the available fields.
   *
   * Log Safety: UNSAFE
   */
export type ExecutionFilter =
  | ({ type: "not" } & NotExecutionFilter)
  | ({ type: "or" } & OrExecutionFilter)
  | ({ type: "in" } & InExecutionFilter)
  | ({ type: "and" } & AndExecutionFilter)
  | ({ type: "isNull" } & IsNullExecutionFilter)
  | ({ type: "gte" } & GteExecutionFilter)
  | ({ type: "eq" } & EqExecutionFilter)
  | ({ type: "lte" } & LteExecutionFilter);

/**
 * The status of an execution.
 *
 * Log Safety: SAFE
 */
export type ExecutionStatus = "SUCCEEDED" | "FAILED";

/**
 * The execution ran on a Foundry branch other than the default branch.
 *
 * Log Safety: UNSAFE
 */
export interface FoundryExecutionBranch {
  branch: _Core.FoundryBranch;
}

/**
 * Log Safety: SAFE
 */
export interface FoundryTraceIdLogFilter {
  values: Array<string>;
}

/**
   * Matches executions where the specified field is greater than or equal to the value.
Only valid for ordered fields (currently duration).
   *
   * Log Safety: SAFE
   */
export interface GteExecutionFilter {
  field: ExecutionField;
  value: _Core.Duration;
}

/**
 * Matches executions where the specified field is one of the values in the list.
 *
 * Log Safety: UNSAFE
 */
export interface InExecutionFilter {
  field: ExecutionField;
  value: Array<any>;
}

/**
   * Matches executions where the specified field is absent. Only valid for optional fields
(e.g., callerRid for "no caller", userId for system-triggered executions).
   *
   * Log Safety: SAFE
   */
export interface IsNullExecutionFilter {
  field: ExecutionField;
}

/**
 * Log Safety: SAFE
 */
export interface LevelLogFilter {
  values: Array<LogLevel>;
}

/**
 * Log Safety: UNSAFE
 */
export interface ListExecutionsResourceRequest {
  startTime?: string;
  endTime?: string;
  where?: ExecutionFilter;
  pageSize?: _Core.PageSize;
  pageToken?: _Core.PageToken;
}

/**
 * A page of execution results.
 *
 * Log Safety: UNSAFE
 */
export interface ListExecutionsResponse {
  data: Array<Execution>;
  nextPageToken?: _Core.PageToken;
}

/**
 * Log Safety: UNSAFE
 */
export interface Log {
  logId: LogId;
  spanId: LogSpanId;
  resourceRid: _Filesystem.ResourceRid;
  level: LogLevel;
  time: LogTime;
  message: LogMessage;
  foundryTraceId: LogFoundryTraceId;
  traceOwningRid: _Filesystem.ResourceRid;
  content?: any;
  resourceVersion: LogResourceVersion;
  userId?: _Core.UserId;
  originType?: OriginType;
  tags: Record<string, string>;
  serviceName: LogServiceName;
  resourceBranchRid?: _Filesystem.ResourceRid;
  scenarioRid?: _Filesystem.ResourceRid;
  parameters: Record<string, any>;
  logGroupId?: string;
}

/**
 * A log-search filter. Supports a single field filter, negation, or a flat conjunction.
 *
 * Log Safety: UNSAFE
 */
export type LogFilter =
  | ({ type: "spanId" } & SpanIdLogFilter)
  | ({ type: "originType" } & OriginTypeLogFilter)
  | ({ type: "not" } & NotLogFilter)
  | ({ type: "foundryTraceId" } & FoundryTraceIdLogFilter)
  | ({ type: "logLineContains" } & LogLineContainsLogFilter)
  | ({ type: "level" } & LevelLogFilter)
  | ({ type: "and" } & AndLogFilter)
  | ({ type: "traceOwningRid" } & TraceOwningRidLogFilter)
  | ({ type: "resourceRid" } & ResourceRidLogFilter);

/**
 * A field filter or negation within a conjunction.
 *
 * Log Safety: UNSAFE
 */
export type LogFilterClause =
  | ({ type: "spanId" } & SpanIdLogFilter)
  | ({ type: "originType" } & OriginTypeLogFilter)
  | ({ type: "not" } & NotLogFilter)
  | ({ type: "foundryTraceId" } & FoundryTraceIdLogFilter)
  | ({ type: "logLineContains" } & LogLineContainsLogFilter)
  | ({ type: "level" } & LevelLogFilter)
  | ({ type: "traceOwningRid" } & TraceOwningRidLogFilter)
  | ({ type: "resourceRid" } & ResourceRidLogFilter);

/**
 * The Foundry trace ID associated with this log entry.
 *
 * Log Safety: SAFE
 */
export type LogFoundryTraceId = LooselyBrandedString<"LogFoundryTraceId">;

/**
 * The stable identifier of a log entry.
 *
 * Log Safety: SAFE
 */
export type LogId = string;

/**
 * The severity level of a log entry.
 *
 * Log Safety: SAFE
 */
export type LogLevel = "FATAL" | "ERROR" | "WARN" | "INFO" | "DEBUG" | "TRACE";

/**
   * Matches the serialized log line against one or more non-empty snippets. * is a glob
wildcard matching zero or more characters; there is no literal-asterisk escape. A log
matches when its serialized line contains any of the provided snippets.
   *
   * Log Safety: UNSAFE
   */
export interface LogLineContainsLogFilter {
  values: Array<string>;
}

/**
 * The log message.
 *
 * Log Safety: UNSAFE
 */
export type LogMessage = LooselyBrandedString<"LogMessage">;

/**
 * The version of the producing resource when the log was emitted.
 *
 * Log Safety: UNSAFE
 */
export type LogResourceVersion = LooselyBrandedString<"LogResourceVersion">;

/**
 * The non-empty set of resources or projects whose logs should be searched.
 *
 * Log Safety: UNSAFE
 */
export type LogSearchScope =
  | ({ type: "projects" } & ProjectLogSearchScope)
  | ({ type: "resources" } & ResourceLogSearchScope);

/**
 * The name of the service that emitted the log.
 *
 * Log Safety: SAFE
 */
export type LogServiceName = LooselyBrandedString<"LogServiceName">;

/**
 * The order in which matching logs are returned.
 *
 * Log Safety: SAFE
 */
export type LogSortOrder = "TIME_ASC" | "TIME_DESC";

/**
 * The OpenTelemetry-compliant span ID associated with this log entry.
 *
 * Log Safety: SAFE
 */
export type LogSpanId = LooselyBrandedString<"LogSpanId">;

/**
 * The time at which the log was emitted.
 *
 * Log Safety: SAFE
 */
export type LogTime = string;

/**
   * Matches executions where the specified field is less than or equal to the value.
Only valid for ordered fields (currently duration).
   *
   * Log Safety: SAFE
   */
export interface LteExecutionFilter {
  field: ExecutionField;
  value: _Core.Duration;
}

/**
 * A field filter that supports negation.
 *
 * Log Safety: UNSAFE
 */
export type NegatableLogFilter =
  | ({ type: "originType" } & OriginTypeLogFilter)
  | ({ type: "foundryTraceId" } & FoundryTraceIdLogFilter)
  | ({ type: "logLineContains" } & LogLineContainsLogFilter)
  | ({ type: "level" } & LevelLogFilter)
  | ({ type: "traceOwningRid" } & TraceOwningRidLogFilter)
  | ({ type: "resourceRid" } & ResourceRidLogFilter);

/**
 * Negates a filter.
 *
 * Log Safety: UNSAFE
 */
export interface NotExecutionFilter {
  filter: ExecutionFilter;
}

/**
 * Negates a field filter.
 *
 * Log Safety: UNSAFE
 */
export interface NotLogFilter {
  filter: NegatableLogFilter;
}

/**
 * Combines multiple filters with OR logic. At least one filter must match.
 *
 * Log Safety: UNSAFE
 */
export interface OrExecutionFilter {
  filters: Array<ExecutionFilter>;
}

/**
 * Indicates whether a log entry was emitted by user code or Foundry platform code.
 *
 * Log Safety: SAFE
 */
export type OriginType = "USER" | "FOUNDRY";

/**
 * Log Safety: SAFE
 */
export interface OriginTypeLogFilter {
  values: Array<OriginType>;
}

/**
 * Log Safety: SAFE
 */
export interface ProjectLogSearchScope {
  projectRids: Array<_Filesystem.ProjectRid>;
  strategy?: ResourceScopeStrategy;
}

/**
 * Log Safety: UNSAFE
 */
export interface Resource {
  rid: _Filesystem.ResourceRid;
}

/**
 * Log Safety: UNSAFE
 */
export interface ResourceLogSearchScope {
  resourceRids: Array<_Filesystem.ResourceRid>;
  strategy?: ResourceScopeStrategy;
}

/**
   * Narrows results within the search scope to logs produced by any of these resources. This
does not expand the search scope; every matching log must also satisfy the selected scope.
   *
   * Log Safety: UNSAFE
   */
export interface ResourceRidLogFilter {
  values: Array<_Filesystem.ResourceRid>;
}

/**
   * Determines how multiple selected resources are matched. ANY_RELATED returns a log when
any selected resource either produced the log or owns its trace. CALL_CHAIN returns a log
when its producing resource and trace-owning resource are both selected, showing activity
that connects the selected resources. When only trace-owning resources are selected,
CALL_CHAIN also includes logs produced by their downstream resources.
Both strategies behave the same when only one resource is selected.
   *
   * Log Safety: SAFE
   */
export type ResourceScopeStrategy = "ANY_RELATED" | "CALL_CHAIN";

/**
 * Log Safety: UNSAFE
 */
export interface SearchLogsRequest {
  scope: LogSearchScope;
  startTime?: string;
  endTime?: string;
  where?: LogFilter;
  sortOrder?: LogSortOrder;
  pageSize?: _Core.PageSize;
  pageToken?: _Core.PageToken;
}

/**
 * A page of log search results.
 *
 * Log Safety: UNSAFE
 */
export interface SearchLogsResponse {
  data: Array<Log>;
  nextPageToken?: _Core.PageToken;
  resultTruncated: boolean;
}

/**
 * Matches logs from up to 100 spans within one Foundry trace.
 *
 * Log Safety: SAFE
 */
export interface SpanIdLogFilter {
  foundryTraceId: string;
  spanIds: Array<string>;
}

/**
 * Log Safety: UNSAFE
 */
export interface TraceOwningRidLogFilter {
  values: Array<_Filesystem.ResourceRid>;
}
