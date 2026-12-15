export const REPO_FULL_NAME = "cloud-itonami/app-itonami-loop-data-source" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-data-source-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiloopdatasource" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLoopDataSource" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Data Source Charter Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the itonami data-source business unit: charter governance, corpus collection profiles, evidence artifacts, and distribution contracts for SEC market-intel and GLEIF LEI research data sold" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "DistributionContract": "contractId",
  "SourceVerificationRun": "runId",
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
  "promote-evidence-artifact": {
    "objectType": "EvidenceArtifact",
    "primaryKey": "artifactId"
  },
  "reject-evidence-artifact": {
    "objectType": "EvidenceArtifact",
    "primaryKey": "artifactId"
  },
  "execute-source-verification": {
    "objectType": "SourceVerificationRun",
    "primaryKey": "runId"
  },
  "renew-distribution-contract": {
    "objectType": "DistributionContract",
    "primaryKey": "contractId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
