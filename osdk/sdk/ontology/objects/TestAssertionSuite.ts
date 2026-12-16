import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SeedExecutionRun } from './SeedExecutionRun.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TestAssertionSuite {
  export type PropertyKeys =
    | 'allPassed'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executedAt'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'suiteId'
    | 'suiteName'
    | 'totalAssertions'
    | 'totalTests'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly validatingSuites: SeedExecutionRun.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllPassed'
     */
    readonly allPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutedAt'
     */
    readonly executedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuiteId'
     */
    readonly suiteId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SuiteName'
     */
    readonly suiteName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalAssertions'
     */
    readonly totalAssertions: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalTests'
     */
    readonly totalTests: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TestAssertionSuite, TestAssertionSuite.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TestAssertionSuite.Props = keyof TestAssertionSuite.Props,
  > = $Osdk.Instance<TestAssertionSuite, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TestAssertionSuite.Props = keyof TestAssertionSuite.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TestAssertionSuite extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TestAssertionSuite';
  primaryKeyApiName: 'suiteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TestAssertionSuite.ObjectSet;
    props: TestAssertionSuite.Props;
    linksType: TestAssertionSuite.Links;
    strictProps: TestAssertionSuite.StrictProps;
    requiredProps: 'suiteId';
    apiName: 'TestAssertionSuite';
    description: 'A test assertion suite record capturing the expected and actual results of seed validation tests.';
    displayName: 'Test Assertion Suite';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      validatingSuites: $ObjectMetadata.Link<SeedExecutionRun, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'suiteId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllPassed'
       */
      allPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutedAt'
       */
      executedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuiteId'
       */
      suiteId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuiteName'
       */
      suiteName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalAssertions'
       */
      totalAssertions: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalTests'
       */
      totalTests: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TestAssertionSuite';
    status: 'ACTIVE';
    titleProperty: 'suiteId';
    type: 'object';
    visibility: undefined;
  };
}

export const TestAssertionSuite = {
  type: 'object',
  apiName: 'TestAssertionSuite',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'suiteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TestAssertionSuite',
  },
} satisfies TestAssertionSuite & { internalDoNotUseMetadata: { rid: string } } as TestAssertionSuite;
