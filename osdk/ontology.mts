import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-loop-data-source under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDataSourceCharter = defineObject({
  apiName: "DataSourceCharter",
  displayName: "Data Source Charter",
  pluralDisplayName: "Data Source Charters",
  description: "The charter/coordinator entity that declares jurisdiction, boundaries, and distribution contracts for the itonami data-source business. Owns governance but does not execute collect",
  primaryKeyPropertyApiName: "charterId",
  titlePropertyApiName: "charterId",
  implementsInterfaces: interfaceMapping,
  properties: {
    charterId: str(),
    charterName: str(),
    wave: int(),
    category: str(),
    language: str(),
    isActive: bool(),
    runbookId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorpusCollectionProfile = defineObject({
  apiName: "CorpusCollectionProfile",
  displayName: "Corpus Collection Profile",
  pluralDisplayName: "Corpus Collection Profiles",
  description: "A Hermes profile that defines the collection and normalization behavior for a specific data source (market-intel or gleif). Each profile has its own SOUL.md, config, cron jobs, and",
  primaryKeyPropertyApiName: "profileId",
  titlePropertyApiName: "profileId",
  implementsInterfaces: interfaceMapping,
  properties: {
    profileId: str(),
    profileName: str(),
    sourceType: str(),
    licenseType: str(),
    scheduleCron: str(),
    lastRunAt: ts(),
    runStatus: str(),
    charterId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceArtifact = defineObject({
  apiName: "EvidenceArtifact",
  displayName: "Evidence Artifact",
  pluralDisplayName: "Evidence Artifacts",
  description: "A normalized data artifact produced by a corpus collection profile. Represents a single evidence record extracted from SEC filings or GLEIF LEI catalogs.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    sourceUrl: str(),
    normalizedContent: str(),
    extractionTimestamp: ts(),
    verificationStatus: str(),
    confidenceScore: dbl(),
    isPublicLicense: bool(),
    profileId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDistributionContract = defineObject({
  apiName: "DistributionContract",
  displayName: "Distribution Contract",
  pluralDisplayName: "Distribution Contracts",
  description: "A contract defining the supply boundary between the data-source charter and the kotobase.net x402 sales platform. Governs what corpus can be delivered and under what conditions.",
  primaryKeyPropertyApiName: "contractId",
  titlePropertyApiName: "contractId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contractId: str(),
    contractName: str(),
    salesPlatform: str(),
    paymentProtocol: str(),
    boundaryDescription: str(),
    effectiveDate: ts(),
    expiresAt: ts(),
    charterId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceVerificationRun = defineObject({
  apiName: "SourceVerificationRun",
  displayName: "Source Verification Run",
  pluralDisplayName: "Source Verification Runs",
  description: "A single execution of the verify_sources pipeline that validates collected evidence artifacts against source integrity checks. Tracks exit codes and pass/fail outcomes.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    exitCode: int(),
    startedAt: ts(),
    completedAt: ts(),
    artifactsChecked: int(),
    artifactsPassed: int(),
    artifactsFailed: int(),
    profileId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorRunbook = defineObject({
  apiName: "OperatorRunbook",
  displayName: "Operator Runbook",
  pluralDisplayName: "Operator Runbooks",
  description: "An operator-facing document (e.g. docs/operator-quickstart.md) that defines the authoritative procedures for re-collecting citations, interpreting exit codes, and making judgment c",
  primaryKeyPropertyApiName: "runbookId",
  titlePropertyApiName: "runbookId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runbookId: str(),
    runbookPath: str(),
    title: str(),
    lastUpdated: ts(),
    coversReCollection: bool(),
    coversExitCodeTable: bool(),
    coversRedSourceJudgment: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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

export const linkCharterContractsDistribution = defineLink({
  apiName: "charterContractsDistribution",
  one: {
    object: objDataSourceCharter,
    metadata: {
      apiName: "distributionContracts",
      displayName: "distributionContracts",
      pluralDisplayName: "distributionContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDistributionContract,
    metadata: {
      apiName: "contractingCharter",
      displayName: "contractingCharter",
      pluralDisplayName: "contractingCharter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "charterId",
});

export const linkProfileTriggersVerification = defineLink({
  apiName: "profileTriggersVerification",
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
      apiName: "triggeringProfile",
      displayName: "triggeringProfile",
      pluralDisplayName: "triggeringProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "profileId",
});

export const linkRunbookGuidesCharter = defineLink({
  apiName: "runbookGuidesCharter",
  one: {
    object: objOperatorRunbook,
    metadata: {
      apiName: "guidedCharters",
      displayName: "guidedCharters",
      pluralDisplayName: "guidedCharters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDataSourceCharter,
    metadata: {
      apiName: "guidingRunbook",
      displayName: "guidingRunbook",
      pluralDisplayName: "guidingRunbook",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runbookId",
});

export const actionActivateCollectionProfile = defineCreateObjectAction({
  objectType: objCorpusCollectionProfile,
  apiName: "activate-collection-profile",
  displayName: "Activate Collection Profile",
  description: "Enable a Hermes corpus collection profile to begin scheduled data collection. Sets isActive to true and validates that the profile has valid config.yaml, SOUL.md, and cron/jobs.jso",
  status: "active",
  parameterConfiguration: {
    profileId: reqStr(),
    profileName: reqStr(),
    sourceType: reqStr(),
    licenseType: reqStr(),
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
  description: "Disable a corpus collection profile, halting all scheduled runs. Requires explicit operator acknowledgment and logs the deactivation timestamp.",
  status: "active",
  parameterConfiguration: {
    profileId: reqStr(),
    profileName: reqStr(),
    sourceType: reqStr(),
    licenseType: reqStr(),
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
  description: "Promote a verified evidence artifact from pending state to verified state, making it eligible for inclusion in the distribution corpus. Requires confidenceScore >= 0.85 and isPubli",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    sourceUrl: reqStr(),
    normalizedContent: reqStr(),
    extractionTimestamp: reqTs(),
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
  description: "Reject an evidence artifact that failed verification or was found to violate boundary conditions. Moves the artifact to rejected state and records the rejection reason.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    sourceUrl: reqStr(),
    normalizedContent: reqStr(),
    extractionTimestamp: reqTs(),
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
  description: "Trigger a new verification run against all active evidence artifacts for a given collection profile. Records exit code, pass/fail counts, and timestamps.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    exitCode: reqInt(),
    startedAt: reqTs(),
    completedAt: reqTs(),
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
  description: "Extend the effective period of a distribution contract with kotobase.net x402. Validates that boundary conditions are still met and updates expiresAt.",
  status: "active",
  parameterConfiguration: {
    contractId: reqStr(),
    contractName: reqStr(),
    salesPlatform: reqStr(),
    paymentProtocol: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
