import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DataSourceCharter } from './DataSourceCharter.js';
import type { EvidenceArtifact } from './EvidenceArtifact.js';
import type { SourceVerificationRun } from './SourceVerificationRun.js';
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

export namespace CorpusCollectionProfile {
  export type PropertyKeys =
    | 'charterId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastRunAt'
    | 'licenseType'
    | 'profileId'
    | 'profileName'
    | 'runStatus'
    | 'scheduleCron'
    | 'sourceType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingCharter: $SingleLinkAccessor<DataSourceCharter>;
    readonly producedArtifacts: EvidenceArtifact.ObjectSet;
    readonly verificationRuns: SourceVerificationRun.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CharterId'
     */
    readonly charterId: $PropType['string'] | undefined;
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
     *   display name: 'LastRunAt'
     */
    readonly lastRunAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenseType'
     */
    readonly licenseType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProfileId'
     */
    readonly profileId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProfileName'
     */
    readonly profileName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunStatus'
     */
    readonly runStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduleCron'
     */
    readonly scheduleCron: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceType'
     */
    readonly sourceType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CorpusCollectionProfile, CorpusCollectionProfile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CorpusCollectionProfile.Props = keyof CorpusCollectionProfile.Props,
  > = $Osdk.Instance<CorpusCollectionProfile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CorpusCollectionProfile.Props = keyof CorpusCollectionProfile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CorpusCollectionProfile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CorpusCollectionProfile';
  primaryKeyApiName: 'profileId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CorpusCollectionProfile.ObjectSet;
    props: CorpusCollectionProfile.Props;
    linksType: CorpusCollectionProfile.Links;
    strictProps: CorpusCollectionProfile.StrictProps;
    requiredProps: 'profileId';
    apiName: 'CorpusCollectionProfile';
    description: 'A Hermes profile that defines the collection and normalization behavior for a specific data source (market-intel or gleif). Each profile has its own SOUL.md, config, cron jobs, and';
    displayName: 'Corpus Collection Profile';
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
      governingCharter: $ObjectMetadata.Link<DataSourceCharter, false>;
      producedArtifacts: $ObjectMetadata.Link<EvidenceArtifact, true>;
      verificationRuns: $ObjectMetadata.Link<SourceVerificationRun, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'profileId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CharterId'
       */
      charterId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LastRunAt'
       */
      lastRunAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseType'
       */
      licenseType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProfileId'
       */
      profileId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProfileName'
       */
      profileName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunStatus'
       */
      runStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduleCron'
       */
      scheduleCron: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceType'
       */
      sourceType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CorpusCollectionProfile';
    status: 'ACTIVE';
    titleProperty: 'profileId';
    type: 'object';
    visibility: undefined;
  };
}

export const CorpusCollectionProfile = {
  type: 'object',
  apiName: 'CorpusCollectionProfile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'profileId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CorpusCollectionProfile',
  },
} satisfies CorpusCollectionProfile & { internalDoNotUseMetadata: { rid: string } } as CorpusCollectionProfile;
