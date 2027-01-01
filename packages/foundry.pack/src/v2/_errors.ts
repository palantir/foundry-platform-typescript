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
   * Artifact-backed documents cannot be created in the Users namespace, which contains home folders. Choose a
different namespace when creating the document.
   *
   * Log Safety: UNSAFE
   */
export interface ArtifactDocumentCreationInUsersNamespaceNotSupported {
  errorCode: "INVALID_ARGUMENT";
  errorName: "ArtifactDocumentCreationInUsersNamespaceNotSupported";
  errorDescription:
    "Artifact-backed documents cannot be created in the Users namespace, which contains home folders. Choose a different namespace when creating the document.";
  errorInstanceId: string;
  parameters: {
    documentTypeName: unknown;
    providedParent: unknown;
  };
}

/**
 * Artifact-backed documents require a namespace upon creation.
 *
 * Log Safety: UNSAFE
 */
export interface ArtifactDocumentCreationMissingNamespace {
  errorCode: "INVALID_ARGUMENT";
  errorName: "ArtifactDocumentCreationMissingNamespace";
  errorDescription:
    "Artifact-backed documents require a namespace upon creation.";
  errorInstanceId: string;
  parameters: {
    documentTypeName: unknown;
    providedParent: unknown;
  };
}

/**
 * Autosaved documents cannot be deleted.
 *
 * Log Safety: SAFE
 */
export interface CannotDeleteAutosavedDocument {
  errorCode: "INVALID_ARGUMENT";
  errorName: "CannotDeleteAutosavedDocument";
  errorDescription: "Autosaved documents cannot be deleted.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
  };
}

/**
 * Hidden documents cannot be deleted.
 *
 * Log Safety: SAFE
 */
export interface CannotDeleteHiddenDocument {
  errorCode: "INVALID_ARGUMENT";
  errorName: "CannotDeleteHiddenDocument";
  errorDescription: "Hidden documents cannot be deleted.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
  };
}

/**
 * Compass-backed documents require a parent folder upon creation.
 *
 * Log Safety: UNSAFE
 */
export interface CompassDocumentCreationMissingParentFolder {
  errorCode: "INVALID_ARGUMENT";
  errorName: "CompassDocumentCreationMissingParentFolder";
  errorDescription:
    "Compass-backed documents require a parent folder upon creation.";
  errorInstanceId: string;
  parameters: {
    documentTypeName: unknown;
    providedParent: unknown;
  };
}

/**
   * Compass backed documents do not support discretionary security on creation. The creating user will be an
owner of the document by default.
   *
   * Log Safety: UNSAFE
   */
export interface CompassDocumentCreationWithDiscretionarySecurityNotSupported {
  errorCode: "INVALID_ARGUMENT";
  errorName: "CompassDocumentCreationWithDiscretionarySecurityNotSupported";
  errorDescription:
    "Compass backed documents do not support discretionary security on creation. The creating user will be an owner of the document by default.";
  errorInstanceId: string;
  parameters: {
    documentTypeName: unknown;
  };
}

/**
 * Could not createChild the Document.
 *
 * Log Safety: SAFE
 */
export interface CreateDocumentAsChildPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "CreateDocumentAsChildPermissionDenied";
  errorDescription: "Could not createChild the Document.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * The user does not have permission to create documents of this Document Type.
 *
 * Log Safety: UNSAFE
 */
export interface CreateDocumentOfTypePermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "CreateDocumentOfTypePermissionDenied";
  errorDescription:
    "The user does not have permission to create documents of this Document Type.";
  errorInstanceId: string;
  parameters: {
    documentTypeName: unknown;
  };
}

/**
 * Could not create the Document.
 *
 * Log Safety: SAFE
 */
export interface CreateDocumentPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "CreateDocumentPermissionDenied";
  errorDescription: "Could not create the Document.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * Could not create the DocumentType.
 *
 * Log Safety: SAFE
 */
export interface CreateDocumentTypePermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "CreateDocumentTypePermissionDenied";
  errorDescription: "Could not create the DocumentType.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * Could not createV2 the Document.
 *
 * Log Safety: SAFE
 */
