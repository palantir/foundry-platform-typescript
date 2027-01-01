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
 * Activity event broadcast to all clients after being applied on server.
 *
 * Log Safety: UNSAFE
 */
export type ActivityCollaborativeUpdate =
  | ({ type: "activityDeleted" } & ActivityDeleted)
  | ({ type: "activityCreated" } & ActivityCreated)
  | ({ type: "error" } & ErrorMessage);

/**
   * The event that gets published to PACK channels to update a users activity feed as new events
are added to a particular resource.
   *
   * Log Safety: UNSAFE
   */
export interface ActivityCreated {
  activityEvent: ActivityEvent;
}

/**
   * The event that gets published to PACK channels to update a users activity feed whenever an event
is removed from a particular resource.
   *
   * Log Safety: UNSAFE
   */
export interface ActivityDeleted {
  eventId: EventId;
  aggregationKey?: string;
}

/**
   * A single activity event associated with a particular document. The eventData union
discriminant determines the type of event: platform-defined events (e.g. document create,
rename, security changes) and custom application-defined events.
   *
   * Log Safety: UNSAFE
   */
export interface ActivityEvent {
  eventId: EventId;
  eventData: EventDataUnion;
  isRead: boolean;
  aggregationKey: string;
  createdBy: _Core.CreatedBy;
  createdTime: _Core.CreatedTime;
}

/**
   * An empty type representing all users in the system. Useful for expressing
operations that should be allowed by what is typically the 'Everyone' group,
or for expressing that anyone who satisfies Mandatory security is granted
discretionary access.
   *
   * Log Safety: SAFE
   */
export interface AllPrincipal {}

/**
 * Log Safety: SAFE
 */
export type ClientId = string;

/**
   * PACK clients may support a range of document type schema versions. This allows for schema upgrades while
maintaining cross-client collaboration compatibility.
   *
   * Log Safety: SAFE
   */
export interface ClientSupportedVersionRange {
  minVersion: SchemaVersion;
  maxVersion: SchemaVersion;
}

/**
   * Request to create a Document as a hidden child of a hidden child of a folder or document. The Document inherits its
security from the parent resource and stays in sync as the parent's security changes.
   *
   * Log Safety: UNSAFE
   */
export interface CreateChildDocumentRequestBody {
  name: string;
  description?: string;
  parentResourceRid: _Filesystem.ResourceRid;
  documentTypeName: DocumentTypeName;
}

/**
 * Log Safety: UNSAFE
 */
export interface CreateDocumentAsChildRequest {
  requestBody: CreateChildDocumentRequestBody;
}

/**
   * Request to create a Document whose security is a one-time copy of a source Document's directly-applied
markings. The new Document's security is independent of the source's afterward.
   *
   * Log Safety: UNSAFE
   */
export interface CreateDocumentMatchingSecurityRequestBody {
  name: string;
  description?: string;
  sourceDocumentRid: DocumentRid;
  documentTypeName: DocumentTypeName;
  destinationFolderRid?: _Filesystem.FolderRid;
}

/**
 * Log Safety: UNSAFE
 */
export interface CreateDocumentRequest {
  ontologyRid: string;
  parentFolderRid?: _Filesystem.FolderRid;
  security: DocumentSecurity;
  name: DocumentName;
  description?: string;
  documentTypeName: DocumentTypeName;
}

/**
 * Log Safety: UNSAFE
 */
export interface CreateDocumentTypeRequest {
  parentFolderRid: _Filesystem.FolderRid;
  schema: DocumentTypeSchema;
  version?: SchemaVersion;
  schemaMinorVersion?: SchemaMinorVersion;
  name: DocumentTypeName;
  fileSystemType?: FileSystemType;
}

/**
 * Log Safety: UNSAFE
 */
export interface CreateDocumentV2Request {
  requestBody: CreateDocumentV2RequestBody;
}

/**
 * Request to create a PACK Document.
 *
 * Log Safety: UNSAFE
 */
export interface CreateDocumentV2RequestBody {
  name: string;
  description?: string;
  documentTypeName: DocumentTypeName;
  security: DocumentSecurity;
  parent: DocumentParent;
}

/**
 * Log Safety: UNSAFE
 */
export interface CreateDocumentWithMatchingSecurityRequest {
  requestBody: CreateDocumentMatchingSecurityRequestBody;
}

/**
 * Log Safety: UNSAFE
 */
export interface CreatePublishedVersionRequest {
  requestBody: CreatePublishedVersionRequestBody;
}

/**
 * An optional name and description to attach to the new published version.
 *
 * Log Safety: UNSAFE
 */
export interface CreatePublishedVersionRequestBody {
  name?: string;
  description?: string;
}

/**
 * The newly published version, plus any versions auto-evicted to make room for it.
 *
 * Log Safety: UNSAFE
 */
export interface CreatePublishedVersionResponse {
  publishedVersion: PublishedVersion;
  autoEvictedPublishedVersions: Array<PublishedVersion>;
}

/**
 * Log Safety: UNSAFE
 */
export interface CustomPresenceEvent {
  userId: _Core.UserId;
  clientId: ClientId;
  eventData: any;
  eventType: string;
  schemaVersion?: SchemaVersion;
  isEphemeral?: boolean;
}

/**
   * Deletion method type describing whether the resource was trashed (Compass), archived (Artifacts), or
hard-deleted.
   *
   * Log Safety: SAFE
   */
export type DeletionMethod = "TRASHED" | "ARCHIVED" | "HARD_DELETED";

/**
   * Union of all security principals usable within disjunctive security conditions.
These principals are used to grant additional role access beyond mandatory security.
This includes the special 'all' principal, which grants access to any users who meet mandatory
for a given discretionary role.
   *
   * Log Safety: SAFE
   */
