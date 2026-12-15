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

export namespace OperatorRunbook {
  export type PropertyKeys =
    | 'coversExitCodeTable'
    | 'coversReCollection'
    | 'coversRedSourceJudgment'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastUpdated'
    | 'runbookId'
    | 'runbookPath'
    | 'title'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly guidedCharters: DataSourceCharter.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CoversExitCodeTable'
     */
    readonly coversExitCodeTable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CoversReCollection'
     */
    readonly coversReCollection: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CoversRedSourceJudgment'
     */
    readonly coversRedSourceJudgment: $PropType['boolean'] | undefined;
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
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunbookId'
     */
    readonly runbookId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RunbookPath'
     */
    readonly runbookPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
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
    description: 'An operator-facing document (e.g. docs/operator-quickstart.md) that defines the authoritative procedures for re-collecting citations, interpreting exit codes, and making judgment c';
    displayName: 'Operator Runbook';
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
      guidedCharters: $ObjectMetadata.Link<DataSourceCharter, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'runbookId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CoversExitCodeTable'
       */
      coversExitCodeTable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoversReCollection'
       */
      coversReCollection: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoversRedSourceJudgment'
       */
      coversRedSourceJudgment: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunbookId'
       */
      runbookId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunbookPath'
       */
      runbookPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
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