export interface CreateDocumentV2PermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "CreateDocumentV2PermissionDenied";
  errorDescription: "Could not createV2 the Document.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * Could not createMatchingSecurity the Document.
 *
 * Log Safety: SAFE
 */
export interface CreateDocumentWithMatchingSecurityPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "CreateDocumentWithMatchingSecurityPermissionDenied";
  errorDescription: "Could not createMatchingSecurity the Document.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * Could not create the PublishedVersion.
 *
 * Log Safety: SAFE
 */
export interface CreatePublishedVersionPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "CreatePublishedVersionPermissionDenied";
  errorDescription: "Could not create the PublishedVersion.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
  };
}

/**
 * Could not delete the Document.
 *
 * Log Safety: SAFE
 */
export interface DeleteDocumentPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "DeleteDocumentPermissionDenied";
  errorDescription: "Could not delete the Document.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
  };
}

/**
 * Could not delete the PublishedVersion.
 *
 * Log Safety: SAFE
 */
export interface DeletePublishedVersionPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "DeletePublishedVersionPermissionDenied";
  errorDescription: "Could not delete the PublishedVersion.";
  errorInstanceId: string;
  parameters: {
    publishedVersionRef: unknown;
    documentId: unknown;
  };
}

/**
 * The requested document history is no longer retained.
 *
 * Log Safety: SAFE
 */
export interface DocumentHistoryUnavailable {
  errorCode: "INVALID_ARGUMENT";
  errorName: "DocumentHistoryUnavailable";
  errorDescription: "The requested document history is no longer retained.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
  };
}

/**
 * The given Document could not be found.
 *
 * Log Safety: SAFE
 */
export interface DocumentNotFound {
  errorCode: "NOT_FOUND";
  errorName: "DocumentNotFound";
  errorDescription: "The given Document could not be found.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
  };
}

/**
 * The document's type has no persisted schema, so its contents cannot be schema-decorated.
 *
 * Log Safety: SAFE
 */
export interface DocumentSchemaNotAvailable {
  errorCode: "INVALID_ARGUMENT";
  errorName: "DocumentSchemaNotAvailable";
  errorDescription:
    "The document's type has no persisted schema, so its contents cannot be schema-decorated.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
  };
}

/**
 * This Document Type Name already exists for the given ontology.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentTypeAlreadyExists {
  errorCode: "CONFLICT";
  errorName: "DocumentTypeAlreadyExists";
  errorDescription:
    "This Document Type Name already exists for the given ontology.";
  errorInstanceId: string;
  parameters: {
    documentTypeName: unknown;
  };
}

/**
 * The Document Type Name does not exist, or the user does not have permission to view the Document Type.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentTypeNameNotFound {
  errorCode: "NOT_FOUND";
  errorName: "DocumentTypeNameNotFound";
  errorDescription:
    "The Document Type Name does not exist, or the user does not have permission to view the Document Type.";
  errorInstanceId: string;
  parameters: {
    documentTypeName: unknown;
  };
}

/**
   * Creating a hidden child document or a document matching another document's security is only supported
for Compass-backed Document Types.
   *
   * Log Safety: UNSAFE
   */
export interface DocumentTypeNotCompassBacked {
  errorCode: "INVALID_ARGUMENT";
  errorName: "DocumentTypeNotCompassBacked";
  errorDescription:
    "Creating a hidden child document or a document matching another document's security is only supported for Compass-backed Document Types.";
  errorInstanceId: string;
  parameters: {
    documentTypeName: unknown;
  };
}

/**
 * The given DocumentType could not be found.
 *
 * Log Safety: SAFE
 */
export interface DocumentTypeNotFound {
  errorCode: "NOT_FOUND";
  errorName: "DocumentTypeNotFound";
  errorDescription: "The given DocumentType could not be found.";
  errorInstanceId: string;
  parameters: {
    documentTypeRid: unknown;
  };
}

/**
   * A search filter references a field that is not indexed on the document type. Only fields marked indexed in the
schema can be filtered on.
   *
   * Log Safety: UNSAFE
   */
