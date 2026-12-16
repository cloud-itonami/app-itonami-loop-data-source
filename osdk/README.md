<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-loop-data-source — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-data-source-v1`
- **Display Name**: Itonami Data Source Charter
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiLoopDataSourceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiLoopDataSourceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DataSourceCharter` (PK: `charterId`) — Top-level charter declaring jurisdiction, boundaries, and distribution commitments for the itonami data-source business. Owned by the loop-data-source repo; does not execute collec
- `CorpusCollectionProfile` (PK: `profileId`) — Hermes profile descriptor for a specific corpus bot (market-intel or gleif). Defines collection scope, cron schedule, and activation state.
- `EvidenceArtifact` (PK: `artifactId`) — Immutable artifact produced by a corpus bot during collection. Carries a validation digest and lifecycle state (pending, promoted, rejected).
- `SourceVerificationRun` (PK: `runId`) — A single execution of the verify_sources pipeline against a corpus collection profile. Tracks exit code (0=pass, 1=fail, 2=partial) and verification outcome.
- `DistributionContract` (PK: `contractId`) — Contractual commitment for delivering a corpus to a buyer via kotobase.net x402. Defines scope, renewal terms, and egress boundaries.
- `OperatorRunbook` (PK: `runbookId`) — Operational procedure document for human operators. Covers citation re-checking, exit-code interpretation, red-flag decision tables, and buyer commitment boundaries.
