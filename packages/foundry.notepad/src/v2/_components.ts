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
import type * as _Ontologies from "@osdk/foundry.ontologies/v2";

export type LooselyBrandedString<T extends string> = string & {
  __LOOSE_BRAND?: T;
};

/**
 * Log Safety: SAFE
 */
export type Alignment = "LEFT" | "CENTER" | "RIGHT";

/**
 * Log Safety: UNSAFE
 */
export type Block =
  | ({ type: "objectCard" } & ObjectCard)
  | ({ type: "objectPropertyMarkdown" } & ObjectPropertyMarkdown)
  | ({ type: "placeholder" } & Placeholder)
  | ({ type: "text" } & TextBlock)
  | ({ type: "list" } & List)
  | ({ type: "objectPropertyMedia" } & ObjectPropertyMedia);

/**
   * The height of a resizable block in pixels. Must be greater than 10 and at most 10,000.
Validation rules:

must be greater than 10.0
must be less than or equal to 10000.0
   *
   * Log Safety: SAFE
   */
export type BlockHeight = number;

/**
 * The size of a resizable block.
 *
 * Log Safety: SAFE
 */
export interface BlockSize {
  height: BlockHeight;
  width: BlockWidth;
}

/**
   * The width of a resizable block in pixels. Must be greater than 10 and at most 2,000.
Validation rules:

must be greater than 10.0
must be less than or equal to 2000.0
   *
   * Log Safety: SAFE
   */
export type BlockWidth = number;

/**
   * A color value, such as a hexadecimal color ("#RRGGBB"), an RGB color ("rgb(255,0,0)"), or a named color
("red").
   *
   * Log Safety: UNSAFE
   */
export type Color = LooselyBrandedString<"Color">;

/**
 * Log Safety: UNSAFE
 */
export interface CreateDocumentRequest {
  parentFolderRid: FolderRid;
  documentName?: string;
  content?: DocumentContent;
}

/**
 * Log Safety: SAFE
 */
export interface CreateExportJobRequest {
  exportJobSource: ExportJobSource;
  exportJobTarget: ExportJobTarget;
}

/**
 * Log Safety: SAFE
 */
export interface Document {
  rid: DocumentRid;
}

/**
 * The main body content of a Document.
 *
 * Log Safety: UNSAFE
 */
export interface DocumentContent {
  children: Array<Block>;
}

/**
 * The unique identifier for a Document
 *
 * Log Safety: SAFE
 */
export type DocumentRid = LooselyBrandedString<"DocumentRid">;

/**
 * Log Safety: UNSAFE
 */
export interface ExportJob {
  rid: ExportJobRid;
  status: ExportJobStatus;
}

/**
 * Log Safety: SAFE
 */
export interface ExportJobDocumentSource {
  documentRid: DocumentRid;
}

/**
 * The export job failed
 *
 * Log Safety: UNSAFE
 */
export interface ExportJobFailed {
  errorMessage: string;
  errorCode?: string;
  errorInstanceId?: string;
}

/**
 * Log Safety: SAFE
 */
export interface ExportJobGenerationJobSource {
  templateRid: TemplateRid;
  generationJobRid: GenerationJobRid;
}

/**
 * Log Safety: SAFE
 */
export interface ExportJobPdfTarget {
  userLocale: _Core.Locale;
  userTimezone: _Core.ZoneId;
}

/**
 * The unique identifier for an ExportJob
 *
 * Log Safety: SAFE
 */
export type ExportJobRid = LooselyBrandedString<"ExportJobRid">;

/**
 * The export job is currently running
 *
 * Log Safety: SAFE
 */
export interface ExportJobRunning {}

/**
 * Defines the source of contents for an ExportJob
 *
 * Log Safety: SAFE
 */
export type ExportJobSource =
  | ({ type: "generationJobSource" } & ExportJobGenerationJobSource)
  | ({ type: "documentSource" } & ExportJobDocumentSource);