export type DiscretionaryPrincipal =
  | ({ type: "all" } & AllPrincipal)
  | ({ type: "groupId" } & DiscretionaryPrincipalGroupId)
  | ({ type: "userId" } & DiscretionaryPrincipalUserId);

/**
 * Log Safety: SAFE
 */
export interface DiscretionaryPrincipalGroupId {
  groupId: _Core.GroupId;
}

/**
 * Log Safety: SAFE
 */
export interface DiscretionaryPrincipalUserId {
  userId: _Core.UserId;
}

/**
   * Indicates whether a discretionary security update event corresponds to all-principal
permissions or user/group-specific permissions.
   *
   * Log Safety: SAFE
   */
export type DiscretionarySecurityPrincipalType = "ALL_PRINCIPAL" | "USER";

/**
 * Log Safety: UNSAFE
 */
export interface Document {
  id: DocumentRid;
  documentTypeName: DocumentTypeName;
  ontologyRid?: string;
  presenceSupported?: boolean;
  name: DocumentName;
  description?: string;
  parentFolderRid?: _Filesystem.FolderRid;
  security: DocumentSecurity;
  createdBy: _Core.CreatedBy;
  createdTime: _Core.CreatedTime;
  updatedBy: _Core.UpdatedBy;
  updatedTime: _Core.UpdatedTime;
  operations: Array<DocumentOperation>;
  operationalVersion?: SchemaVersion;
  lastViewed?: string;
  indexedFields: Record<IndexedFieldKey, IndexedFieldValue>;
}

/**
   * A request from client to subscribe to a document's activity updates,
required on a subscription request to /documents/{documentId}/activity.
   *
   * Log Safety: SAFE
   */
export interface DocumentActivitySubscriptionRequest {
  clientId: ClientId;
  clientSupportedVersionRange: ClientSupportedVersionRange;
}

/**
 * Log Safety: SAFE
 */
export interface DocumentContentAttribution {
  userId: _Core.UserId;
  timestamp: string;
}

/**
 * Log Safety: SAFE
 */
export interface DocumentContentBoolean {
  value: boolean;
}

/**
 * A container mirroring the document's structure.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentContentContainer {
  path: string;
  kind: DocumentContentContainerKind;
  children: Array<DocumentContentNode>;
}

/**
 * Log Safety: SAFE
 */
export type DocumentContentContainerKind =
  | "DOCUMENT"
  | "COLLECTION"
  | "RECORD"
  | "ARRAY";

/**
 * A datetime value as its raw content string; not parsed or validated.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentContentDatetime {
  value: string;
}

/**
 * Log Safety: SAFE
 */
export interface DocumentContentDouble {
  value: number;
}

/**
 * Log Safety: SAFE
 */
export interface DocumentContentInteger {
  value: string;
}

/**
 * Arbitrary unmanaged JSON passed through verbatim.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentContentJson {
  value: any;
}

/**
 * A typed scalar, reference, text, or unmanaged JSON leaf value.
 *
 * Log Safety: UNSAFE
 */
export type DocumentContentLeaf =
  | ({ type: "reference" } & DocumentContentReference)
  | ({ type: "datetime" } & DocumentContentDatetime)
  | ({ type: "boolean" } & DocumentContentBoolean)
  | ({ type: "string" } & DocumentContentString)
  | ({ type: "double" } & DocumentContentDouble)
  | ({ type: "unmanagedJson" } & DocumentContentJson)
  | ({ type: "integer" } & DocumentContentInteger)
  | ({ type: "text" } & DocumentContentText);

/**
 * A node in the schema-decorated view of a document's content.
 *
 * Log Safety: UNSAFE
 */
export type DocumentContentNode =
  | ({ type: "container" } & DocumentContentContainer)
  | ({ type: "value" } & DocumentContentValue);

/**
 * An external reference and its raw identifier.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentContentReference {
  kind: DocumentContentReferenceKind;
  referenceId: string;
}

/**
 * Log Safety: SAFE
 */
export type DocumentContentReferenceKind =
  | "DOCUMENT"
  | "OBJECT"
  | "USER"
  | "MEDIA"
  | "RESOURCE";

/**
 * A page of a PACK Document's edit history, ordered most recent to oldest.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentContentsPage {
  states: Array<DocumentContentState>;
  nextRevisionId?: RevisionId;
}

/**
 * A single history event containing the schema-decorated top-level records changed by one operation.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentContentState {
  revisionId: RevisionId;
  attribution: DocumentContentAttribution;
  records: Array<DocumentContentNode>;
  violations: Array<DocumentContentViolation>;
  schemaVersion: SchemaVersion;
  schemaMinorVersion: SchemaMinorVersion;
}

/**
 * Log Safety: UNSAFE
 */
export interface DocumentContentString {
  value: string;
}

/**
 * Rich text content flattened to plain text; formatting is dropped.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentContentText {
  plainText: string;
}

/**
 * A typed leaf node.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentContentValue {
  path: string;
  value: DocumentContentLeaf;
}

/**
 * A structural schema violation in a document's content.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentContentViolation {
  kind: DocumentContentViolationKind;
  path: string;
  message: string;
}

/**
 * Log Safety: SAFE
 */
export type DocumentContentViolationKind =
  | "MISSING_REQUIRED_FIELD"
  | "UNKNOWN_FIELD"
  | "TYPE_MISMATCH"
  | "UNSUPPORTED";