export interface FieldNotIndexed {
  errorCode: "INVALID_ARGUMENT";
  errorName: "FieldNotIndexed";
  errorDescription:
    "A search filter references a field that is not indexed on the document type. Only fields marked indexed in the schema can be filtered on.";
  errorInstanceId: string;
  parameters: {
    field: unknown;
    documentTypeName: unknown;
  };
}

/**
   * First-party Document Types cannot be loaded using loadByNameV2. Use loadV2 with a name Document Type
Reference instead.
   *
   * Log Safety: UNSAFE
   */
export interface FirstPartyDocumentTypeLoadByNameNotSupported {
  errorCode: "INVALID_ARGUMENT";
  errorName: "FirstPartyDocumentTypeLoadByNameNotSupported";
  errorDescription:
    "First-party Document Types cannot be loaded using loadByNameV2. Use loadV2 with a name Document Type Reference instead.";
  errorInstanceId: string;
  parameters: {
    documentTypeName: unknown;
  };
}

/**
 * Could not content the Document.
 *
 * Log Safety: SAFE
 */
export interface GetDocumentContentPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "GetDocumentContentPermissionDenied";
  errorDescription: "Could not content the Document.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
  };
}

/**
 * Could not contents the Document.
 *
 * Log Safety: SAFE
 */
export interface GetDocumentContentsPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "GetDocumentContentsPermissionDenied";
  errorDescription: "Could not contents the Document.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
  };
}

/**
 * Could not getLatestContents the PublishedVersion.
 *
 * Log Safety: SAFE
 */
export interface GetLatestPublishedVersionContentsPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "GetLatestPublishedVersionContentsPermissionDenied";
  errorDescription: "Could not getLatestContents the PublishedVersion.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
  };
}

/**
 * Could not getLatest the PublishedVersion.
 *
 * Log Safety: SAFE
 */
export interface GetLatestPublishedVersionPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "GetLatestPublishedVersionPermissionDenied";
  errorDescription: "Could not getLatest the PublishedVersion.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
  };
}

/**
 * Could not getOperationalVersion the DocumentType.
 *
 * Log Safety: SAFE
 */
export interface GetOperationalVersionDocumentTypePermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "GetOperationalVersionDocumentTypePermissionDenied";
  errorDescription: "Could not getOperationalVersion the DocumentType.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * Could not getContents the PublishedVersion.
 *
 * Log Safety: SAFE
 */
export interface GetPublishedVersionContentsPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "GetPublishedVersionContentsPermissionDenied";
  errorDescription: "Could not getContents the PublishedVersion.";
  errorInstanceId: string;
  parameters: {
    publishedVersionRef: unknown;
    documentId: unknown;
  };
}

/**
 * A child document's parent must be a folder or another document.
 *
 * Log Safety: SAFE
 */
export interface InvalidChildDocumentParent {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidChildDocumentParent";
  errorDescription:
    "A child document's parent must be a folder or another document.";
  errorInstanceId: string;
  parameters: {
    parentResourceRid: unknown;
  };
}

/**
 * The provided document name must not be empty or consist only of whitespace.
 *
 * Log Safety: SAFE
 */
export interface InvalidDocumentName {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidDocumentName";
  errorDescription:
    "The provided document name must not be empty or consist only of whitespace.";
  errorInstanceId: string;
  parameters: {};
}

/**
   * The provided Document Type minor version is invalid. The minor version must be between 0 and 999999
inclusive.
   *
   * Log Safety: UNSAFE
   */
export interface InvalidDocumentTypeMinorVersion {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidDocumentTypeMinorVersion";
  errorDescription:
    "The provided Document Type minor version is invalid. The minor version must be between 0 and 999999 inclusive.";
  errorInstanceId: string;
  parameters: {
    documentTypeName: unknown;
    schemaMinorVersion: unknown;
  };
}

/**
 * The provided Document Type Version is invalid. The version must be a positive integer.
 *
 * Log Safety: UNSAFE
 */
