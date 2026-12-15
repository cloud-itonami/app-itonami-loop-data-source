import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DataSourceCharter } from './DataSourceCharter.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DistributionContract {
  export type PropertyKeys =
    | 'boundaryDescription'
    | 'charterId'
    | 'contractId'
    | 'contractName'
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiresAt'
    | 'governanceStatus'
    | 'paymentProtocol'
    | 'salesPlatform'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly contractingCharter: $SingleLinkAccessor<DataSourceCharter>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BoundaryDescription'
     */
    readonly boundaryDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CharterId'
     */
    readonly charterId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContractId'
     */
    readonly contractId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ContractName'
     */
    readonly contractName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpiresAt'
     */
    readonly expiresAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PaymentProtocol'
     */
    readonly paymentProtocol: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SalesPlatform'
     */
    readonly salesPlatform: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DistributionContract, DistributionContract.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DistributionContract.Props = keyof DistributionContract.Props,
  > = $Osdk.Instance<DistributionContract, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DistributionContract.Props = keyof DistributionContract.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DistributionContract extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DistributionContract';
  primaryKeyApiName: 'contractId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DistributionContract.ObjectSet;
    props: DistributionContract.Props;
    linksType: DistributionContract.Links;
    strictProps: DistributionContract.StrictProps;
    requiredProps: 'contractId';
    apiName: 'DistributionContract';
    description: 'A contract defining the supply boundary between the data-source charter and the kotobase.net x402 sales platform. Governs what corpus can be delivered and under what conditions.';
    displayName: 'Distribution Contract';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      contractingCharter: $ObjectMetadata.Link<DataSourceCharter, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'contractId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BoundaryDescription'
       */
      boundaryDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CharterId'
       */
      charterId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContractId'
       */
      contractId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContractName'
       */
      contractName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpiresAt'
       */
      expiresAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaymentProtocol'
       */
      paymentProtocol: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SalesPlatform'
       */
      salesPlatform: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DistributionContract';
    status: 'ACTIVE';
    titleProperty: 'contractId';
    type: 'object';
    visibility: undefined;
  };
}

export const DistributionContract = {
  type: 'object',
  apiName: 'DistributionContract',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'contractId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DistributionContract',
  },
} satisfies DistributionContract & { internalDoNotUseMetadata: { rid: string } } as DistributionContract;
