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
   * The async query failed because the Ontology snapshot used for consistent reads became stale. Retrying the
request typically resolves this.
   *
   * Log Safety: UNSAFE
   */
export interface AsyncConsistentSnapshotError {
  errorCode: "CONFLICT";
  errorName: "AsyncConsistentSnapshotError";
  errorDescription:
    "The async query failed because the Ontology snapshot used for consistent reads became stale. Retrying the request typically resolves this.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
    functionVersion: unknown;
  };
}

/**
 * The function runtime does not support async execution with a transaction.
 *
 * Log Safety: UNSAFE
 */
export interface AsyncFunctionNotSupportedWithTransaction {
  errorCode: "INVALID_ARGUMENT";
  errorName: "AsyncFunctionNotSupportedWithTransaction";
  errorDescription:
    "The function runtime does not support async execution with a transaction.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
    functionVersion: unknown;
    message: unknown;
  };
}

/**
   * The value of the async query's output is invalid. This may be because the return value did not match the
specified output type or constraints.
   *
   * Log Safety: UNSAFE
   */
export interface AsyncInvalidQueryOutputValue {
  errorCode: "INVALID_ARGUMENT";
  errorName: "AsyncInvalidQueryOutputValue";
  errorDescription:
    "The value of the async query's output is invalid. This may be because the return value did not match the specified output type or constraints.";
  errorInstanceId: string;
  parameters: {
    outputDataType: unknown;
    outputValue: unknown;
    functionRid: unknown;
    functionVersion: unknown;
  };
}

/**
 * The async query execution was canceled.
 *
 * Log Safety: UNSAFE
 */
export interface AsyncQueryCanceled {
  errorCode: "INVALID_ARGUMENT";
  errorName: "AsyncQueryCanceled";
  errorDescription: "The async query execution was canceled.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
    functionVersion: unknown;
  };
}

/**
   * The async query could not be executed because the deployment backing the function is not available. The
function may have no deployment configured, the requested version may not be deployed, or the deployment may
not be running. The owner of the function must deploy or start it before the query can be executed.
   *
   * Log Safety: UNSAFE
   */
export interface AsyncQueryDeploymentNotAvailable {
  errorCode: "FAILED_PRECONDITION";
  errorName: "AsyncQueryDeploymentNotAvailable";
  errorDescription:
    "The async query could not be executed because the deployment backing the function is not available. The function may have no deployment configured, the requested version may not be deployed, or the deployment may not be running. The owner of the function must deploy or start it before the query can be executed.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
    functionVersion: unknown;
  };
}

/**
   * The authored Query failed during async execution because of a user induced error. The message argument
is meant to be displayed to the user.
   *
   * Log Safety: UNSAFE
   */
export interface AsyncQueryEncounteredUserFacingError {
  errorCode: "CONFLICT";
  errorName: "AsyncQueryEncounteredUserFacingError";
  errorDescription:
    "The authored Query failed during async execution because of a user induced error. The message argument is meant to be displayed to the user.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
    functionVersion: unknown;
    message: unknown;
  };
}

/**
 * Memory limits were exceeded during async Query execution.
 *
 * Log Safety: UNSAFE
 */
export interface AsyncQueryMemoryExceededLimit {
  errorCode: "TIMEOUT";
  errorName: "AsyncQueryMemoryExceededLimit";
  errorDescription: "Memory limits were exceeded during async Query execution.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
    functionVersion: unknown;
  };
}

/**
 * The authored Query failed to execute because of a runtime error during async execution.
 *
 * Log Safety: UNSAFE
 */
export interface AsyncQueryRuntimeError {
  errorCode: "INVALID_ARGUMENT";
  errorName: "AsyncQueryRuntimeError";
  errorDescription:
    "The authored Query failed to execute because of a runtime error during async execution.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
    functionVersion: unknown;
    message: unknown;
    stacktrace: unknown;
    parameters: unknown;
  };
}

/**
 * Time limits were exceeded during async Query execution.
 *
 * Log Safety: UNSAFE
 */
export interface AsyncQueryTimeExceededLimit {
  errorCode: "INVALID_ARGUMENT";
  errorName: "AsyncQueryTimeExceededLimit";
  errorDescription: "Time limits were exceeded during async Query execution.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
    functionVersion: unknown;
  };
}

