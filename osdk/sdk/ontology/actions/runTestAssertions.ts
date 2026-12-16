import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runTestAssertions {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allPassed: {
      displayName: 'AllPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    suiteId: {
      displayName: 'SuiteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    suiteName: {
      displayName: 'SuiteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalAssertions: {
      displayName: 'TotalAssertions';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalTests: {
      displayName: 'TotalTests';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Executes the test assertion suite against the current seed output and records pass/fail results.
   */
  export interface Params {
    readonly allPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly suiteId: ActionParam.PrimitiveType<'string'>;

    readonly suiteName: ActionParam.PrimitiveType<'string'>;

    readonly totalAssertions: ActionParam.PrimitiveType<'integer'>;

    readonly totalTests: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the test assertion suite against the current seed output and records pass/fail results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runTestAssertions.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runTestAssertions.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the test assertion suite against the current seed output and records pass/fail results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [allPassed]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} suiteId
 * @param {ActionParam.PrimitiveType<"string">} suiteName
 * @param {ActionParam.PrimitiveType<"integer">} totalAssertions
 * @param {ActionParam.PrimitiveType<"integer">} totalTests
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runTestAssertions extends ActionDefinition<runTestAssertions.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runTestAssertions';
    description: 'Executes the test assertion suite against the current seed output and records pass/fail results.';
    displayName: 'Run Test Assertions';
    modifiedEntities: {
      TestAssertionSuite: {
        created: true;
        modified: false;
      };
    };
    parameters: runTestAssertions.ParamsDefinition;
    rid: 'ri.action.run-test-assertions';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-test-assertions';

    signatures: runTestAssertions.Signatures;
  };
  apiName: 'runTestAssertions';
  type: 'action';
  unsanitizedApiName: 'run-test-assertions';
  osdkMetadata: typeof $osdkMetadata;
}

export const runTestAssertions: runTestAssertions = {
  apiName: 'runTestAssertions',
  type: 'action',
  unsanitizedApiName: 'run-test-assertions',
  osdkMetadata: $osdkMetadata,
};
