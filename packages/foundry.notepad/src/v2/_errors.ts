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
 * BlockHeight must be less than or equal to 10000.0
 *
 * Log Safety: SAFE
 */
export interface BlockHeightAboveMaximum {
  errorCode: "INVALID_ARGUMENT";
  errorName: "BlockHeightAboveMaximum";
  errorDescription: "BlockHeight must be less than or equal to 10000.0";
  errorInstanceId: string;
  parameters: {
    value: unknown;
    maxInclusive: unknown;
  };
}

/**
 * BlockHeight must be greater than 10.0
 *
 * Log Safety: SAFE
 */
export interface BlockHeightBelowMinimum {
  errorCode: "INVALID_ARGUMENT";
  errorName: "BlockHeightBelowMinimum";
  errorDescription: "BlockHeight must be greater than 10.0";
  errorInstanceId: string;
  parameters: {
    value: unknown;
    minExclusive: unknown;
  };
}

/**
 * BlockWidth must be less than or equal to 2000.0
 *
 * Log Safety: SAFE
 */
export interface BlockWidthAboveMaximum {
  errorCode: "INVALID_ARGUMENT";
  errorName: "BlockWidthAboveMaximum";
  errorDescription: "BlockWidth must be less than or equal to 2000.0";
  errorInstanceId: string;
  parameters: {
    value: unknown;
    maxInclusive: unknown;
  };
}

/**
 * BlockWidth must be greater than 10.0
 *
 * Log Safety: SAFE
 */
export interface BlockWidthBelowMinimum {
  errorCode: "INVALID_ARGUMENT";
  errorName: "BlockWidthBelowMinimum";
  errorDescription: "BlockWidth must be greater than 10.0";
  errorInstanceId: string;
  parameters: {
    value: unknown;
    minExclusive: unknown;
  };
}

/**
 * Could not content the File.
 *
 * Log Safety: SAFE
 */
export interface ContentFilePermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "ContentFilePermissionDenied";
  errorDescription: "Could not content the File.";
  errorInstanceId: string;
  parameters: {
    fileRid: unknown;
  };
}

/**
 * The user does not have permission to create a Document in the specified folder.
 *
 * Log Safety: SAFE
 */
export interface CreateDocumentPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "CreateDocumentPermissionDenied";
  errorDescription:
    "The user does not have permission to create a Document in the specified folder.";
  errorInstanceId: string;
  parameters: {
    parentFolderRid: unknown;
  };
}

/**
 * Could not create the ExportJob.
 *
 * Log Safety: SAFE
 */
export interface CreateExportJobPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "CreateExportJobPermissionDenied";
  errorDescription: "Could not create the ExportJob.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * Could not create the Document.
 *
 * Log Safety: SAFE
 */
export interface CreateNotepadDocumentPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "CreateNotepadDocumentPermissionDenied";
  errorDescription: "Could not create the Document.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * Placeholder elements cannot be included in DocumentContent when creating a Document.
 *
 * Log Safety: SAFE
 */
export interface CreatePlaceholderNotSupported {
  errorCode: "INVALID_ARGUMENT";
  errorName: "CreatePlaceholderNotSupported";
  errorDescription:
    "Placeholder elements cannot be included in DocumentContent when creating a Document.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * The requested document was not found.
 *
 * Log Safety: SAFE
 */
export interface DocumentNotFound {
  errorCode: "NOT_FOUND";
  errorName: "DocumentNotFound";
  errorDescription: "The requested document was not found.";
  errorInstanceId: string;
  parameters: {
    documentRid: unknown;
  };
}

/**
 * The user does not have export permissions on this Document.
 *
 * Log Safety: SAFE
 */
export interface ExportDocumentPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "ExportDocumentPermissionDenied";
  errorDescription:
    "The user does not have export permissions on this Document.";
  errorInstanceId: string;
  parameters: {
    documentRid: unknown;
  };
}

/**
 * The user does not have export permissions on this GenerationJob.
 *
 * Log Safety: SAFE
 */
export interface ExportGenerationJobPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "ExportGenerationJobPermissionDenied";
  errorDescription:
    "The user does not have export permissions on this GenerationJob.";
  errorInstanceId: string;
  parameters: {
    generationJobRid: unknown;
  };
}

/**
 * The given ExportJob could not be found.
 *
 * Log Safety: SAFE
 */
export interface ExportJobNotFound {
  errorCode: "NOT_FOUND";
  errorName: "ExportJobNotFound";
  errorDescription: "The given ExportJob could not be found.";
  errorInstanceId: string;
  parameters: {
    exportJobRid: unknown;
  };
}

/**
 * The requested file was not found.
 *
 * Log Safety: SAFE
 */
export interface FileNotFound {
  errorCode: "NOT_FOUND";
  errorName: "FileNotFound";
  errorDescription: "The requested file was not found.";
  errorInstanceId: string;
  parameters: {
    fileRid: unknown;
  };
}

/**
 * FontSize must be less than or equal to 204.0
 *
 * Log Safety: SAFE
 */