/**
 * The branch parameter is not supported when executing an entity-remapped Marketplace query.
 *
 * Log Safety: SAFE
 */
export interface BranchNotSupportedWithMarketplaceQuery {
  errorCode: "INVALID_ARGUMENT";
  errorName: "BranchNotSupportedWithMarketplaceQuery";
  errorDescription:
    "The branch parameter is not supported when executing an entity-remapped Marketplace query.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * The function runtime does not support cancelling executions.
 *
 * Log Safety: UNSAFE
 */
export interface CancelExecutionNotSupported {
  errorCode: "FAILED_PRECONDITION";
  errorName: "CancelExecutionNotSupported";
  errorDescription:
    "The function runtime does not support cancelling executions.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
    functionVersion: unknown;
  };
}

/**
 * Could not cancel the Execution.
 *
 * Log Safety: UNSAFE
 */
export interface CancelExecutionPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "CancelExecutionPermissionDenied";
  errorDescription: "Could not cancel the Execution.";
  errorInstanceId: string;
  parameters: {
    executionId: unknown;
  };
}

/**
   * The query failed because the Ontology snapshot used for consistent reads became stale. Retrying the request
typically resolves this.
   *
   * Log Safety: UNSAFE
   */
export interface ConsistentSnapshotError {
  errorCode: "CONFLICT";
  errorName: "ConsistentSnapshotError";
  errorDescription:
    "The query failed because the Ontology snapshot used for consistent reads became stale. Retrying the request typically resolves this.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
    functionVersion: unknown;
  };
}

/**
 * Could not executeAsync the Query.
 *
 * Log Safety: UNSAFE
 */
export interface ExecuteAsyncQueryPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "ExecuteAsyncQueryPermissionDenied";
  errorDescription: "Could not executeAsync the Query.";
  errorInstanceId: string;
  parameters: {
    queryApiName: unknown;
  };
}

/**
 * Could not executeAsyncV2 the Query.
 *
 * Log Safety: SAFE
 */
export interface ExecuteAsyncV2QueryPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "ExecuteAsyncV2QueryPermissionDenied";
  errorDescription: "Could not executeAsyncV2 the Query.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * Could not execute the Query.
 *
 * Log Safety: UNSAFE
 */
export interface ExecuteQueryPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "ExecuteQueryPermissionDenied";
  errorDescription: "Could not execute the Query.";
  errorInstanceId: string;
  parameters: {
    queryApiName: unknown;
  };
}

/**
 * No async query execution found with the given ID.
 *
 * Log Safety: UNSAFE
 */
export interface ExecutionNotFound {
  errorCode: "NOT_FOUND";
  errorName: "ExecutionNotFound";
  errorDescription: "No async query execution found with the given ID.";
  errorInstanceId: string;
  parameters: {
    executionId: unknown;
  };
}

/**
 * The query function has no published versions.
 *
 * Log Safety: SAFE
 */
export interface FunctionHasNoPublishedVersion {
  errorCode: "NOT_FOUND";
  errorName: "FunctionHasNoPublishedVersion";
  errorDescription: "The query function has no published versions.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
  };
}

/**
 * The query function could not be found.
 *
 * Log Safety: SAFE
 */
export interface FunctionNotFound {
  errorCode: "NOT_FOUND";
  errorName: "FunctionNotFound";
  errorDescription: "The query function could not be found.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
  };
}

/**
 * The function runtime does not support execution with a transaction.
 *
 * Log Safety: UNSAFE
 */
export interface FunctionNotSupportedWithTransaction {
  errorCode: "INVALID_ARGUMENT";
  errorName: "FunctionNotSupportedWithTransaction";
  errorDescription:
    "The function runtime does not support execution with a transaction.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
    functionVersion: unknown;
    message: unknown;
  };
}

/**
 * The requested function version was not found on the selected branch.
 *
 * Log Safety: UNSAFE
 */
export interface FunctionVersionNotFound {
  errorCode: "NOT_FOUND";
  errorName: "FunctionVersionNotFound";
  errorDescription:
    "The requested function version was not found on the selected branch.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
    functionVersion: unknown;
  };
}

/**
 * Could not getByRid the Query.
 *
 * Log Safety: SAFE
 */