export interface InvalidDocumentTypeVersion {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidDocumentTypeVersion";
  errorDescription:
    "The provided Document Type Version is invalid. The version must be a positive integer.";
  errorInstanceId: string;
  parameters: {
    documentTypeName: unknown;
    version: unknown;
  };
}

/**
   * The indexed-field search filter is malformed, for example an empty and/or/in list or nesting beyond the
allowed depth.
   *
   * Log Safety: UNSAFE
   */
export interface InvalidIndexedFieldFilter {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidIndexedFieldFilter";
  errorDescription:
    "The indexed-field search filter is malformed, for example an empty and/or/in list or nesting beyond the allowed depth.";
  errorInstanceId: string;
  parameters: {
    reason: unknown;
  };
}

/**
 * The published version ref is malformed or uses an unsupported format.
 *
 * Log Safety: SAFE
 */
export interface InvalidPublishedVersionRef {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidPublishedVersionRef";
  errorDescription:
    "The published version ref is malformed or uses an unsupported format.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * The requested document history revision range must be greater than zero.
 *
 * Log Safety: SAFE
 */
export interface InvalidRevisionRange {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidRevisionRange";
  errorDescription:
    "The requested document history revision range must be greater than zero.";
  errorInstanceId: string;
  parameters: {
    revisionRange: unknown;
  };
}

/**
 * The requested schema version is not valid for this document type.
 *
 * Log Safety: SAFE
 */
export interface InvalidSchemaVersion {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidSchemaVersion";
  errorDescription:
    "The requested schema version is not valid for this document type.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
    requestedVersion: unknown;
    currentVersion: unknown;
  };
}

/**
 * Could not loadByName the DocumentType.
 *
 * Log Safety: SAFE
 */
export interface LoadByNameDocumentTypesPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "LoadByNameDocumentTypesPermissionDenied";
  errorDescription: "Could not loadByName the DocumentType.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * Could not loadByNameV2 the DocumentType.
 *
 * Log Safety: SAFE
 */
export interface LoadByNameV2DocumentTypesPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "LoadByNameV2DocumentTypesPermissionDenied";
  errorDescription: "Could not loadByNameV2 the DocumentType.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * Could not loadV2 the DocumentType.
 *
 * Log Safety: SAFE
 */
export interface LoadV2DocumentTypesPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "LoadV2DocumentTypesPermissionDenied";
  errorDescription: "Could not loadV2 the DocumentType.";
  errorInstanceId: string;
  parameters: {};
}

/**
   * The provided document could not be resolved to a namespace or ontology. When namespaceRid is absent,
the document could not be resolved to a namespace; when namespaceRid is present, that namespace could not
be resolved to an ontology.
   *
   * Log Safety: SAFE
   */
export interface NamespaceOrOntologyForDocumentNotFound {
  errorCode: "NOT_FOUND";
  errorName: "NamespaceOrOntologyForDocumentNotFound";
  errorDescription:
    "The provided document could not be resolved to a namespace or ontology. When namespaceRid is absent, the document could not be resolved to a namespace; when namespaceRid is present, that namespace could not be resolved to an ontology.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
    namespaceRid: unknown;
  };
}

/**
   * The provided parent folder could not be resolved to a namespace or ontology. When namespaceRid is absent,
the folder could not be resolved to a namespace; when namespaceRid is present, that namespace could not be
resolved to an ontology.
   *
   * Log Safety: SAFE
   */
export interface NamespaceOrOntologyForFolderNotFound {
  errorCode: "NOT_FOUND";
  errorName: "NamespaceOrOntologyForFolderNotFound";
  errorDescription:
    "The provided parent folder could not be resolved to a namespace or ontology. When namespaceRid is absent, the folder could not be resolved to a namespace; when namespaceRid is present, that namespace could not be resolved to an ontology.";
  errorInstanceId: string;
  parameters: {
    folderRid: unknown;
    namespaceRid: unknown;
  };
}

/**
 * The document has no active published version.
 *
 * Log Safety: SAFE
 */
export interface NoActivePublishedVersion {
  errorCode: "NOT_FOUND";
  errorName: "NoActivePublishedVersion";
  errorDescription: "The document has no active published version.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
  };
}

