<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-fm — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-fm-v1`
- **Display Name**: Fund Baseline Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `fundBaselineRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `fundBaselineRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FundBaselineRecord` (PK: `entityId`) — A single baseline record for an investment fund entity (sovereign, mutual, pension, private, government, or allocator) as defined in the seed manifest.
- `FundDomainClassification` (PK: `classificationId`) — A classification entry mapping a fund domain to its ISIC Rev.5 code and registry catalog metadata.
- `BlueprintDefinition` (PK: `blueprintId`) — A blueprint definition record containing domain metadata, ISIC classification, and structural constraints for the fund baseline domain.
- `SeedExecutionRun` (PK: `runId`) — A record of a single seed execution run, tracking record counts, validation digest, and execution outcome.
- `TestAssertionSuite` (PK: `suiteId`) — A test assertion suite record capturing the expected and actual results of seed validation tests.
- `OperatorQuickstartDoc` (PK: `docId`) — A documentation artifact recording the operator quickstart guide with measured capabilities and constraints.