export interface GetByRidPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "GetByRidPermissionDenied";
  errorDescription: "Could not getByRid the Query.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * Could not getResult the Execution.
 *
 * Log Safety: UNSAFE
 */
export interface GetResultExecutionPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "GetResultExecutionPermissionDenied";
  errorDescription: "Could not getResult the Execution.";
  errorInstanceId: string;
  parameters: {
    executionId: unknown;
  };
}

/**
   * The value of the query's output is invalid. This may be because the return value did not match the specified
output type or constraints.
   *
   * Log Safety: UNSAFE
   */
export interface InvalidQueryOutputValue {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidQueryOutputValue";
  errorDescription:
    "The value of the query's output is invalid. This may be because the return value did not match the specified output type or constraints.";
  errorInstanceId: string;
  parameters: {
    outputDataType: unknown;
    outputValue: unknown;
    functionRid: unknown;
    functionVersion: unknown;
  };
}

/**
   * The value of the given parameter is invalid. See the documentation of DataValue for details on
how parameters are represented.
   *
   * Log Safety: UNSAFE
   */
export interface InvalidQueryParameterValue {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidQueryParameterValue";
  errorDescription:
    "The value of the given parameter is invalid. See the documentation of DataValue for details on how parameters are represented.";
  errorInstanceId: string;
  parameters: {
    parameterDataType: unknown;
    parameterId: unknown;
    parameterValue: unknown;
  };
}

/**
 * The requested version or combination of version resolution parameters is invalid.
 *
 * Log Safety: SAFE
 */
export interface InvalidVersionResolutionParameters {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidVersionResolutionParameters";
  errorDescription:
    "The requested version or combination of version resolution parameters is invalid.";
  errorInstanceId: string;
  parameters: {
    message: unknown;
  };
}

/**
 * The Marketplace SDK installation could not be found or the caller does not have access to it.
 *
 * Log Safety: SAFE
 */
export interface MarketplaceSdkInstallationNotFound {
  errorCode: "NOT_FOUND";
  errorName: "MarketplaceSdkInstallationNotFound";
  errorDescription:
    "The Marketplace SDK installation could not be found or the caller does not have access to it.";
  errorInstanceId: string;
  parameters: {
    sdkPackageRid: unknown;
    sdkVersion: unknown;
  };
}

/**
 * The query could not be mapped to the Marketplace SDK installation.
 *
 * Log Safety: UNSAFE
 */
export interface MarketplaceSdkQueryMappingNotFound {
  errorCode: "NOT_FOUND";
  errorName: "MarketplaceSdkQueryMappingNotFound";
  errorDescription:
    "The query could not be mapped to the Marketplace SDK installation.";
  errorInstanceId: string;
  parameters: {
    queryApiName: unknown;
    sdkPackageRid: unknown;
    sdkVersion: unknown;
  };
}

/**
   * Required parameters are missing. Please look at the parameters field to see which required parameters are
missing from the request.
   *
   * Log Safety: UNSAFE
   */
export interface MissingParameter {
  errorCode: "INVALID_ARGUMENT";
  errorName: "MissingParameter";
  errorDescription:
    "Required parameters are missing. Please look at the parameters field to see which required parameters are missing from the request.";
  errorInstanceId: string;
  parameters: {
    parameters: unknown;
  };
}

/**
 * The query execution was canceled.
 *
 * Log Safety: UNSAFE
 */
export interface QueryCanceled {
  errorCode: "INVALID_ARGUMENT";
  errorName: "QueryCanceled";
  errorDescription: "The query execution was canceled.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
    functionVersion: unknown;
  };
}

/**
   * The query could not be executed because the deployment backing the function is not available. The function
may have no deployment configured, the requested version may not be deployed, or the deployment may not be
running. The owner of the function must deploy or start it before the query can be executed.
   *
   * Log Safety: UNSAFE
   */
export interface QueryDeploymentNotAvailable {
  errorCode: "FAILED_PRECONDITION";
  errorName: "QueryDeploymentNotAvailable";
  errorDescription:
    "The query could not be executed because the deployment backing the function is not available. The function may have no deployment configured, the requested version may not be deployed, or the deployment may not be running. The owner of the function must deploy or start it before the query can be executed.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
    functionVersion: unknown;
  };
}

/**
   * The authored Query failed to execute because of a user induced error. The message argument
is meant to be displayed to the user.
   *
   * Log Safety: UNSAFE
   */
