import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace seedBaselineRecords {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeFlag: {
      displayName: 'ActiveFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    fundDomain: {
      displayName: 'FundDomain';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fundName: {
      displayName: 'FundName';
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
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seedTimestamp: {
      displayName: 'SeedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Writes fund baseline records to the PDS using the seed.ts script, covering all six public fund domains.
   */
  export interface Params {
    readonly activeFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fundDomain: ActionParam.PrimitiveType<'string'>;

    readonly fundName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly seedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Writes fund baseline records to the PDS using the seed.ts script, covering all six public fund domains.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: seedBaselineRecords.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<seedBaselineRecords.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Writes fund baseline records to the PDS using the seed.ts script, covering all six public fund domains.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fundDomain
 * @param {ActionParam.PrimitiveType<"string">} fundName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [seedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface seedBaselineRecords extends ActionDefinition<seedBaselineRecords.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'seedBaselineRecords';
    description: 'Writes fund baseline records to the PDS using the seed.ts script, covering all six public fund domains.';
    displayName: 'Seed Baseline Records';
    modifiedEntities: {
      FundBaselineRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: seedBaselineRecords.ParamsDefinition;
    rid: 'ri.action.seed-baseline-records';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seed-baseline-records';

    signatures: seedBaselineRecords.Signatures;
  };
  apiName: 'seedBaselineRecords';
  type: 'action';
  unsanitizedApiName: 'seed-baseline-records';
  osdkMetadata: typeof $osdkMetadata;
}

export const seedBaselineRecords: seedBaselineRecords = {
  apiName: 'seedBaselineRecords',
  type: 'action',
  unsanitizedApiName: 'seed-baseline-records',
  osdkMetadata: $osdkMetadata,
};
