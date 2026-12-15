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
    allPassedFlag: {
      displayName: 'AllPassedFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    assertionCount: {
      displayName: 'AssertionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    suiteName: {
      displayName: 'SuiteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testCount: {
      displayName: 'TestCount';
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
   * Executes the test suite via kbb to validate that seed output matches expected contracts.
   */
  export interface Params {
    readonly allPassedFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly assertionCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly suiteName: ActionParam.PrimitiveType<'string'>;

    readonly testCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the test suite via kbb to validate that seed output matches expected contracts.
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
 * Executes the test suite via kbb to validate that seed output matches expected contracts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [allPassedFlag]
 * @param {ActionParam.PrimitiveType<"integer">} assertionCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunAt]
 * @param {ActionParam.PrimitiveType<"string">} suiteName
 * @param {ActionParam.PrimitiveType<"integer">} testCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runTestAssertions extends ActionDefinition<runTestAssertions.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runTestAssertions';
    description: 'Executes the test suite via kbb to validate that seed output matches expected contracts.';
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
