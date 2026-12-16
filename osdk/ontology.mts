import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDataSourceCharter = defineObject({
  apiName: "DataSourceCharter",
  displayName: "Data Source Charter",
  pluralDisplayName: "Data Source Charters",
  description: "Top-level charter declaring jurisdiction, boundaries, and distribution commitments for the itonami data-source business. Owned by the loop-data-source repo; does not execute collec",
  primaryKeyPropertyApiName: "charterId",
  titlePropertyApiName: "charterId",
  implementsInterfaces: interfaceMapping,
  properties: {
    charterId: str(),
    charterVersion: str(),
    jurisdictionScope: str(),
    lastAmendedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorpusCollectionProfile = defineObject({
  apiName: "CorpusCollectionProfile",
  displayName: "Corpus Collection Profile",
  pluralDisplayName: "Corpus Collection Profiles",
  description: "Hermes profile descriptor for a specific corpus bot (market-intel or gleif). Defines collection scope, cron schedule, and activation state.",
  primaryKeyPropertyApiName: "profileId",
  titlePropertyApiName: "profileId",
  implementsInterfaces: interfaceMapping,
  properties: {
    profileId: str(),
    profileName: str(),
    sourceType: str(),
    isActive: bool(),
    cronSchedule: str(),
    activatedAt: ts(),
    charterId: str(),
    runbookId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceArtifact = defineObject({
  apiName: "EvidenceArtifact",
  displayName: "Evidence Artifact",
  pluralDisplayName: "Evidence Artifacts",
  description: "Immutable artifact produced by a corpus bot during collection. Carries a validation digest and lifecycle state (pending, promoted, rejected).",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    lifecycleState: str(),
    producedAt: ts(),
    byteCount: int(),
    profileId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceVerificationRun = defineObject({
  apiName: "SourceVerificationRun",
  displayName: "Source Verification Run",
  pluralDisplayName: "Source Verification Runs",
  description: "A single execution of the verify_sources pipeline against a corpus collection profile. Tracks exit code (0=pass, 1=fail, 2=partial) and verification outcome.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    exitCode: int(),
    verificationOutcome: str(),
    startedAt: ts(),
    completedAt: ts(),
    recordsChecked: int(),
    profileId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDistributionContract = defineObject({
  apiName: "DistributionContract",
  displayName: "Distribution Contract",
  pluralDisplayName: "Distribution Contracts",
  description: "Contractual commitment for delivering a corpus to a buyer via kotobase.net x402. Defines scope, renewal terms, and egress boundaries.",
  primaryKeyPropertyApiName: "contractId",
  titlePropertyApiName: "contractId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contractId: str(),
    contractVersion: str(),
    deliveryScope: str(),
    renewalDeadline: ts(),
    isActive: bool(),
    artifactId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorRunbook = defineObject({
  apiName: "OperatorRunbook",
  displayName: "Operator Runbook",
  pluralDisplayName: "Operator Runbooks",
  description: "Operational procedure document for human operators. Covers citation re-checking, exit-code interpretation, red-flag decision tables, and buyer commitment boundaries.",
  primaryKeyPropertyApiName: "runbookId",
  titlePropertyApiName: "runbookId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runbookId: str(),
    runbookVersion: str(),
    targetProfile: str(),
    lastReviewedAt: ts(),
    reviewerId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCharterGovernsProfile = defineLink({
  apiName: "charterGovernsProfile",
  one: {
    object: objDataSourceCharter,
    metadata: {
      apiName: "governedProfiles",
      displayName: "governedProfiles",
      pluralDisplayName: "governedProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCorpusCollectionProfile,
    metadata: {
      apiName: "governingCharter",
      displayName: "governingCharter",
      pluralDisplayName: "governingCharter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "charterId",
});

export const linkProfileProducesArtifact = defineLink({
  apiName: "profileProducesArtifact",
  one: {
    object: objCorpusCollectionProfile,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceArtifact,
    metadata: {
      apiName: "producingProfile",
      displayName: "producingProfile",
      pluralDisplayName: "producingProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "profileId",
});

export const linkProfileVerifiedByRun = defineLink({
  apiName: "profileVerifiedByRun",
  one: {
    object: objCorpusCollectionProfile,
    metadata: {
      apiName: "verificationRuns",
      displayName: "verificationRuns",
      pluralDisplayName: "verificationRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceVerificationRun,
    metadata: {
      apiName: "verifiedProfile",
      displayName: "verifiedProfile",
      pluralDisplayName: "verifiedProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "profileId",
});

export const linkArtifactCoveredByContract = defineLink({
  apiName: "artifactCoveredByContract",
  one: {
    object: objEvidenceArtifact,
    metadata: {
      apiName: "coveringContracts",
      displayName: "coveringContracts",
      pluralDisplayName: "coveringContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDistributionContract,
    metadata: {
      apiName: "coveredArtifact",
      displayName: "coveredArtifact",
      pluralDisplayName: "coveredArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkRunbookGuidesProfile = defineLink({
  apiName: "runbookGuidesProfile",
  one: {
    object: objOperatorRunbook,
    metadata: {
      apiName: "guidedProfiles",
      displayName: "guidedProfiles",
      pluralDisplayName: "guidedProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCorpusCollectionProfile,
    metadata: {
      apiName: "guidingRunbook",
      displayName: "guidingRunbook",
      pluralDisplayName: "guidingRunbook",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runbookId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiLoopDataSourceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiLoopDataSourceGovernedRecords",
      displayName: "itonamiLoopDataSourceGovernedRecords",
      pluralDisplayName: "itonamiLoopDataSourceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDataSourceCharter,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiLoopDataSourceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiLoopDataSourceDomainItems",
      displayName: "itonamiLoopDataSourceDomainItems",
      pluralDisplayName: "itonamiLoopDataSourceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDataSourceCharter,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateCollectionProfile = defineCreateObjectAction({
  objectType: objCorpusCollectionProfile,
  apiName: "activate-collection-profile",
  displayName: "Activate Collection Profile",
  description: "Sets isActive to true and records activatedAt timestamp, enabling automated collection for the specified Hermes profile.",
  status: "active",
  parameterConfiguration: {
    profileId: reqStr(),
    profileName: reqStr(),
    sourceType: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateCollectionProfile = defineCreateObjectAction({
  objectType: objCorpusCollectionProfile,
  apiName: "deactivate-collection-profile",
  displayName: "Deactivate Collection Profile",
  description: "Sets isActive to false, halting automated collection runs for the specified Hermes profile.",
  status: "active",
  parameterConfiguration: {
    profileId: reqStr(),
    profileName: reqStr(),
    sourceType: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteSourceVerification = defineCreateObjectAction({
  objectType: objSourceVerificationRun,
  apiName: "execute-source-verification",
  displayName: "Execute Source Verification",
  description: "Creates a new SourceVerificationRun record and triggers the verify_sources pipeline for the associated CorpusCollectionProfile.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    exitCode: reqInt(),
    verificationOutcome: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteEvidenceArtifact = defineCreateObjectAction({
  objectType: objEvidenceArtifact,
  apiName: "promote-evidence-artifact",
  displayName: "Promote Evidence Artifact",
  description: "Transitions an EvidenceArtifact from pending to promoted lifecycle state, making it eligible for distribution under an active DistributionContract.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    lifecycleState: reqStr(),
    producedAt: reqTs(),
    byteCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectEvidenceArtifact = defineCreateObjectAction({
  objectType: objEvidenceArtifact,
  apiName: "reject-evidence-artifact",
  displayName: "Reject Evidence Artifact",
  description: "Transitions an EvidenceArtifact from pending to rejected lifecycle state, preventing distribution and logging the rejection reason.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    lifecycleState: reqStr(),
    producedAt: reqTs(),
    byteCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewDistributionContract = defineCreateObjectAction({
  objectType: objDistributionContract,
  apiName: "renew-distribution-contract",
  displayName: "Renew Distribution Contract",
  description: "Extends the renewalDeadline of an active DistributionContract and increments contractVersion.",
  status: "active",
  parameterConfiguration: {
    contractId: reqStr(),
    contractVersion: reqStr(),
    deliveryScope: reqStr(),
    renewalDeadline: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