/**
 * The user does not have permission to publish or delete published versions for the given document.
 *
 * Log Safety: SAFE
 */
export interface PublishedVersionEditPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "PublishedVersionEditPermissionDenied";
  errorDescription:
    "The user does not have permission to publish or delete published versions for the given document.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
  };
}

/**
 * The referenced published version does not exist or has been deleted.
 *
 * Log Safety: SAFE
 */
export interface PublishedVersionNotFound {
  errorCode: "NOT_FOUND";
  errorName: "PublishedVersionNotFound";
  errorDescription:
    "The referenced published version does not exist or has been deleted.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
  };
}

/**
 * Could not recordView the Document.
 *
 * Log Safety: SAFE
 */
export interface RecordDocumentViewPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "RecordDocumentViewPermissionDenied";
  errorDescription: "Could not recordView the Document.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
  };
}

/**
   * Recording a document view is not supported by the document's backing file system. Only artifact-backed
documents track per-user view times; Compass-backed documents do not.
   *
   * Log Safety: SAFE
   */
export interface RecordViewNotSupportedForFileSystem {
  errorCode: "FAILED_PRECONDITION";
  errorName: "RecordViewNotSupportedForFileSystem";
  errorDescription:
    "Recording a document view is not supported by the document's backing file system. Only artifact-backed documents track per-user view times; Compass-backed documents do not.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
    fileSystemType: unknown;
  };
}

/**
 * Could not resolveApplication the Document.
 *
 * Log Safety: SAFE
 */
export interface ResolveApplicationDocumentPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "ResolveApplicationDocumentPermissionDenied";
  errorDescription: "Could not resolveApplication the Document.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
  };
}

/**
   * The server has not completed the migration required to store minor schema versions. Until it does, omitting
schemaMinorVersion is equivalent to 0: document types can be created, and schemas can only be updated with a
major version bump. Retry minor version updates after the migration completes.
   *
   * Log Safety: SAFE
   */
export interface SchemaMinorVersionNotSupported {
  errorCode: "FAILED_PRECONDITION";
  errorName: "SchemaMinorVersionNotSupported";
  errorDescription:
    "The server has not completed the migration required to store minor schema versions. Until it does, omitting schemaMinorVersion is equivalent to 0: document types can be created, and schemas can only be updated with a major version bump. Retry minor version updates after the migration completes.";
  errorInstanceId: string;
  parameters: {
    schemaMinorVersion: unknown;
  };
}

/**
   * The schema update could not be applied because another update was applied concurrently.
Retry the operation with the latest schema version.
   *
   * Log Safety: UNSAFE
   */
export interface SchemaUpdateConflict {
  errorCode: "CONFLICT";
  errorName: "SchemaUpdateConflict";
  errorDescription:
    "The schema update could not be applied because another update was applied concurrently. Retry the operation with the latest schema version.";
  errorInstanceId: string;
  parameters: {
    documentTypeName: unknown;
  };
}

/**
 * Could not search the Document.
 *
 * Log Safety: SAFE
 */
export interface SearchDocumentsPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "SearchDocumentsPermissionDenied";
  errorDescription: "Could not search the Document.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * The user does not have permission to update this document, or the document does not exist.
 *
 * Log Safety: SAFE
 */
export interface UpdateDocumentNotSupported {
  errorCode: "PERMISSION_DENIED";
  errorName: "UpdateDocumentNotSupported";
  errorDescription:
    "The user does not have permission to update this document, or the document does not exist.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
  };
}

/**
 * Could not update the Document.
 *
 * Log Safety: SAFE
 */
export interface UpdateDocumentPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "UpdateDocumentPermissionDenied";
  errorDescription: "Could not update the Document.";
  errorInstanceId: string;
  parameters: {
    documentId: unknown;
  };
}

/**
 * Could not updateSchema the DocumentType.
 *
 * Log Safety: SAFE
 */
export interface UpdateSchemaDocumentTypePermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "UpdateSchemaDocumentTypePermissionDenied";
  errorDescription: "Could not updateSchema the DocumentType.";
  errorInstanceId: string;
  parameters: {};
}
