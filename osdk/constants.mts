export const REPO_FULL_NAME = "cloud-itonami/app-itonami-loop-data-source" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-data-source-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiloopdatasource" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLoopDataSource" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Data Source Charter" as const;
export const ONTOLOGY_SUMMARY = "Ontology governing the itonami data-source business: public-licence research corpus collection (SEC market-intel, GLEIF LEI), evidence artifacts, distribution contracts, and operator runbooks under th" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiLoopDataSourceToRepositoryAnchor",
    "fromObject": "DataSourceCharter",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiLoopDataSourceToCanonicalParent",
    "fromObject": "DataSourceCharter",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-loop-data-source-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DataSourceCharter": "charterId",
  "CorpusCollectionProfile": "profileId",
  "EvidenceArtifact": "artifactId",
  "SourceVerificationRun": "runId",
  "DistributionContract": "contractId",
  "OperatorRunbook": "runbookId"
} as const;
export const ACTION_BINDINGS = {
  "activate-collection-profile": {
    "objectType": "CorpusCollectionProfile",
    "primaryKey": "profileId"
  },
  "deactivate-collection-profile": {
    "objectType": "CorpusCollectionProfile",
    "primaryKey": "profileId"
  },
  "execute-source-verification": {
    "objectType": "SourceVerificationRun",
    "primaryKey": "runId"
  },
  "promote-evidence-artifact": {
    "objectType": "EvidenceArtifact",
    "primaryKey": "artifactId"
  },
  "reject-evidence-artifact": {
    "objectType": "EvidenceArtifact",
    "primaryKey": "artifactId"
  },
  "renew-distribution-contract": {
    "objectType": "DistributionContract",
    "primaryKey": "contractId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
