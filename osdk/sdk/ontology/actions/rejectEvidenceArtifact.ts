import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rejectEvidenceArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    extractionTimestamp: {
      displayName: 'ExtractionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPublicLicense: {
      displayName: 'IsPublicLicense';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    normalizedContent: {
      displayName: 'NormalizedContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    profileId: {
      displayName: 'ProfileId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Reject an evidence artifact that failed verification or was found to violate boundary conditions. Moves the artifact to rejected state and records the rejection reason.
   */
  export interface Params {
    readonly artifactId: ActionParam.PrimitiveType<'string'>;

    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublicLicense?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly normalizedContent: ActionParam.PrimitiveType<'string'>;

    readonly profileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reject an evidence artifact that failed verification or was found to violate boundary conditions. Moves the artifact to rejected state and records the rejection reason.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rejectEvidenceArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rejectEvidenceArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reject an evidence artifact that failed verification or was found to violate boundary conditions. Moves the artifact to rejected state and records the rejection reason.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactId
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} extractionTimestamp
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublicLicense]
 * @param {ActionParam.PrimitiveType<"string">} normalizedContent
 * @param {ActionParam.PrimitiveType<"string">} [profileId]
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationStatus]
 */
export interface rejectEvidenceArtifact extends ActionDefinition<rejectEvidenceArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rejectEvidenceArtifact';
    description: 'Reject an evidence artifact that failed verification or was found to violate boundary conditions. Moves the artifact to rejected state and records the rejection reason.';
    displayName: 'Reject Evidence Artifact';
    modifiedEntities: {
      EvidenceArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: rejectEvidenceArtifact.ParamsDefinition;
    rid: 'ri.action.reject-evidence-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reject-evidence-artifact';

    signatures: rejectEvidenceArtifact.Signatures;
  };
  apiName: 'rejectEvidenceArtifact';
  type: 'action';
  unsanitizedApiName: 'reject-evidence-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const rejectEvidenceArtifact: rejectEvidenceArtifact = {
  apiName: 'rejectEvidenceArtifact',
  type: 'action',
  unsanitizedApiName: 'reject-evidence-artifact',
  osdkMetadata: $osdkMetadata,
};
