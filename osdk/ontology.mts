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

export const objFundBaselineRecord = defineObject({
  apiName: "FundBaselineRecord",
  displayName: "Fund Baseline Record",
  pluralDisplayName: "Fund Baseline Records",
  description: "A single baseline record for an investment fund entity (sovereign, mutual, pension, private, government, or allocator) as defined in the seed manifest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fundName: str(),
    fundType: str(),
    aumAmount: dbl(),
    isicCode: str(),
    lastUpdated: ts(),
    runId: str(),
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

export const objFundDomainClassification = defineObject({
  apiName: "FundDomainClassification",
  displayName: "Fund Domain Classification",
  pluralDisplayName: "Fund Domain Classifications",
  description: "A classification entry mapping a fund domain to its ISIC Rev.5 code and registry catalog metadata.",
  primaryKeyPropertyApiName: "classificationId",
  titlePropertyApiName: "classificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    classificationId: str(),
    domainKey: str(),
    isicRev5Code: str(),
    registryCatalogEntry: str(),
    syncedAt: ts(),
    entityId: str(),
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

export const objBlueprintDefinition = defineObject({
  apiName: "BlueprintDefinition",
  displayName: "Blueprint Definition",
  pluralDisplayName: "Blueprint Definitions",
  description: "A blueprint definition record containing domain metadata, ISIC classification, and structural constraints for the fund baseline domain.",
  primaryKeyPropertyApiName: "blueprintId",
  titlePropertyApiName: "blueprintId",
  implementsInterfaces: interfaceMapping,
  properties: {
    blueprintId: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    domainPath: str(),
    registeredAt: ts(),
    classificationId: str(),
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

export const objSeedExecutionRun = defineObject({
  apiName: "SeedExecutionRun",
  displayName: "Seed Execution Run",
  pluralDisplayName: "Seed Execution Runs",
  description: "A record of a single seed execution run, tracking record counts, validation digest, and execution outcome.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    recordCount: int(),
    startedAt: ts(),
    completedAt: ts(),
    suiteId: str(),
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

export const objTestAssertionSuite = defineObject({
  apiName: "TestAssertionSuite",
  displayName: "Test Assertion Suite",
  pluralDisplayName: "Test Assertion Suites",
  description: "A test assertion suite record capturing the expected and actual results of seed validation tests.",
  primaryKeyPropertyApiName: "suiteId",
  titlePropertyApiName: "suiteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    suiteId: str(),
    suiteName: str(),
    totalTests: int(),
    totalAssertions: int(),
    allPassed: bool(),
    executedAt: ts(),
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

export const objOperatorQuickstartDoc = defineObject({
  apiName: "OperatorQuickstartDoc",
  displayName: "Operator Quickstart Document",
  pluralDisplayName: "Operator Quickstart Documents",
  description: "A documentation artifact recording the operator quickstart guide with measured capabilities and constraints.",
  primaryKeyPropertyApiName: "docId",
  titlePropertyApiName: "docId",
  implementsInterfaces: interfaceMapping,
  properties: {
    docId: str(),
    docPath: str(),
    contentHash: str(),
    lastVerifiedAt: ts(),
    blueprintId: str(),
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

export const linkFundBaselineBelongsToClassification = defineLink({
  apiName: "fundBaselineBelongsToClassification",
  one: {
    object: objFundBaselineRecord,
    metadata: {
      apiName: "baselineRecords",
      displayName: "baselineRecords",
      pluralDisplayName: "baselineRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFundDomainClassification,
    metadata: {
      apiName: "classification",
      displayName: "classification",
      pluralDisplayName: "classification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClassificationGovernedByBlueprint = defineLink({
  apiName: "classificationGovernedByBlueprint",
  one: {
    object: objFundDomainClassification,
    metadata: {
      apiName: "domainClassifications",
      displayName: "domainClassifications",
      pluralDisplayName: "domainClassifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "governingBlueprint",
      displayName: "governingBlueprint",
      pluralDisplayName: "governingBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "classificationId",
});

export const linkSeedRunProducesBaselineRecords = defineLink({
  apiName: "seedRunProducesBaselineRecords",
  one: {
    object: objSeedExecutionRun,
    metadata: {
      apiName: "producedRecords",
      displayName: "producedRecords",
      pluralDisplayName: "producedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFundBaselineRecord,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkTestSuiteValidatesSeedRun = defineLink({
  apiName: "testSuiteValidatesSeedRun",
  one: {
    object: objTestAssertionSuite,
    metadata: {
      apiName: "validatingSuites",
      displayName: "validatingSuites",
      pluralDisplayName: "validatingSuites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeedExecutionRun,
    metadata: {
      apiName: "validatedRun",
      displayName: "validatedRun",
      pluralDisplayName: "validatedRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "suiteId",
});

export const linkBlueprintReferencesQuickstartDoc = defineLink({
  apiName: "blueprintReferencesQuickstartDoc",
  one: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "referencedDocs",
      displayName: "referencedDocs",
      pluralDisplayName: "referencedDocs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorQuickstartDoc,
    metadata: {
      apiName: "referencingBlueprint",
      displayName: "referencingBlueprint",
      pluralDisplayName: "referencingBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "blueprintId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "fundBaselineRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "fundBaselineRegistryGovernedRecords",
      displayName: "fundBaselineRegistryGovernedRecords",
      pluralDisplayName: "fundBaselineRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFundBaselineRecord,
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
  apiName: "fundBaselineRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "fundBaselineRegistryDomainItems",
      displayName: "fundBaselineRegistryDomainItems",
      pluralDisplayName: "fundBaselineRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFundBaselineRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterBlueprintDefinition = defineCreateObjectAction({
  objectType: objBlueprintDefinition,
  apiName: "register-blueprint-definition",
  displayName: "Register Blueprint Definition",
  description: "Registers a new blueprint definition with ISIC Rev.5 classification and domain path metadata.",
  status: "active",
  parameterConfiguration: {
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    isicRev5Code: reqStr(),
    domainPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSeedBaselineRecords = defineCreateObjectAction({
  objectType: objFundBaselineRecord,
  apiName: "seed-baseline-records",
  displayName: "Seed Baseline Records",
  description: "Writes fund baseline records to the PDS from the seed manifest, creating a new SeedExecutionRun.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fundName: reqStr(),
    fundType: reqStr(),
    aumAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncDomainClassification = defineCreateObjectAction({
  objectType: objFundDomainClassification,
  apiName: "sync-domain-classification",
  displayName: "Sync Domain Classification",
  description: "Synchronizes domain classification entries against the ISIC Rev.5 structure table source.",
  status: "active",
  parameterConfiguration: {
    classificationId: reqStr(),
    domainKey: reqStr(),
    isicRev5Code: reqStr(),
    registryCatalogEntry: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunTestAssertions = defineCreateObjectAction({
  objectType: objTestAssertionSuite,
  apiName: "run-test-assertions",
  displayName: "Run Test Assertions",
  description: "Executes the test assertion suite against the current seed output and records pass/fail results.",
  status: "active",
  parameterConfiguration: {
    suiteId: reqStr(),
    suiteName: reqStr(),
    totalTests: reqInt(),
    totalAssertions: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInspectSeedContents = defineCreateObjectAction({
  objectType: objSeedExecutionRun,
  apiName: "inspect-seed-contents",
  displayName: "Inspect Seed Contents",
  description: "Counts and summarizes seed contents without transmitting records to the PDS.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    recordCount: reqInt(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
