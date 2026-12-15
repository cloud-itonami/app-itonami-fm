export const REPO_FULL_NAME = "cloud-itonami/app-itonami-fm" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-fm-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fundbaselineregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiFm" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fund Baseline Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for investment fund baseline records spanning sovereign, mutual, pension, private, government, and investor fund domains as seeded by the cloud-itonami/app-itonami-fm repository." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fund-baseline-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FundBaselineRecord": "entityId",
  "FundDomainClassification": "entityId",
  "SeedExecutionRun": "entityId",
  "TestAssertionSuite": "entityId",
  "BlueprintDefinition": "entityId",
  "OperatorQuickstartDoc": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "seed-baseline-records": {
    "objectType": "FundBaselineRecord",
    "primaryKey": "entityId"
  },
  "inspect-seed-contents": {
    "objectType": "SeedExecutionRun",
    "primaryKey": "entityId"
  },
  "run-test-assertions": {
    "objectType": "TestAssertionSuite",
    "primaryKey": "entityId"
  },
  "register-blueprint-definition": {
    "objectType": "BlueprintDefinition",
    "primaryKey": "entityId"
  },
  "sync-domain-classification": {
    "objectType": "FundDomainClassification",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