/**
 * Activity event data emitted when a document is created.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentCreateEventData {
  initialMandatorySecurity: DocumentMandatorySecurity;
  name: string;
}

/**
 * Versioned event data for custom application-defined activity events.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentCustomEventData {
  eventType: string;
  data: any;
  version?: number;
  schemaVersion?: number;
}

/**
   * Update broadcast to all clients upon document deletion. Attempting to resubscribe to this document after
deletion will fail with permission denied.
   *
   * Log Safety: SAFE
   */
export interface DocumentDeletionUpdate {
  deletionMethod: DeletionMethod;
}

/**
 * Activity event data emitted when a document's description is updated.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentDescriptionUpdateEventData {
  newDescription: string;
  isInitial: boolean;
}

/**
 * Log Safety: SAFE
 */
export interface DocumentDiscretionarySecurity {
  owners: Array<DiscretionaryPrincipal>;
  editors: Array<DiscretionaryPrincipal>;
  viewers: Array<DiscretionaryPrincipal>;
}

/**
   * Activity event data emitted when a document's discretionary security is updated.
A single user action that updates both all-principal and user/group-specific permissions
will trigger two separate events, one for each principal type.
   *
   * Log Safety: SAFE
   */
export interface DocumentDiscretionarySecurityUpdateEventData {
  principalType: DiscretionarySecurityPrincipalType;
  previousDiscretionarySecurity?: DocumentDiscretionarySecurity;
  newDiscretionarySecurity: DocumentDiscretionarySecurity;
}

/**
 * Log Safety: UNSAFE
 */
export interface DocumentEditDescription {
  eventData: DocumentCustomEventData;
  eventType?: string;
}

/**
 * Log Safety: UNSAFE
 */
export interface DocumentMandatorySecurity {
  classification: Array<MarkingPrincipal>;
  markings: Array<MarkingId>;
}

/**
   * Activity event data emitted when a document's mandatory security (classification and markings)
is updated.
   *
   * Log Safety: UNSAFE
   */
export interface DocumentMandatorySecurityUpdateEventData {
  newClassification: Array<MarkingPrincipal>;
  newMarkings: Array<MarkingId>;
}

/**
   * A websocket type sent over the document metadata channel when a metadata field has changed. The client
should reload the Document to retrieve the updated metadata values.
   *
   * Log Safety: SAFE
   */
export interface DocumentMetadataUpdate {
  mandatorySecurityChanged: boolean;
  discretionarySecurityChanged: boolean;
  deleted: boolean;
}

/**
 * Log Safety: UNSAFE
 */
export type DocumentName = LooselyBrandedString<"DocumentName">;

/**
   * An operation that the requesting user is permitted to perform on a document, based on the
document's security settings and the user's principals.
   *
   * Log Safety: SAFE
   */
export type DocumentOperation = "VIEW" | "EDIT" | "OWN" | "DELETE";

/**
   * The Gatekeeper parent the new Document is created under, also used with the documentTypeName to locate the
associated Document Type instance. The populated variant must match the file system required by that Document
Type: parentFolder for Compass-backed types, namespace for Artifact-backed types.
   *
   * Log Safety: SAFE
   */
export type DocumentParent =
  | ({ type: "parentFolder" } & DocumentParentFolder)
  | ({ type: "namespace" } & DocumentParentNamespace);

/**
 * A Compass folder parent for the new Document.
 *
 * Log Safety: SAFE
 */
export interface DocumentParentFolder {
  folderRid: _Filesystem.FolderRid;
}

/**
 * An Artifact's parent namespace for the new Document.
 *
 * Log Safety: SAFE
 */
export interface DocumentParentNamespace {
  namespaceRid: NamespaceRid;
}

/**
   * Sent when a user's presence changes on a document. That is, sent when a user opens or closes the document.
Note that just because a user is not present on a particular document does not mean that they are overall
"offline" -- they may have other documents or non-document applications open in the platform.
   *
   * Log Safety: SAFE
   */
export interface DocumentPresenceChangeEvent {
  userId: _Core.UserId;
  status: UserPresence;
}

/**
   * A request from client to subscribe to a document's presence updates,
required on a subscription request to /documents/{documentId}/presence.
   *
   * Log Safety: SAFE
   */
export interface DocumentPresenceSubscriptionRequest {
  clientId: ClientId;
  clientSupportedVersionRange: ClientSupportedVersionRange;
}

/**
 * Update sent by client to apply to internal Y.Doc on server.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentPublishMessage {
  yjsUpdate: YjsUpdate;
  editId: EditId;
  clientId: ClientId;
  clientSupportedVersionRange: ClientSupportedVersionRange;
  documentUpdateSchemaVersion?: SchemaVersion;
  description?: DocumentEditDescription;
}

/**
 * Activity event data emitted when a document is renamed.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentRenameEventData {
  previousName: string;
  newName: string;
}

/**
 * Identifier for an PACK Document.
 *
 * Log Safety: SAFE
 */
export type DocumentRid = LooselyBrandedString<"DocumentRid">;

/**
 * Filter criteria for document search.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentSearchQuery {
  documentName?: string;
  where?: IndexedFieldFilter;
}

/**
 * Request body for searching documents.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentSearchRequest {
  ontologyRid?: string;
  query?: DocumentSearchQuery;
  orderBy?: DocumentSort;
  pageSize?: _Core.PageSize;
  pageToken?: PageToken;
}

/**
 * Log Safety: UNSAFE
 */
export interface DocumentSearchResponse {
  data: Array<Document>;
  nextPageToken?: PageToken;
}

/**
 * Log Safety: UNSAFE
 */
export interface DocumentSecurity {
  mandatory: DocumentMandatorySecurity;
  discretionary: DocumentDiscretionarySecurity;
}

/**
 * Sorting specification for document search.
 *
 * Log Safety: SAFE
 */