export interface FontSizeAboveMaximum {
  errorCode: "INVALID_ARGUMENT";
  errorName: "FontSizeAboveMaximum";
  errorDescription: "FontSize must be less than or equal to 204.0";
  errorInstanceId: string;
  parameters: {
    value: unknown;
    maxInclusive: unknown;
  };
}

/**
 * FontSize must be greater than 5.0
 *
 * Log Safety: SAFE
 */
export interface FontSizeBelowMinimum {
  errorCode: "INVALID_ARGUMENT";
  errorName: "FontSizeBelowMinimum";
  errorDescription: "FontSize must be greater than 5.0";
  errorInstanceId: string;
  parameters: {
    value: unknown;
    minExclusive: unknown;
  };
}

/**
 * Could not generate the Template.
 *
 * Log Safety: SAFE
 */
export interface GenerateTemplatePermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "GenerateTemplatePermissionDenied";
  errorDescription: "Could not generate the Template.";
  errorInstanceId: string;
  parameters: {
    templateRid: unknown;
  };
}

/**
 * The given GenerationJob could not be found.
 *
 * Log Safety: SAFE
 */
export interface GenerationJobNotFound {
  errorCode: "NOT_FOUND";
  errorName: "GenerationJobNotFound";
  errorDescription: "The given GenerationJob could not be found.";
  errorInstanceId: string;
  parameters: {
    generationJobRid: unknown;
    templateRid: unknown;
  };
}

/**
 * The operation cannot be completed because the generation job has failed status.
 *
 * Log Safety: SAFE
 */
export interface GenerationJobStatusFailed {
  errorCode: "FAILED_PRECONDITION";
  errorName: "GenerationJobStatusFailed";
  errorDescription:
    "The operation cannot be completed because the generation job has failed status.";
  errorInstanceId: string;
  parameters: {
    generationJobRid: unknown;
  };
}

/**
 * The operation cannot be completed because the generation job has running status.
 *
 * Log Safety: SAFE
 */
export interface GenerationJobStatusRunning {
  errorCode: "FAILED_PRECONDITION";
  errorName: "GenerationJobStatusRunning";
  errorDescription:
    "The operation cannot be completed because the generation job has running status.";
  errorInstanceId: string;
  parameters: {
    generationJobRid: unknown;
  };
}

/**
 * Could not get the Document.
 *
 * Log Safety: SAFE
 */
export interface GetNotepadDocumentPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "GetNotepadDocumentPermissionDenied";
  errorDescription: "Could not get the Document.";
  errorInstanceId: string;
  parameters: {
    documentRid: unknown;
  };
}

/**
 * The provided color is not valid. Only CSS colors are supported (e.g. "#RRGGBB", "rgb(255,0,0)", "red").
 *
 * Log Safety: UNSAFE
 */
export interface InvalidColor {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidColor";
  errorDescription:
    "The provided color is not valid. Only CSS colors are supported (e.g. \"#RRGGBB\", \"rgb(255,0,0)\", \"red\").";
  errorInstanceId: string;
  parameters: {
    color: unknown;
  };
}

/**
 * The provided user locale is not valid.
 *
 * Log Safety: SAFE
 */
export interface InvalidExportJobUserLocale {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidExportJobUserLocale";
  errorDescription: "The provided user locale is not valid.";
  errorInstanceId: string;
  parameters: {
    userLocale: unknown;
  };
}

/**
 * A template parameter value is invalid (for example, is of the wrong type).
 *
 * Log Safety: UNSAFE
 */
export interface InvalidGenerationJobTemplateParameter {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidGenerationJobTemplateParameter";
  errorDescription:
    "A template parameter value is invalid (for example, is of the wrong type).";
  errorInstanceId: string;
  parameters: {
    templateParameterName: unknown;
    reason: unknown;
  };
}

/**
 * The provided template version doesn't exist or the template has no published versions.
 *
 * Log Safety: SAFE
 */
export interface InvalidGenerationJobTemplateVersion {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidGenerationJobTemplateVersion";
  errorDescription:
    "The provided template version doesn't exist or the template has no published versions.";
  errorInstanceId: string;
  parameters: {
    templateVersion: unknown;
  };
}

/**
   * The list item's checked property is invalid. It must be present for items in a CHECKED list and absent for
items in other lists. See reason for details.
   *
   * Log Safety: SAFE
   */
export interface InvalidListItemChecked {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidListItemChecked";
  errorDescription:
    "The list item's checked property is invalid. It must be present for items in a CHECKED list and absent for items in other lists. See reason for details.";
  errorInstanceId: string;
  parameters: {
    checked: unknown;
    reason: unknown;
  };
}

/**
   * The list item's nestLevel is invalid. The first item must have nest level 0, and later items must be at most
one level deeper than the previous item. See reason for details.
   *
   * Log Safety: SAFE
   */
export interface InvalidListItemNestLevel {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidListItemNestLevel";
  errorDescription:
    "The list item's nestLevel is invalid. The first item must have nest level 0, and later items must be at most one level deeper than the previous item. See reason for details.";
  errorInstanceId: string;
  parameters: {
    nestLevel: unknown;
    reason: unknown;
  };
}

