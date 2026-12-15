import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CorpusCollectionProfile } from './CorpusCollectionProfile.js';
import type { DistributionContract } from './DistributionContract.js';
import type { OperatorRunbook } from './OperatorRunbook.js';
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

export namespace DataSourceCharter {
  export type PropertyKeys =
    | 'category'
    | 'charterId'
    | 'charterName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'language'
    | 'runbookId'
    | 'updatedAt'
    | 'validationDigest'
    | 'wave';

  export interface Links {
    readonly distributionContracts: DistributionContract.ObjectSet;
    readonly governedProfiles: CorpusCollectionProfile.ObjectSet;
    readonly guidingRunbook: $SingleLinkAccessor<OperatorRunbook>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Category'
     */
    readonly category: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CharterId'
     */
    readonly charterId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CharterName'
     */
    readonly charterName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Language'
     */
    readonly language: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunbookId'
     */
    readonly runbookId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'Wave'
     */
    readonly wave: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DataSourceCharter, DataSourceCharter.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DataSourceCharter.Props = keyof DataSourceCharter.Props,
  > = $Osdk.Instance<DataSourceCharter, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DataSourceCharter.Props = keyof DataSourceCharter.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DataSourceCharter extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DataSourceCharter';
  primaryKeyApiName: 'charterId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DataSourceCharter.ObjectSet;
    props: DataSourceCharter.Props;
    linksType: DataSourceCharter.Links;
    strictProps: DataSourceCharter.StrictProps;
    requiredProps: 'charterId';
    apiName: 'DataSourceCharter';
    description: 'The charter/coordinator entity that declares jurisdiction, boundaries, and distribution contracts for the itonami data-source business. Owns governance but does not execute collect';
    displayName: 'Data Source Charter';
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
      distributionContracts: $ObjectMetadata.Link<DistributionContract, true>;
      governedProfiles: $ObjectMetadata.Link<CorpusCollectionProfile, true>;
      guidingRunbook: $ObjectMetadata.Link<OperatorRunbook, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'charterId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Category'
       */
      category: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CharterId'
       */
      charterId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CharterName'
       */
      charterName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Language'
       */
      language: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunbookId'
       */
      runbookId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'Wave'
       */
      wave: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.DataSourceCharter';
    status: 'ACTIVE';
    titleProperty: 'charterId';
    type: 'object';
    visibility: undefined;
  };
}

export const DataSourceCharter = {
  type: 'object',
  apiName: 'DataSourceCharter',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'charterId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DataSourceCharter',
  },
} satisfies DataSourceCharter & { internalDoNotUseMetadata: { rid: string } } as DataSourceCharter;
