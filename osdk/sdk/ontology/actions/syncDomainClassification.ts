import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncDomainClassification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    domainKey: {
      displayName: 'DomainKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    domainLabel: {
      displayName: 'DomainLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    recordCount: {
      displayName: 'RecordCount';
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
   * Synchronizes the record count and metadata for a fund domain classification against the latest seed output.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domainKey: ActionParam.PrimitiveType<'string'>;

    readonly domainLabel: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly recordCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Synchronizes the record count and metadata for a fund domain classification against the latest seed output.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncDomainClassification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncDomainClassification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Synchronizes the record count and metadata for a fund domain classification against the latest seed output.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} domainKey
 * @param {ActionParam.PrimitiveType<"string">} domainLabel
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"integer">} recordCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncDomainClassification extends ActionDefinition<syncDomainClassification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncDomainClassification';
    description: 'Synchronizes the record count and metadata for a fund domain classification against the latest seed output.';
    displayName: 'Sync Domain Classification';
    modifiedEntities: {
      FundDomainClassification: {
        created: true;
        modified: false;
      };
    };
    parameters: syncDomainClassification.ParamsDefinition;
    rid: 'ri.action.sync-domain-classification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-domain-classification';

    signatures: syncDomainClassification.Signatures;
  };
  apiName: 'syncDomainClassification';
  type: 'action';
  unsanitizedApiName: 'sync-domain-classification';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncDomainClassification: syncDomainClassification = {
  apiName: 'syncDomainClassification',
  type: 'action',
  unsanitizedApiName: 'sync-domain-classification',
  osdkMetadata: $osdkMetadata,
};