/**
   * The list's items field is invalid. For example, a list must contain at least one list item. See reason for
details.
   *
   * Log Safety: SAFE
   */
export interface InvalidListItems {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidListItems";
  errorDescription:
    "The list's items field is invalid. For example, a list must contain at least one list item. See reason for details.";
  errorInstanceId: string;
  parameters: {
    reason: unknown;
  };
}

/**
 * The provided timezone is not valid.
 *
 * Log Safety: SAFE
 */
export interface InvalidTimezone {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidTimezone";
  errorDescription: "The provided timezone is not valid.";
  errorInstanceId: string;
  parameters: {
    userTimezone: unknown;
  };
}

/**
 * The provided URL is not valid.
 *
 * Log Safety: UNSAFE
 */
export interface InvalidUrl {
  errorCode: "INVALID_ARGUMENT";
  errorName: "InvalidUrl";
  errorDescription: "The provided URL is not valid.";
  errorInstanceId: string;
  parameters: {
    url: unknown;
  };
}

/**
 * One or more template parameters are missing.
 *
 * Log Safety: UNSAFE
 */
export interface MissingGenerationJobTemplateParameters {
  errorCode: "INVALID_ARGUMENT";
  errorName: "MissingGenerationJobTemplateParameters";
  errorDescription: "One or more template parameters are missing.";
  errorInstanceId: string;
  parameters: {
    templateParameterNames: unknown;
  };
}

/**
 * Hyperlinks require at least one character of text.
 *
 * Log Safety: SAFE
 */
export interface MissingHyperlinkText {
  errorCode: "INVALID_ARGUMENT";
  errorName: "MissingHyperlinkText";
  errorDescription: "Hyperlinks require at least one character of text.";
  errorInstanceId: string;
  parameters: {};
}

/**
 * NestLevel must be less than or equal to 16
 *
 * Log Safety: SAFE
 */
export interface NestLevelAboveMaximum {
  errorCode: "INVALID_ARGUMENT";
  errorName: "NestLevelAboveMaximum";
  errorDescription: "NestLevel must be less than or equal to 16";
  errorInstanceId: string;
  parameters: {
    value: unknown;
    maxInclusive: unknown;
  };
}

/**
 * NestLevel must be greater than or equal to 0
 *
 * Log Safety: SAFE
 */
export interface NestLevelBelowMinimum {
  errorCode: "INVALID_ARGUMENT";
  errorName: "NestLevelBelowMinimum";
  errorDescription: "NestLevel must be greater than or equal to 0";
  errorInstanceId: string;
  parameters: {
    value: unknown;
    minInclusive: unknown;
  };
}

/**
 * An object referenced in the document content could not be found, or the user does not have access to it.
 *
 * Log Safety: SAFE
 */
export interface ObjectNotFound {
  errorCode: "NOT_FOUND";
  errorName: "ObjectNotFound";
  errorDescription:
    "An object referenced in the document content could not be found, or the user does not have access to it.";
  errorInstanceId: string;
  parameters: {
    object: unknown;
  };
}

/**
   * A property referenced in the document content could not be found on the referenced object, or the user does
not have access to it.
   *
   * Log Safety: UNSAFE
   */
export interface PropertyNotFound {
  errorCode: "NOT_FOUND";
  errorName: "PropertyNotFound";
  errorDescription:
    "A property referenced in the document content could not be found on the referenced object, or the user does not have access to it.";
  errorInstanceId: string;
  parameters: {
    object: unknown;
    property: unknown;
  };
}

/**
 * Could not saveDocument the GenerationJob.
 *
 * Log Safety: SAFE
 */
export interface SaveDocumentGenerationJobPermissionDenied {
  errorCode: "PERMISSION_DENIED";
  errorName: "SaveDocumentGenerationJobPermissionDenied";
  errorDescription: "Could not saveDocument the GenerationJob.";
  errorInstanceId: string;
  parameters: {
    generationJobRid: unknown;
    templateRid: unknown;
  };
}

/**
   * Element IDs are generated by the server. Clients cannot generate element IDs when creating a Document or
inserting content into an existing Document. When editing, clients can reference and update existing elements.
   *
   * Log Safety: SAFE
   */
export interface SetElementIdNotSupported {
  errorCode: "INVALID_ARGUMENT";
  errorName: "SetElementIdNotSupported";
  errorDescription:
    "Element IDs are generated by the server. Clients cannot generate element IDs when creating a Document or inserting content into an existing Document. When editing, clients can reference and update existing elements.";
  errorInstanceId: string;
  parameters: {
    elementId: unknown;
  };
}

/**
 * The requested template was not found.
 *
 * Log Safety: SAFE
 */
export interface TemplateNotFound {
  errorCode: "NOT_FOUND";
  errorName: "TemplateNotFound";
  errorDescription: "The requested template was not found.";
  errorInstanceId: string;
  parameters: {
    templateRid: unknown;
  };
}