/**
 * The status of an export job
 *
 * Log Safety: UNSAFE
 */
export type ExportJobStatus =
  | ({ type: "running" } & ExportJobRunning)
  | ({ type: "failed" } & ExportJobFailed)
  | ({ type: "succeeded" } & ExportJobSucceeded);

/**
 * The export job succeeded
 *
 * Log Safety: SAFE
 */
export interface ExportJobSucceeded {
  fileRid: FileRid;
}

/**
 * The target format that the job will export to.
 *
 * Log Safety: SAFE
 */
export type ExportJobTarget = { type: "pdf" } & ExportJobPdfTarget;

/**
 * Log Safety: SAFE
 */
export interface File {
  rid: FileRid;
}

/**
 * The unique identifier for a File
 *
 * Log Safety: SAFE
 */
export type FileRid = LooselyBrandedString<"FileRid">;

/**
 * The unique resource identifier (RID) of a Folder.
 *
 * Log Safety: SAFE
 */
export type FolderRid = LooselyBrandedString<"FolderRid">;

/**
   * The font size in pixels, which must be greater than 5 and less than or equal to 204.
Validation rules:

must be greater than 5.0
must be less than or equal to 204.0
   *
   * Log Safety: SAFE
   */
export type FontSize = number;

/**
 * Log Safety: UNSAFE
 */
export interface GenerateTemplateRequest {
  templateVersion?: TemplateVersion;
  templateParameters: Record<TemplateParameterName, TemplateParameterValue>;
}

/**
 * Log Safety: UNSAFE
 */
export interface GenerationJob {
  rid: GenerationJobRid;
  status: GenerationJobStatus;
}

/**
 * The generation job failed
 *
 * Log Safety: UNSAFE
 */
export interface GenerationJobFailed {
  errorMessage: string;
}

/**
 * The unique identifier for a GenerationJob
 *
 * Log Safety: SAFE
 */
export type GenerationJobRid = LooselyBrandedString<"GenerationJobRid">;

/**
 * The generation job is currently running
 *
 * Log Safety: SAFE
 */
export interface GenerationJobRunning {}

/**
 * The status of a GenerationJob
 *
 * Log Safety: UNSAFE
 */
export type GenerationJobStatus =
  | ({ type: "running" } & GenerationJobRunning)
  | ({ type: "failed" } & GenerationJobFailed)
  | ({ type: "succeeded" } & GenerationJobSucceeded);

/**
 * The generation job succeeded
 *
 * Log Safety: SAFE
 */
export interface GenerationJobSucceeded {}

/**
 * Log Safety: UNSAFE
 */
export interface GetDocumentResponse {
  documentRid: DocumentRid;
  content: DocumentContent;
}

/**
 * A link to a URL, displayed as one or more runs of formatted text.
 *
 * Log Safety: UNSAFE
 */
export interface Hyperlink {
  text: Array<TextInline>;
  url: string;
}

/**
 * Log Safety: UNSAFE
 */
export type Inline =
  | ({ type: "hyperlink" } & Hyperlink)
  | ({ type: "resourceMention" } & ResourceMention)
  | ({ type: "objectPropertyMention" } & ObjectPropertyMention)
  | ({ type: "placeholder" } & Placeholder)
  | ({ type: "text" } & TextInline);

/**
 * A bulleted, numbered, or checked list.
 *
 * Log Safety: UNSAFE
 */
export interface List {
  listType: ListType;
  items: Array<ListItem>;
}

/**
 * Log Safety: UNSAFE
 */
export interface ListItem {
  nestLevel: NestLevel;
  checked?: boolean;
  content: ListItemContent;
}

/**
   * The contents of a list item, either a run of inline elements, a single object card, or a single object
property media.
   *
   * Log Safety: UNSAFE
   */
export type ListItemContent =
  | ({ type: "objectCard" } & ObjectCard)
  | ({ type: "placeholder" } & Placeholder)
  | ({ type: "inlines" } & ListItemInlines)
  | ({ type: "objectPropertyMedia" } & ObjectPropertyMedia);