export interface DocumentSort {
  field: DocumentSortField;
  direction: _Core.OrderByDirection;
}

/**
 * The field to sort documents by.
 *
 * Log Safety: SAFE
 */
export type DocumentSortField =
  | "NAME"
  | "CREATED_TIME"
  | "LAST_MODIFIED_TIME"
  | "LAST_VIEW_TIME";

/**
 * The storage backend for a document type's schema.
 *
 * Log Safety: UNSAFE
 */
export type DocumentStorageType = { type: "yjs" } & YjsSchema;

/**
 * Log Safety: UNSAFE
 */
export interface DocumentType {
  rid: DocumentTypeRid;
  name: DocumentTypeName;
  operationalVersion?: SchemaVersion;
  fileSystemType?: FileSystemType;
  owningApplicationId?: string;
}

/**
   * First-party document type definition loaded from a published asset. Used by products that ship
document-type schemas as part of their deployment.
   *
   * Log Safety: UNSAFE
   */
export interface DocumentTypeAsset {
  comment?: string;
  documentTypeName: DocumentTypeName;
  documentStorageType: DocumentStorageType;
  fileSystemType: FileSystemType;
  schemaVersion: SchemaVersion;
  schemaMinorVersion?: SchemaMinorVersion;
  owningApplicationId?: string;
  forceOverwrite?: boolean;
}

/**
   * The configured name for a DocumentType. This is unique within an ontology but not
globally unique.
   *
   * Log Safety: UNSAFE
   */
export type DocumentTypeName = LooselyBrandedString<"DocumentTypeName">;

/**
 * Identifies a document type: DocumentTypeRid for third-party or a DocumentTypeName for first-party.
 *
 * Log Safety: UNSAFE
 */
export type DocumentTypeReference =
  | ({ type: "name" } & DocumentTypeReferenceName)
  | ({ type: "rid" } & DocumentTypeReferenceRid);

/**
 * Log Safety: UNSAFE
 */
export interface DocumentTypeReferenceName {
  name: DocumentTypeName;
}

/**
 * Log Safety: SAFE
 */
export interface DocumentTypeReferenceRid {
  rid: DocumentTypeRid;
}

/**
 * Identifier for an PACK Document Type.
 *
 * Log Safety: SAFE
 */
export type DocumentTypeRid = LooselyBrandedString<"DocumentTypeRid">;

/**
 * The schema definition for a real-time document type.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentTypeSchema {
  primaryModelKeys: Array<ModelTypeKey>;
  models: Record<ModelTypeKey, ModelDef>;
}

/**
 * Log Safety: UNSAFE
 */
export interface DocumentTypeV2 {
  reference: DocumentTypeReference;
  name: DocumentTypeName;
  operationalVersion?: SchemaVersion;
  fileSystemType: FileSystemType;
  owningApplicationId?: string;
}

/**
 * Update broadcast to all clients after being applied on server.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentUpdate {
  update?: YjsUpdate;
  clientId: ClientId;
  clientSupportedVersionRange: ClientSupportedVersionRange;
  updateSchemaVersion?: SchemaVersion;
  revisionId: RevisionId;
  baseRevisionId: RevisionId;
  editIds: Array<EditId>;
}

/**
 * Union type to allow broadcasting different collaborative message types.
 *
 * Log Safety: UNSAFE
 */
export type DocumentUpdateMessage =
  | ({ type: "deletion" } & DocumentDeletionUpdate)
  | ({ type: "update" } & DocumentUpdate)
  | ({ type: "error" } & ErrorMessage);

/**
   * A request from client to subscribe to a document's collaborative updates,
required on a subscription request to /documents/{documentId}/updates
   *
   * Log Safety: SAFE
   */
export interface DocumentUpdateSubscriptionRequest {
  clientId: ClientId;
  clientSupportedVersionRange: ClientSupportedVersionRange;
  lastRevisionId?: RevisionId;
}

/**
 * Log Safety: UNSAFE
 */
export type DoubleValue = number;

/**
 * A unique identifier for an edit to an AppKit Document.
 *
 * Log Safety: SAFE
 */
export type EditId = LooselyBrandedString<"EditId">;

/**
 * Log Safety: SAFE
 */
export type ErrorCode =
  | "INTERNAL_ERROR"
  | "REVISION_TOO_OLD"
  | "CLIENT_VERSION_TOO_LOW"
  | "DOCUMENT_TYPE_OPERATIONAL_VERSION_BUMPED";

/**
   * Message sent to clients when an error occurs. The subscription may not remain in a valid state after this
message and should be reopened.
   *
   * Log Safety: SAFE
   */
export interface ErrorMessage {
  code: ErrorCode;
  errorInstanceId: string;
  args: Record<string, string>;
}

/**
   * Union of all activity event data types. Platform-defined events have typed
data, while custom application-defined events use a versioned generic payload.
   *
   * Log Safety: UNSAFE
   */
export type EventDataUnion =
  | ({ type: "documentCustomEvent" } & DocumentCustomEventData)
  | ({ type: "publishedVersionCreate" } & PublishedVersionCreateEventData)
  | ({ type: "publishedVersionDelete" } & PublishedVersionDeleteEventData)
  | ({ type: "documentCreate" } & DocumentCreateEventData)
  | ({
    type: "documentMandatorySecurityUpdate";
  } & DocumentMandatorySecurityUpdateEventData)
  | ({ type: "documentRename" } & DocumentRenameEventData)
  | ({
    type: "documentDiscretionarySecurityUpdate";
  } & DocumentDiscretionarySecurityUpdateEventData)
  | ({
    type: "documentDescriptionUpdate";
  } & DocumentDescriptionUpdateEventData);

