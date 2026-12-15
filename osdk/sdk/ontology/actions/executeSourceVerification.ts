import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeSourceVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactsChecked: {
      displayName: 'ArtifactsChecked';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    artifactsFailed: {
      displayName: 'ArtifactsFailed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    artifactsPassed: {
      displayName: 'ArtifactsPassed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    exitCode: {
      displayName: 'ExitCode';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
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
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
  };

  /**
   * Trigger a new verification run against all active evidence artifacts for a given collection profile. Records exit code, pass/fail counts, and timestamps.
   */
  export interface Params {
    readonly artifactsChecked?: ActionParam.PrimitiveType<'integer'> | null;

    readonly artifactsFailed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly artifactsPassed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exitCode: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly profileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a new verification run against all active evidence artifacts for a given collection profile. Records exit code, pass/fail counts, and timestamps.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeSourceVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeSourceVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a new verification run against all active evidence artifacts for a given collection profile. Records exit code, pass/fail counts, and timestamps.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [artifactsChecked]
 * @param {ActionParam.PrimitiveType<"integer">} [artifactsFailed]
 * @param {ActionParam.PrimitiveType<"integer">} [artifactsPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} exitCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [profileId]
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeSourceVerification extends ActionDefinition<executeSourceVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeSourceVerification';
    description: 'Trigger a new verification run against all active evidence artifacts for a given collection profile. Records exit code, pass/fail counts, and timestamps.';
    displayName: 'Execute Source Verification';
    modifiedEntities: {
      SourceVerificationRun: {
        created: true;
        modified: false;
      };
    };
    parameters: executeSourceVerification.ParamsDefinition;
    rid: 'ri.action.execute-source-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-source-verification';

    signatures: executeSourceVerification.Signatures;
  };
  apiName: 'executeSourceVerification';
  type: 'action';
  unsanitizedApiName: 'execute-source-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeSourceVerification: executeSourceVerification = {
  apiName: 'executeSourceVerification',
  type: 'action',
  unsanitizedApiName: 'execute-source-verification',
  osdkMetadata: $osdkMetadata,
};