/**
 * Log Safety: UNSAFE
 */
export interface ListItemInlines {
  inlines: Array<Inline>;
}

/**
 * Log Safety: SAFE
 */
export type ListType = "BULLETED" | "NUMBERED" | "CHECKED";

/**
   * The indentation level of a list item, from 0 to 16 inclusive.
Validation rules:

must be greater than or equal to 0
must be less than or equal to 16
   *
   * Log Safety: SAFE
   */
export type NestLevel = number;

/**
 * A block displaying an Ontology object and its properties.
 *
 * Log Safety: UNSAFE
 */
export interface ObjectCard {
  object: ObjectReference;
  properties: Array<PropertyReference>;
}

/**
 * A block displaying an Ontology object's property as Markdown.
 *
 * Log Safety: UNSAFE
 */
export interface ObjectPropertyMarkdown {
  allowEditing?: boolean;
  object: ObjectReference;
  property: PropertyReference;
}

/**
 * A block displaying media from an Ontology object's property.
 *
 * Log Safety: UNSAFE
 */
export interface ObjectPropertyMedia {
  exportConfig?: ObjectPropertyMediaExportConfig;
  object: ObjectReference;
  property: PropertyReference;
  size?: BlockSize;
}

/**
 * Configuration for how an object property media block is rendered when the document is exported.
 *
 * Log Safety: SAFE
 */
export interface ObjectPropertyMediaExportConfig {
  autoExpandWidgetHeight?: boolean;
  avoidPageBreakInWidget?: boolean;
}

/**
 * An inline mention displaying an Ontology object's property.
 *
 * Log Safety: UNSAFE
 */
export interface ObjectPropertyMention {
  customValueForEmptyProperty?: string;
  disableLink?: boolean;
  formatting?: TextFormatting;
  hideIcon?: boolean;
  hidePopover?: boolean;
  object: ObjectReference;
  ontologyFormatting?: ObjectPropertyMentionOntologyFormatting;
  property: PropertyReference;
  showPropertyName?: boolean;
}

/**
   * DEFAULT: Use default property value rendering.
ONTOLOGY_FORMATTING: Applies conditional formatting as defined in the Ontology Manager.
   *
   * Log Safety: SAFE
   */
export type ObjectPropertyMentionOntologyFormatting =
  | "DEFAULT"
  | "ONTOLOGY_FORMATTING";

/**
 * A reference to an Ontology object.
 *
 * Log Safety: SAFE
 */
export type ObjectReference = { type: "objectRid" } & ObjectRidSelector;

/**
 * The Resource Identifier (RID) for an ontology object instance.
 *
 * Log Safety: SAFE
 */
export type ObjectRid = LooselyBrandedString<"ObjectRid">;

/**
 * Identifies an Ontology object by its object RID.
 *
 * Log Safety: SAFE
 */
export interface ObjectRidSelector {
  objectRid: _Ontologies.ObjectRid;
}

/**
 * A stand-in for an element that this API cannot represent or that could not be loaded.
 *
 * Log Safety: SAFE
 */
export interface Placeholder {
  elementType: string;
  reason: string;
}

/**
   * The name of the property in the API. To find the API name for your property, use the Get object type
endpoint or check the Ontology Manager.
   *
   * Log Safety: UNSAFE
   */
export type PropertyApiName = LooselyBrandedString<"PropertyApiName">;

/**
 * Identifies an Ontology property by its property API name.
 *
 * Log Safety: UNSAFE
 */
export interface PropertyApiNameSelector {
  apiName: _Ontologies.PropertyApiName;
}

/**
 * A reference to an Ontology property.
 *
 * Log Safety: UNSAFE
 */
export type PropertyReference = { type: "apiName" } & PropertyApiNameSelector;

/**
 * An inline mention of a Foundry resource.
 *
 * Log Safety: UNSAFE
 */
