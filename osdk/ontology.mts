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
  description: "Common governed interface for cloud-itonami/app-itonami-fm under ADR-2608130100 and ADR-0093.",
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

export const objFundBaselineRecord = defineObject({
  apiName: "FundBaselineRecord",
  displayName: "Fund Baseline Record",
  pluralDisplayName: "Fund Baseline Records",
  description: "A single baseline record for an investment fund managed under fund.etzhayyim.com, covering all six public fund domains.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fundDomain: str(),
    fundName: str(),
    isicCode: str(),
    seedTimestamp: ts(),
    activeFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFundDomainClassification = defineObject({
  apiName: "FundDomainClassification",
  displayName: "Fund Domain Classification",
  pluralDisplayName: "Fund Domain Classifications",
  description: "A classification category within the fund baseline domain, such as sovereign_fund or pension_fund.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    domainKey: str(),
    domainLabel: str(),
    recordCount: int(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeedExecutionRun = defineObject({
  apiName: "SeedExecutionRun",
  displayName: "Seed Execution Run",
  pluralDisplayName: "Seed Execution Runs",
  description: "A single execution of the seed.ts script, tracking how many records were written to the PDS.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runTimestamp: ts(),
    totalRecordsWritten: int(),
    dryRunFlag: bool(),
    executionStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTestAssertionSuite = defineObject({
  apiName: "TestAssertionSuite",
  displayName: "Test Assertion Suite",
  pluralDisplayName: "Test Assertion Suites",
  description: "A test suite from run_tests.cljk that validates seed output against expected contracts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suiteName: str(),
    testCount: int(),
    assertionCount: int(),
    lastRunAt: ts(),
    allPassedFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintDefinition = defineObject({
  apiName: "BlueprintDefinition",
  displayName: "Blueprint Definition",
  pluralDisplayName: "Blueprint Definitions",
  description: "The blueprint.edn configuration that defines the domain identity, ISIC classification, and registry metadata for this repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    domainPath: str(),
    waveNumber: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorQuickstartDoc = defineObject({
  apiName: "OperatorQuickstartDoc",
  displayName: "Operator Quickstart Document",
  pluralDisplayName: "Operator Quickstart Documents",
  description: "Documentation artifact providing measured operational guidance on what operators can and cannot do with the seed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    docPath: str(),
    lastUpdatedAt: ts(),
    hasMeasuredDataFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFundBaselineBelongsToDomain = defineLink({
  apiName: "fundBaselineBelongsToDomain",
  one: {
    object: objFundBaselineRecord,
    metadata: {
      apiName: "domainClassification",
      displayName: "domainClassification",
      pluralDisplayName: "domainClassification",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFundDomainClassification,
    metadata: {
      apiName: "baselineRecords",
      displayName: "baselineRecords",
      pluralDisplayName: "baselineRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeedRunProducedRecords = defineLink({
  apiName: "seedRunProducedRecords",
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
  manyForeignKeyProperty: "entityId",
});

export const linkTestSuiteValidatesSeed = defineLink({
  apiName: "testSuiteValidatesSeed",
  one: {
    object: objTestAssertionSuite,
    metadata: {
      apiName: "validatingSuite",
      displayName: "validatingSuite",
      pluralDisplayName: "validatingSuite",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeedExecutionRun,
    metadata: {
      apiName: "validatedRuns",
      displayName: "validatedRuns",
      pluralDisplayName: "validatedRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlueprintDefinesDomain = defineLink({
  apiName: "blueprintDefinesDomain",
  one: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "domainClassifications",
      displayName: "domainClassifications",
      pluralDisplayName: "domainClassifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFundDomainClassification,
    metadata: {
      apiName: "definingBlueprint",
      displayName: "definingBlueprint",
      pluralDisplayName: "definingBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQuickstartDocCoversBlueprint = defineLink({
  apiName: "quickstartDocCoversBlueprint",
  one: {
    object: objOperatorQuickstartDoc,
    metadata: {
      apiName: "coveredBlueprint",
      displayName: "coveredBlueprint",
      pluralDisplayName: "coveredBlueprint",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "coveringDocs",
      displayName: "coveringDocs",
      pluralDisplayName: "coveringDocs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSeedBaselineRecords = defineCreateObjectAction({
  objectType: objFundBaselineRecord,
  apiName: "seed-baseline-records",
  displayName: "Seed Baseline Records",
  description: "Writes fund baseline records to the PDS using the seed.ts script, covering all six public fund domains.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fundDomain: reqStr(),
    fundName: reqStr(),
    isicCode: reqStr(),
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
  description: "Counts what the seed script would write without actually submitting, using inspect_seed.cljk.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runTimestamp: reqTs(),
    totalRecordsWritten: reqInt(),
    dryRunFlag: reqBool(),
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
  description: "Executes the test suite via kbb to validate that seed output matches expected contracts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    suiteName: reqStr(),
    testCount: reqInt(),
    assertionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterBlueprintDefinition = defineCreateObjectAction({
  objectType: objBlueprintDefinition,
  apiName: "register-blueprint-definition",
  displayName: "Register Blueprint Definition",
  description: "Registers or updates the blueprint.edn metadata in the itonami registry catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    isicRev5Code: reqStr(),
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
  description: "Synchronizes the record count and metadata for a fund domain classification against the latest seed output.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    domainKey: reqStr(),
    domainLabel: reqStr(),
    recordCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