export interface QueryEncounteredUserFacingError {
  errorCode: "CONFLICT";
  errorName: "QueryEncounteredUserFacingError";
  errorDescription:
    "The authored Query failed to execute because of a user induced error. The message argument is meant to be displayed to the user.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
    functionVersion: unknown;
    message: unknown;
  };
}

/**
 * Memory limits were exceeded for the Query execution.
 *
 * Log Safety: UNSAFE
 */
export interface QueryMemoryExceededLimit {
  errorCode: "TIMEOUT";
  errorName: "QueryMemoryExceededLimit";
  errorDescription: "Memory limits were exceeded for the Query execution.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
    functionVersion: unknown;
  };
}

/**
 * The given Query could not be found.
 *
 * Log Safety: UNSAFE
 */
export interface QueryNotFound {
  errorCode: "NOT_FOUND";
  errorName: "QueryNotFound";
  errorDescription: "The given Query could not be found.";
  errorInstanceId: string;
  parameters: {
    queryApiName: unknown;
  };
}

/**
 * The authored Query failed to execute because of a runtime error.
 *
 * Log Safety: UNSAFE
 */
export interface QueryRuntimeError {
  errorCode: "INVALID_ARGUMENT";
  errorName: "QueryRuntimeError";
  errorDescription:
    "The authored Query failed to execute because of a runtime error.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
    functionVersion: unknown;
    message: unknown;
    stacktrace: unknown;
    parameters: unknown;
  };
}

/**
 * Time limits were exceeded for the Query execution.
 *
 * Log Safety: UNSAFE
 */
export interface QueryTimeExceededLimit {
  errorCode: "INVALID_ARGUMENT";
  errorName: "QueryTimeExceededLimit";
  errorDescription: "Time limits were exceeded for the Query execution.";
  errorInstanceId: string;
  parameters: {
    functionRid: unknown;
    functionVersion: unknown;
  };
}

/**
 * The query could not be found at the provided version.
 *
 * Log Safety: UNSAFE
 */
export interface QueryVersionNotFound {
  errorCode: "NOT_FOUND";
  errorName: "QueryVersionNotFound";
  errorDescription: "The query could not be found at the provided version.";
  errorInstanceId: string;
  parameters: {
    apiName: unknown;
    version: unknown;
  };
}

/**
 * Could not streamingExecuteEvents the Query.
 *
 * Log Safety: UNSAFE
 */
export interface StreamingExecuteEventsQueryPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "StreamingExecuteEventsQueryPermissionDenied";
  errorDescription: "Could not streamingExecuteEvents the Query.";
  errorInstanceId: string;
  parameters: {
    queryApiName: unknown;
  };
}

/**
 * Could not streamingExecute the Query.
 *
 * Log Safety: UNSAFE
 */
export interface StreamingExecuteQueryPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "StreamingExecuteQueryPermissionDenied";
  errorDescription: "Could not streamingExecute the Query.";
  errorInstanceId: string;
  parameters: {
    queryApiName: unknown;
  };
}

/**
   * The provided parameters were not found. Please look at the knownParameters field
to see which ones are available.
   *
   * Log Safety: UNSAFE
   */
export interface UnknownParameter {
  errorCode: "INVALID_ARGUMENT";
  errorName: "UnknownParameter";
  errorDescription:
    "The provided parameters were not found. Please look at the knownParameters field to see which ones are available.";
  errorInstanceId: string;
  parameters: {
    unknownParameters: unknown;
    expectedParameters: unknown;
  };
}

/**
 * The given ValueType could not be found.
 *
 * Log Safety: SAFE
 */
export interface ValueTypeNotFound {
  errorCode: "NOT_FOUND";
  errorName: "ValueTypeNotFound";
  errorDescription: "The given ValueType could not be found.";
  errorInstanceId: string;
  parameters: {
    valueTypeRid: unknown;
  };
}

/**
 * The given VersionId could not be found.
 *
 * Log Safety: SAFE
 */
export interface VersionIdNotFound {
  errorCode: "NOT_FOUND";
  errorName: "VersionIdNotFound";
  errorDescription: "The given VersionId could not be found.";
  errorInstanceId: string;
  parameters: {
    valueTypeRid: unknown;
    versionIdVersionId: unknown;
  };
}