/**
 * A unique identifier for this activity event.
 *
 * Log Safety: UNSAFE
 */
export type EventId = LooselyBrandedString<"EventId">;

/**
 * A field definition within a record.
 *
 * Log Safety: UNSAFE
 */
export interface FieldDef {
  key: FieldKey;
  name: string;
  description?: string;
  isOptional?: boolean;
  indexed?: boolean;
  metadata: SchemaMetadata;
  fieldType: FieldTypeUnion;
}

/**
   * A key identifying a field within a model. Keys starting with __ are reserved; adding a field whose key
starts with __ fails schema validation with RESERVED_FIELD_NAME.
   *
   * Log Safety: UNSAFE
   */
export type FieldKey = LooselyBrandedString<"FieldKey">;

/**
 * An array type with null value handling.
 *
 * Log Safety: UNSAFE
 */
export interface FieldTypeArray {
  allowNullValue: boolean;
  value: FieldValueType;
}

/**
 * A map type with key and value definitions.
 *
 * Log Safety: UNSAFE
 */
export interface FieldTypeMap {
  allowNullValue: boolean;
  key: FieldValueType;
  value: FieldValueType;
}

/**
   * An ordered collection of unique values, such as record IDs. Unlike an array, concurrent inserts, removals, and
moves merge without losing edits. The value type must be string; other value types fail schema validation
with UNSUPPORTED_FIELD_TYPE. Document contents return an ordered set as an ARRAY container with its
values in order.
   *
   * Log Safety: UNSAFE
   */
export interface FieldTypeOrderedSet {
  allowNullValue: boolean;
  value: FieldValueType;
}

/**
 * A set type with null value handling.
 *
 * Log Safety: UNSAFE
 */
export interface FieldTypeSet {
  allowNullValue: boolean;
  value: FieldValueType;
}

/**
 * The type of a field, which can be a collection, map, or value.
 *
 * Log Safety: UNSAFE
 */
export type FieldTypeUnion =
  | ({ type: "set" } & FieldTypeSet)
  | ({ type: "array" } & FieldTypeArray)
  | ({ type: "orderedSet" } & FieldTypeOrderedSet)
  | ({ type: "map" } & FieldTypeMap)
  | ({ type: "value" } & FieldValueType);

/**
 * A boolean field value with optional default.
 *
 * Log Safety: SAFE
 */
export interface FieldValueBoolean {
  defaultValue?: boolean;
}

/**
 * A datetime field value.
 *
 * Log Safety: UNSAFE
 */
export interface FieldValueDatetime {
  value: any;
}

/**
 * A reference to another document.
 *
 * Log Safety: SAFE
 */
export interface FieldValueDocumentRef {
  documentTypeRids: Array<DocumentTypeRid>;
}

/**
 * A double field value with optional constraints and default.
 *
 * Log Safety: UNSAFE
 */
export interface FieldValueDouble {
  defaultValue?: DoubleValue;
  minValue?: DoubleValue;
  maxValue?: DoubleValue;
}

/**
 * An integer field value with optional constraints and default.
 *
 * Log Safety: UNSAFE
 */
export interface FieldValueInteger {
  defaultValue?: IntegerValue;
  minValue?: IntegerValue;
  maxValue?: IntegerValue;
}

/**
 * A reference to media content.
 *
 * Log Safety: UNSAFE
 */
export interface FieldValueMediaRef {
  value: any;
}

/**
 * A reference to another model within the schema.
 *
 * Log Safety: UNSAFE
 */
export interface FieldValueModelRef {
  modelTypes: Array<ModelTypeKey>;
}

/**
 * A reference to an ontology object or interface.
 *
 * Log Safety: SAFE
 */
export interface FieldValueObjectRef {
  interfaceTypeRids: Array<InterfaceTypeRid>;
  objectTypeRids: Array<ObjectTypeRid>;
}

/**
   * A reference to an arbitrary platform resource, held as a RID. Unlike docRef (which references another PACK
document) or object (which references an ontology object), the reference is not restricted to a single type
of resource, so the value is only constrained to being a RID.
Optionally constrained to a list of specific resource RIDs; an empty list permits any resource. Note that
this enumerates individual resources, whereas docRef and object constrain by type.
   *
   * Log Safety: UNSAFE
   */
export interface FieldValueResourceIdentifierRef {
  resourceRids: Array<_Filesystem.ResourceRid>;
}

/**
   * Deprecated: use the resourceIdentifierRef variant instead.
A reference to an arbitrary platform resource, held as a RID. Unlike docRef (which references another PACK
document) or object (which references an ontology object), the reference is not restricted to a single type
of resource, so the value is only constrained to being a RID.
Optionally constrained to a list of specific resource RIDs; an empty list permits any resource. Note that
this enumerates individual resources, whereas docRef and object constrain by type.
   *
   * Log Safety: UNSAFE
   */
export interface FieldValueResourceRef {
  resourceRids: Array<_Filesystem.ResourceRid>;
}

/**
 * A string field value with optional constraints and default.
 *
 * Log Safety: UNSAFE
 */
export interface FieldValueString {
  defaultValue?: string;
  minLength?: TextLength;
  maxLength?: TextLength;
}

/**
   * A text field value with optional constraints and default.
Text should be used over string values for word-editor style complex text.
   *
   * Log Safety: UNSAFE
   */
export interface FieldValueText {
  defaultValue?: string;
  minLength?: TextLength;
  maxLength?: TextLength;
}

/**
 * The field value type for a field definition.
 *
 * Log Safety: UNSAFE
 */
export interface FieldValueType {
  valueType: FieldValueUnion;
}

