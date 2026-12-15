import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logSewerageIntake {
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
    flowRateLitersPerSecond: {
      displayName: 'FlowRateLitersPerSecond';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionType: {
      displayName: 'InspectionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOverflowReport: {
      displayName: 'IsOverflowReport';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reporterIdentity: {
      displayName: 'ReporterIdentity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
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
   * Create a new sewerage intake record capturing flow-rate, inspection, or maintenance data from field operations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowRateLitersPerSecond: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionType: ActionParam.PrimitiveType<'string'>;

    readonly isOverflowReport?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reporterIdentity: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new sewerage intake record capturing flow-rate, inspection, or maintenance data from field operations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logSewerageIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logSewerageIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new sewerage intake record capturing flow-rate, inspection, or maintenance data from field operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} flowRateLitersPerSecond
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inspectionType
 * @param {ActionParam.PrimitiveType<"boolean">} [isOverflowReport]
 * @param {ActionParam.PrimitiveType<"string">} reporterIdentity
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logSewerageIntake extends ActionDefinition<logSewerageIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logSewerageIntake';
    description: 'Create a new sewerage intake record capturing flow-rate, inspection, or maintenance data from field operations.';
    displayName: 'Log Sewerage Intake';
    modifiedEntities: {
      SewerageIntakeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logSewerageIntake.ParamsDefinition;
    rid: 'ri.action.log-sewerage-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-sewerage-intake';

    signatures: logSewerageIntake.Signatures;
  };
  apiName: 'logSewerageIntake';
  type: 'action';
  unsanitizedApiName: 'log-sewerage-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const logSewerageIntake: logSewerageIntake = {
  apiName: 'logSewerageIntake',
  type: 'action',
  unsanitizedApiName: 'log-sewerage-intake',
  osdkMetadata: $osdkMetadata,
};
