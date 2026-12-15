import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CorpusCollectionProfile } from './CorpusCollectionProfile.js';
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

export namespace EvidenceArtifact {
  export type PropertyKeys =
    | 'artifactId'
    | 'confidenceScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'extractionTimestamp'
    | 'governanceStatus'
    | 'isPublicLicense'
    | 'normalizedContent'
    | 'profileId'
    | 'sourceUrl'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationStatus';

  export interface Links {
    readonly producingProfile: $SingleLinkAccessor<CorpusCollectionProfile>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly artifactId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceScore'
     */
    readonly confidenceScore: $PropType['double'] | undefined;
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
     *   display name: 'ExtractionTimestamp'
     */
    readonly extractionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPublicLicense'
     */
    readonly isPublicLicense: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NormalizedContent'
     */
    readonly normalizedContent: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProfileId'
     */
    readonly profileId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceUrl'
     */
    readonly sourceUrl: $PropType['string'] | undefined;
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
     *   display name: 'VerificationStatus'
     */
    readonly verificationStatus: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EvidenceArtifact, EvidenceArtifact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EvidenceArtifact.Props = keyof EvidenceArtifact.Props,
  > = $Osdk.Instance<EvidenceArtifact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EvidenceArtifact.Props = keyof EvidenceArtifact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EvidenceArtifact extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EvidenceArtifact';
  primaryKeyApiName: 'artifactId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EvidenceArtifact.ObjectSet;
    props: EvidenceArtifact.Props;
    linksType: EvidenceArtifact.Links;
    strictProps: EvidenceArtifact.StrictProps;
    requiredProps: 'artifactId';
    apiName: 'EvidenceArtifact';
    description: 'A normalized data artifact produced by a corpus collection profile. Represents a single evidence record extracted from SEC filings or GLEIF LEI catalogs.';
    displayName: 'Evidence Artifact';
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
      producingProfile: $ObjectMetadata.Link<CorpusCollectionProfile, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'artifactId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      artifactId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceScore'
       */
      confidenceScore: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'ExtractionTimestamp'
       */
      extractionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPublicLicense'
       */
      isPublicLicense: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NormalizedContent'
       */
      normalizedContent: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProfileId'
       */
      profileId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceUrl'
       */
      sourceUrl: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'VerificationStatus'
       */
      verificationStatus: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EvidenceArtifact';
    status: 'ACTIVE';
    titleProperty: 'artifactId';
    type: 'object';
    visibility: undefined;
  };
}

export const EvidenceArtifact = {
  type: 'object',
  apiName: 'EvidenceArtifact',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'artifactId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EvidenceArtifact',
  },
} satisfies EvidenceArtifact & { internalDoNotUseMetadata: { rid: string } } as EvidenceArtifact;