/**
 * The possible value types for a field.
 *
 * Log Safety: UNSAFE
 */
export type FieldValueUnion =
  | ({ type: "mediaRef" } & FieldValueMediaRef)
  | ({ type: "string" } & FieldValueString)
  | ({ type: "double" } & FieldValueDouble)
  | ({ type: "unmanagedJson" } & FieldValueUnmanagedJson)
  | ({ type: "integer" } & FieldValueInteger)
  | ({ type: "modelRef" } & FieldValueModelRef)
  | ({ type: "resourceRef" } & FieldValueResourceRef)
  | ({ type: "datetime" } & FieldValueDatetime)
  | ({ type: "userRef" } & FieldValueUserRef)
  | ({ type: "boolean" } & FieldValueBoolean)
  | ({ type: "docRef" } & FieldValueDocumentRef)
  | ({ type: "resourceIdentifierRef" } & FieldValueResourceIdentifierRef)
  | ({ type: "text" } & FieldValueText)
  | ({ type: "object" } & FieldValueObjectRef);

/**
 * An unmanaged JSON field value.
 *
 * Log Safety: SAFE
 */
export interface FieldValueUnmanagedJson {}

/**
 * A reference to a user.
 *
 * Log Safety: SAFE
 */
export interface FieldValueUserRef {}

/**
   * The file system backing storage for documents of this type. Documents can currently be stored in
Gotham Artifacts or in Compass.
   *
   * Log Safety: SAFE
   */
export type FileSystemType = "ARTIFACTS" | "COMPASS";

/**
 * The unique resource identifier (RID) of a Folder.
 *
 * Log Safety: SAFE
 */
export type FolderRid = LooselyBrandedString<"FolderRid">;

/**
 * Log Safety: UNSAFE
 */
export interface GetDocumentContentsRequest {
  requestBody: GetDocumentContentsRequestBody;
}

/**
 * Request body for a debug endpoint used to verify that backend-persisted contents match the expected frontend state.
 *
 * Log Safety: UNSAFE
 */
export interface GetDocumentContentsRequestBody {
  revisionId?: RevisionId;
  revisionRange?: number;
  schemaVersion?: SchemaVersion;
  schemaMinorVersion?: SchemaMinorVersion;
  modelKey?: ModelTypeKey;
}

/**
 * Log Safety: SAFE
 */
export interface GetDocumentsBatchRequestElement {
  documentId: DocumentRid;
}

/**
 * Log Safety: UNSAFE
 */
export interface GetDocumentsBatchResponse {
  data: Record<DocumentRid, Document>;
}

/**
 * Log Safety: UNSAFE
 */
export interface GetOperationalVersionDocumentTypeRequest {
  documentTypeName: DocumentTypeName;
  ontologyRid: string;
}

/**
 * Response containing the operational version for a document type.
 *
 * Log Safety: SAFE
 */
export interface GetOperationalVersionResponse {
  operationalVersion?: SchemaVersion;
}

/**
 * A Foundry Group ID.
 *
 * Log Safety: SAFE
 */
export type GroupId = string;

/**
 * Matches documents that satisfy every nested filter.
 *
 * Log Safety: UNSAFE
 */
export interface IndexedFieldAndFilter {
  filters: Array<IndexedFieldFilter>;
}

/**
 * Matches documents where the indexed field equals the value.
 *
 * Log Safety: UNSAFE
 */
export interface IndexedFieldEqFilter {
  field: IndexedFieldKey;
  value: IndexedFieldValue;
}

/**
 * Matches documents that have any value for the indexed field.
 *
 * Log Safety: UNSAFE
 */
export interface IndexedFieldExistsFilter {
  field: IndexedFieldKey;
}

/**
   * A filter over a document's indexed field values. Combine the leaf filters (eq, in, exists) with and, or, and
not to build up a query. Values are strings. A filter can have at most 300 terms, nest at most 20 levels deep,
and its and, or, and in lists must not be empty.
   *
   * Log Safety: UNSAFE
   */
export type IndexedFieldFilter =
  | ({ type: "not" } & IndexedFieldNotFilter)
  | ({ type: "or" } & IndexedFieldOrFilter)
  | ({ type: "in" } & IndexedFieldInFilter)
  | ({ type: "and" } & IndexedFieldAndFilter)
  | ({ type: "exists" } & IndexedFieldExistsFilter)
  | ({ type: "eq" } & IndexedFieldEqFilter);

/**
 * Matches documents where the indexed field equals one of the values.
 *
 * Log Safety: UNSAFE
 */
export interface IndexedFieldInFilter {
  field: IndexedFieldKey;
  values: Array<IndexedFieldValue>;
}

/**
 * A key identifying an indexed field. Unique across the schema's models.
 *
 * Log Safety: UNSAFE
 */
export type IndexedFieldKey = LooselyBrandedString<"IndexedFieldKey">;

/**
 * Matches documents that do not satisfy the nested filter.
 *
 * Log Safety: UNSAFE
 */
export interface IndexedFieldNotFilter {
  filter: IndexedFieldFilter;
}

/**
 * Matches documents that satisfy at least one nested filter.
 *
 * Log Safety: UNSAFE
 */
export interface IndexedFieldOrFilter {
  filters: Array<IndexedFieldFilter>;
}

/**
 * The value of an indexed field.
 *
 * Log Safety: UNSAFE
 */
export type IndexedFieldValue = LooselyBrandedString<"IndexedFieldValue">;

/**
 * Log Safety: UNSAFE
 */
export type IntegerValue = number;

/**
 * Identifier for an ontology interface type.
 *
 * Log Safety: SAFE
 */
