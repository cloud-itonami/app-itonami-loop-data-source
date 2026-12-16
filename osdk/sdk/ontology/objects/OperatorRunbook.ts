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

export namespace OperatorRunbook {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastReviewedAt'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'reviewerId'
    | 'runbookId'
    | 'runbookVersion'
    | 'targetProfile'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly guidedProfiles: CorpusCollectionProfile.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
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
     *   display name: 'LastReviewedAt'
     */
    readonly lastReviewedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewerId'
     */
    readonly reviewerId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunbookId'
     */
    readonly runbookId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RunbookVersion'
     */
    readonly runbookVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetProfile'
     */
    readonly targetProfile: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<OperatorRunbook, OperatorRunbook.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OperatorRunbook.Props = keyof OperatorRunbook.Props,
  > = $Osdk.Instance<OperatorRunbook, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OperatorRunbook.Props = keyof OperatorRunbook.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OperatorRunbook extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OperatorRunbook';
  primaryKeyApiName: 'runbookId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OperatorRunbook.ObjectSet;
    props: OperatorRunbook.Props;
    linksType: OperatorRunbook.Links;
    strictProps: OperatorRunbook.StrictProps;
    requiredProps: 'runbookId';
    apiName: 'OperatorRunbook';
    description: 'Operational procedure document for human operators. Covers citation re-checking, exit-code interpretation, red-flag decision tables, and buyer commitment boundaries.';
    displayName: 'Operator Runbook';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      guidedProfiles: $ObjectMetadata.Link<CorpusCollectionProfile, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'runbookId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LastReviewedAt'
       */
      lastReviewedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewerId'
       */
      reviewerId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunbookId'
       */
      runbookId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunbookVersion'
       */
      runbookVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetProfile'
       */
      targetProfile: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.OperatorRunbook';
    status: 'ACTIVE';
    titleProperty: 'runbookId';
    type: 'object';
    visibility: undefined;
  };
}

export const OperatorRunbook = {
  type: 'object',
  apiName: 'OperatorRunbook',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'runbookId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OperatorRunbook',
  },
} satisfies OperatorRunbook & { internalDoNotUseMetadata: { rid: string } } as OperatorRunbook;
