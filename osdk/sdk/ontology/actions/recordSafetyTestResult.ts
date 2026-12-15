import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSafetyTestResult {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    testDate: {
      displayName: 'TestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    testerId: {
      displayName: 'TesterId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    testResult: {
      displayName: 'TestResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testVoltage: {
      displayName: 'TestVoltage';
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
   * Log the outcome of a dielectric-withstand or functional safety test for a batch.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly testDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly testerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly testResult: ActionParam.PrimitiveType<'string'>;

    readonly testVoltage: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log the outcome of a dielectric-withstand or functional safety test for a batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSafetyTestResult.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSafetyTestResult.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log the outcome of a dielectric-withstand or functional safety test for a batch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} testDate
 * @param {ActionParam.PrimitiveType<"string">} [testerId]
 * @param {ActionParam.PrimitiveType<"string">} testResult
 * @param {ActionParam.PrimitiveType<"integer">} testVoltage
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordSafetyTestResult extends ActionDefinition<recordSafetyTestResult.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSafetyTestResult';
    description: 'Log the outcome of a dielectric-withstand or functional safety test for a batch.';
    displayName: 'Record Safety Test Result';
    modifiedEntities: {
      SafetyTestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSafetyTestResult.ParamsDefinition;
    rid: 'ri.action.record-safety-test-result';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-safety-test-result';

    signatures: recordSafetyTestResult.Signatures;
  };
  apiName: 'recordSafetyTestResult';
  type: 'action';
  unsanitizedApiName: 'record-safety-test-result';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSafetyTestResult: recordSafetyTestResult = {
  apiName: 'recordSafetyTestResult',
  type: 'action',
  unsanitizedApiName: 'record-safety-test-result',
  osdkMetadata: $osdkMetadata,
};