export type InterfaceTypeRid = LooselyBrandedString<"InterfaceTypeRid">;

/**
 * Log Safety: UNSAFE
 */
export interface ListPublishedVersionsResponse {
  data: Array<PublishedVersion>;
}

/**
 * Log Safety: UNSAFE
 */
export interface LoadByNameDocumentTypesRequest {
  documentTypeName: DocumentTypeName;
  ontologyRid: string;
}

/**
 * Log Safety: UNSAFE
 */
export interface LoadByNameV2DocumentTypesRequest {
  documentTypeName: DocumentTypeName;
  ontologyRid: string;
}

/**
 * Log Safety: UNSAFE
 */
export interface LoadV2DocumentTypesRequest {
  documentTypeReference: DocumentTypeReference;
}

/**
 * A UUID representing a Mandatory Marking.
 *
 * Log Safety: SAFE
 */
export type MarkingId = string;

/**
 * A portion marking used by CBAC (Classification based access control).
 *
 * Log Safety: UNSAFE
 */
export type MarkingPrincipal = LooselyBrandedString<"MarkingPrincipal">;

/**
 * A model definition, either a record or a union.
 *
 * Log Safety: UNSAFE
 */
export type ModelDef =
  | ({ type: "record" } & RecordDef)
  | ({ type: "union" } & UnionDef);

/**
 * A key identifying a model type within the schema.
 *
 * Log Safety: UNSAFE
 */
export type ModelTypeKey = LooselyBrandedString<"ModelTypeKey">;

/**
 * Identifier for a namespace.
 *
 * Log Safety: SAFE
 */
export type NamespaceRid = LooselyBrandedString<"NamespaceRid">;

/**
 * Identifier for an ontology object type.
 *
 * Log Safety: SAFE
 */
export type ObjectTypeRid = LooselyBrandedString<"ObjectTypeRid">;

/**
   * The page token indicates where to start paging on. This should be omitted from the first page's request.
To fetch the next page, clients should take the value from the nextPageToken field of the previous response
and use it to populate the pageToken field of the next request.
api-gateway's Core.PageToken is an immutable @Unsafe String, which is incompatible with PACK Document search.
This is a PACK API specific PageToken that is @Safe.
   *
   * Log Safety: SAFE
   */
export type PageToken = LooselyBrandedString<"PageToken">;

/**
 * Log Safety: UNSAFE
 */
export type PresenceCollaborativeUpdate =
  | ({ type: "presenceChangeEvent" } & DocumentPresenceChangeEvent)
  | ({ type: "customPresenceEvent" } & CustomPresenceEvent)
  | ({ type: "error" } & ErrorMessage);

/**
 * Log Safety: UNSAFE
 */
export interface PresencePublishMessage {
  schemaVersion?: SchemaVersion;
  messageType: PresencePublishMessageType;
  clientSupportedVersionRange: ClientSupportedVersionRange;
}

/**
 * Log Safety: UNSAFE
 */
export type PresencePublishMessageType = {
  type: "custom";
} & CustomPresenceEvent;

/**
 * Log Safety: UNSAFE
 */
export interface PublishedVersion {
  ref: PublishedVersionRef;
  name?: string;
  description?: string;
  createdAt: PublishedVersionCreatedAt;
  createdBy?: _Core.UserId;
  documentSchemaVersion: SchemaVersion;
  documentSchemaMinorVersion: SchemaMinorVersion;
}

/**
 * Log Safety: SAFE
 */
export type PublishedVersionCreatedAt = string;

/**
   * Activity event data emitted when a published version of a document is created. Not emitted for repeat
publishes, concurrent winners, or auto-eviction.
   *
   * Log Safety: UNSAFE
   */
export interface PublishedVersionCreateEventData {
  ref: PublishedVersionRef;
  name?: string;
  description?: string;
  documentSchemaVersion: SchemaVersion;
  documentSchemaMinorVersion: SchemaMinorVersion;
}

/**
   * Activity event data emitted when a published version of a document is deleted. Not emitted for
auto-eviction. Schema versions are omitted because deletion removes the frozen snapshot.
   *
   * Log Safety: UNSAFE
   */
export interface PublishedVersionDeleteEventData {
  ref: PublishedVersionRef;
  name?: string;
  description?: string;
}

/**
 * Server-generated identifier for a published Document version. Treat it as opaque and return it unchanged.
 *
 * Log Safety: SAFE
 */
export type PublishedVersionRef = LooselyBrandedString<"PublishedVersionRef">;

/**
 * A record model definition with named fields.
 *
 * Log Safety: UNSAFE
 */
export interface RecordDef {
  key: ModelTypeKey;
  name: string;
  description?: string;
  fields: Array<FieldDef>;
}

/**
 * Response for recording a document view.
 *
 * Log Safety: SAFE
 */
export interface RecordDocumentViewResponse {
  lastViewed: string;
  previousLastViewed?: string;
}

/**
 * The application that owns a PACK Document, resolved via the document's type metadata.
 *
 * Log Safety: UNSAFE
 */
export interface ResolveDocumentApplicationResponse {
  owningApplicationId?: string;
}

/**
 * A unique incrementing identifier that represents the order of edits applied by the server.
 *
 * Log Safety: SAFE
 */
export type RevisionId = string;

/**
 * Metadata about when a schema element was added or deprecated.
 *
 * Log Safety: UNSAFE
 */
export interface SchemaMetadata {
  addedInVersion: SchemaVersion;
  addedInMinorVersion?: SchemaMinorVersion;
  deprecatedFromVersion?: SchemaVersion;
  deprecatedFromMinorVersion?: SchemaMinorVersion;
  deprecatedMessage?: string;
}

