import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renewDistributionContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundaryDescription: {
      displayName: 'BoundaryDescription';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    charterId: {
      displayName: 'CharterId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contractId: {
      displayName: 'ContractId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractName: {
      displayName: 'ContractName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: true;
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    paymentProtocol: {
      displayName: 'PaymentProtocol';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    salesPlatform: {
      displayName: 'SalesPlatform';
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
   * Extend the effective period of a distribution contract with kotobase.net x402. Validates that boundary conditions are still met and updates expiresAt.
   */
  export interface Params {
    readonly boundaryDescription?: ActionParam.PrimitiveType<'string'> | null;

    readonly charterId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contractId: ActionParam.PrimitiveType<'string'>;

    readonly contractName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly paymentProtocol: ActionParam.PrimitiveType<'string'>;

    readonly salesPlatform: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Extend the effective period of a distribution contract with kotobase.net x402. Validates that boundary conditions are still met and updates expiresAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renewDistributionContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renewDistributionContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Extend the effective period of a distribution contract with kotobase.net x402. Validates that boundary conditions are still met and updates expiresAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [boundaryDescription]
 * @param {ActionParam.PrimitiveType<"string">} [charterId]
 * @param {ActionParam.PrimitiveType<"string">} contractId
 * @param {ActionParam.PrimitiveType<"string">} contractName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} paymentProtocol
 * @param {ActionParam.PrimitiveType<"string">} salesPlatform
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renewDistributionContract extends ActionDefinition<renewDistributionContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renewDistributionContract';
    description: 'Extend the effective period of a distribution contract with kotobase.net x402. Validates that boundary conditions are still met and updates expiresAt.';
    displayName: 'Renew Distribution Contract';
    modifiedEntities: {
      DistributionContract: {
        created: true;
        modified: false;
      };
    };
    parameters: renewDistributionContract.ParamsDefinition;
    rid: 'ri.action.renew-distribution-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'renew-distribution-contract';

    signatures: renewDistributionContract.Signatures;
  };
  apiName: 'renewDistributionContract';
  type: 'action';
  unsanitizedApiName: 'renew-distribution-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const renewDistributionContract: renewDistributionContract = {
  apiName: 'renewDistributionContract',
  type: 'action',
  unsanitizedApiName: 'renew-distribution-contract',
  osdkMetadata: $osdkMetadata,
};