export interface ResourceMention {
  resourceRid: _Filesystem.ResourceRid;
  formatting?: TextFormatting;
}

/**
 * The unique resource identifier (RID) of a resource.
 *
 * Log Safety: UNSAFE
 */
export type ResourceRid = LooselyBrandedString<"ResourceRid">;

/**
 * Log Safety: UNSAFE
 */
export interface SaveDocumentGenerationJobRequest {
  documentName?: string;
  parentFolderRid: _Filesystem.FolderRid;
}

/**
 * Response for saving a document
 *
 * Log Safety: SAFE
 */
export interface SaveDocumentResponse {
  documentRid: DocumentRid;
}

/**
 * Log Safety: SAFE
 */
export interface Template {
  rid: TemplateRid;
}

/**
 * DateTime parameter value
 *
 * Log Safety: UNSAFE
 */
export interface TemplateParameterDateTimeValue {
  timestamp: string;
  timezone: _Core.ZoneId;
}

/**
 * Date parameter value
 *
 * Log Safety: UNSAFE
 */
export interface TemplateParameterDateValue {
  value: string;
}

/**
 * Double parameter value
 *
 * Log Safety: UNSAFE
 */
export interface TemplateParameterDoubleValue {
  value: number;
}

/**
 * The name of a Template parameter
 *
 * Log Safety: UNSAFE
 */
export type TemplateParameterName = LooselyBrandedString<
  "TemplateParameterName"
>;

/**
 * Object RID parameter value
 *
 * Log Safety: SAFE
 */
export interface TemplateParameterObjectRidValue {
  value: _Ontologies.ObjectRid;
}

/**
 * Object set RID parameter value
 *
 * Log Safety: SAFE
 */
export interface TemplateParameterObjectSetRidValue {
  value: _Ontologies.ObjectSetRid;
}

/**
 * String parameter value
 *
 * Log Safety: UNSAFE
 */
export interface TemplateParameterStringValue {
  value: string;
}

/**
 * A value for a template parameter
 *
 * Log Safety: UNSAFE
 */
export type TemplateParameterValue =
  | ({ type: "objectSetRid" } & TemplateParameterObjectSetRidValue)
  | ({ type: "date" } & TemplateParameterDateValue)
  | ({ type: "dateTime" } & TemplateParameterDateTimeValue)
  | ({ type: "string" } & TemplateParameterStringValue)
  | ({ type: "double" } & TemplateParameterDoubleValue)
  | ({ type: "objectRid" } & TemplateParameterObjectRidValue);

/**
 * The unique identifier for a Template
 *
 * Log Safety: SAFE
 */
export type TemplateRid = LooselyBrandedString<"TemplateRid">;

/**
 * The version number of a Template
 *
 * Log Safety: SAFE
 */
export type TemplateVersion = string;

/**
 * Log Safety: UNSAFE
 */
export interface TextBlock {
  textBlockType: TextBlockType;
  alignment?: Alignment;
  inlines: Array<Inline>;
}

/**
 * Log Safety: SAFE
 */
export type TextBlockType =
  | "PARAGRAPH"
  | "HEADING_ONE"
  | "HEADING_TWO"
  | "HEADING_THREE"
  | "BLOCKQUOTE"
  | "CODE_BLOCK"
  | "MUTED_TEXT";

/**
 * Log Safety: UNSAFE
 */
export interface TextFormatting {
  bold?: boolean;
  code?: boolean;
  fontSize?: FontSize;
  highlightColor?: Color;
  italic?: boolean;
  strikethrough?: boolean;
  textColor?: Color;
  underline?: boolean;
  verticalPositioning?: VerticalPositioning;
}

/**
 * A run of text with optional formatting applied to the entire run.
 *
 * Log Safety: UNSAFE
 */
export interface TextInline {
  formatting?: TextFormatting;
  text: string;
}

/**
 * Log Safety: SAFE
 */
export type VerticalPositioning = "SUPERSCRIPT" | "SUBSCRIPT";
