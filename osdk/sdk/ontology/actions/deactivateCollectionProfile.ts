import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateCollectionProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    charterId: {
      displayName: 'CharterId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    licenseType: {
      displayName: 'LicenseType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    profileId: {
      displayName: 'ProfileId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    profileName: {
      displayName: 'ProfileName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runStatus: {
      displayName: 'RunStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduleCron: {
      displayName: 'ScheduleCron';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceType: {
      displayName: 'SourceType';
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
  };

  /**
   * Disable a corpus collection profile, halting all scheduled runs. Requires explicit operator acknowledgment and logs the deactivation timestamp.
   */
  export interface Params {
    readonly charterId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly licenseType: ActionParam.PrimitiveType<'string'>;

    readonly profileId: ActionParam.PrimitiveType<'string'>;

    readonly profileName: ActionParam.PrimitiveType<'string'>;

    readonly runStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduleCron?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Disable a corpus collection profile, halting all scheduled runs. Requires explicit operator acknowledgment and logs the deactivation timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateCollectionProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateCollectionProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Disable a corpus collection profile, halting all scheduled runs. Requires explicit operator acknowledgment and logs the deactivation timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [charterId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunAt]
 * @param {ActionParam.PrimitiveType<"string">} licenseType
 * @param {ActionParam.PrimitiveType<"string">} profileId
 * @param {ActionParam.PrimitiveType<"string">} profileName
 * @param {ActionParam.PrimitiveType<"string">} [runStatus]
 * @param {ActionParam.PrimitiveType<"string">} [scheduleCron]
 * @param {ActionParam.PrimitiveType<"string">} sourceType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateCollectionProfile extends ActionDefinition<deactivateCollectionProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateCollectionProfile';
    description: 'Disable a corpus collection profile, halting all scheduled runs. Requires explicit operator acknowledgment and logs the deactivation timestamp.';
    displayName: 'Deactivate Collection Profile';
    modifiedEntities: {
      CorpusCollectionProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateCollectionProfile.ParamsDefinition;
    rid: 'ri.action.deactivate-collection-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-collection-profile';

    signatures: deactivateCollectionProfile.Signatures;
  };
  apiName: 'deactivateCollectionProfile';
  type: 'action';
  unsanitizedApiName: 'deactivate-collection-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateCollectionProfile: deactivateCollectionProfile = {
  apiName: 'deactivateCollectionProfile',
  type: 'action',
  unsanitizedApiName: 'deactivate-collection-profile',
  osdkMetadata: $osdkMetadata,
};