/**
   * The minor version of a document type schema, incremented for additive, backwards-compatible changes
within a given SchemaVersion.
   *
   * Log Safety: SAFE
   */
export type SchemaMinorVersion = number;

/**
 * A failed schema validation result containing the list of violations.
 *
 * Log Safety: UNSAFE
 */
export interface SchemaValidationFailure {
  violations: Array<SchemaViolation>;
}

/**
   * The major version of a document type schema. Bump this for changes that require all clients to upgrade
before writing the new fields. For additive, backwards-compatible changes within a major version, bump
SchemaMinorVersion instead. The operational version tracks major versions only.
   *
   * Log Safety: SAFE
   */
export type SchemaVersion = number;

/**
 * A single schema validation violation.
 *
 * Log Safety: UNSAFE
 */
export interface SchemaViolation {
  fieldPath: string;
  message: string;
  violationType: SchemaViolationType;
}

/**
   * The type of schema validation violation.
INDEXED_FIELD_LIMIT_EXCEEDED: The schema marks more than 98 fields as indexed.
INDEXED_FIELD_TYPE_INVALID: An indexed field is not a string field or a document, object, user, or resource
identifier reference field.
INDEXED_FIELD_KEY_RESERVED: An indexed field uses a reserved key.
INDEXED_FIELD_KEY_DUPLICATE: More than one indexed field across the schema's models uses the same key.
INDEXED_FIELD_MODEL_NOT_PRIMARY: An indexed field is on a model that is not a primary model; only fields on
primary models can be indexed.
UNSUPPORTED_FIELD_TYPE: A new field uses an unsupported type, such as an ordered set whose value type is not
string.
RESERVED_FIELD_NAME: A new field's key starts with the reserved prefix __.
   *
   * Log Safety: SAFE
   */
export type SchemaViolationType =
  | "FIELD_ADDED_WITH_INCORRECT_VERSION"
  | "FIELD_REMOVED"
  | "RECORD_REMOVED"
  | "UNION_VARIANT_MODIFICATION"
  | "UNION_REMOVED"
  | "INCORRECT_VERSION"
  | "ADDED_WITH_DEPRECATION"
  | "UNDEPRECATION_NOT_ALLOWED"
  | "FIELD_MODIFIED"
  | "INDEXED_FIELD_LIMIT_EXCEEDED"
  | "INDEXED_FIELD_TYPE_INVALID"
  | "INDEXED_FIELD_KEY_RESERVED"
  | "INDEXED_FIELD_KEY_DUPLICATE"
  | "INDEXED_FIELD_MODEL_NOT_PRIMARY"
  | "UNSUPPORTED_FIELD_TYPE"
  | "RESERVED_FIELD_NAME";

/**
 * Log Safety: UNSAFE
 */
export interface SearchDocumentsRequest {
  documentTypeName: DocumentTypeName;
  requestBody: DocumentSearchRequest;
}

/**
 * Log Safety: SAFE
 */
export type TextLength = number;

/**
 * A union model definition with variants.
 *
 * Log Safety: UNSAFE
 */
export interface UnionDef {
  key: ModelTypeKey;
  discriminant: FieldKey;
  name: string;
  description?: string;
  variants: Record<UnionVariantKey, ModelTypeKey>;
  metadata: SchemaMetadata;
  variantMetadata?: Record<UnionVariantKey, SchemaMetadata>;
}

/**
 * A key identifying a variant within a union.
 *
 * Log Safety: UNSAFE
 */
export type UnionVariantKey = LooselyBrandedString<"UnionVariantKey">;

/**
 * Request to update document metadata (name, description, and/or security).
 *
 * Log Safety: UNSAFE
 */
export interface UpdateDocumentMetadataRequest {
  name?: string;
  description?: string;
  security?: DocumentSecurity;
}

/**
 * Log Safety: UNSAFE
 */
export interface UpdateDocumentRequest {
  requestBody: UpdateDocumentMetadataRequest;
}

/**
 * Log Safety: UNSAFE
 */
export interface UpdateSchemaDocumentTypeRequest {
  documentTypeName: DocumentTypeName;
  requestBody: UpdateSchemaRequestBody;
}

/**
 * Request to update a document type's schema.
 *
 * Log Safety: UNSAFE
 */
export interface UpdateSchemaRequestBody {
  ontologyRid: string;
  schema: DocumentTypeSchema;
  version: SchemaVersion;
  schemaMinorVersion?: SchemaMinorVersion;
  forceOverwrite?: boolean;
}

/**
 * The result of an update schema request.
 *
 * Log Safety: UNSAFE
 */
export type UpdateSchemaResponse =
  | ({ type: "success" } & UpdateSchemaSuccess)
  | ({ type: "validationFailure" } & SchemaValidationFailure);

/**
 * A successful schema update result.
 *
 * Log Safety: SAFE
 */
export interface UpdateSchemaSuccess {
  version: SchemaVersion;
  schemaMinorVersion: SchemaMinorVersion;
}

/**
 * A Foundry User ID.
 *
 * Log Safety: SAFE
 */
export type UserId = string;

/**
 * A user's presence on a document
 *
 * Log Safety: SAFE
 */
export type UserPresence = "PRESENT" | "NOT_PRESENT";

/**
   * Yjs-backed schema storage. If schema is empty, the schema for this document type could not be
found — this can happen for older document types that never persisted their schema; use the
updateSchema endpoint to populate it.
   *
   * Log Safety: UNSAFE
   */
export interface YjsSchema {
  schema?: DocumentTypeSchema;
}

/**
 * Log Safety: UNSAFE
 */
export interface YjsUpdate {
  data: any;
}
