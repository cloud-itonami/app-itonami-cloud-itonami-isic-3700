import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateAdvisoryRecommendation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAccepted: {
      displayName: 'IsAccepted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recommendationType: {
      displayName: 'RecommendationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceIntakeId: {
      displayName: 'SourceIntakeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Produce an advisory recommendation from the SewerOpsAdvisor based on intake data and historical operational patterns.
   */
  export interface Params {
    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAccepted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recommendationType: ActionParam.PrimitiveType<'string'>;

    readonly sourceIntakeId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produce an advisory recommendation from the SewerOpsAdvisor based on intake data and historical operational patterns.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateAdvisoryRecommendation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateAdvisoryRecommendation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produce an advisory recommendation from the SewerOpsAdvisor based on intake data and historical operational patterns.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAccepted]
 * @param {ActionParam.PrimitiveType<"string">} recommendationType
 * @param {ActionParam.PrimitiveType<"string">} sourceIntakeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateAdvisoryRecommendation extends ActionDefinition<generateAdvisoryRecommendation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateAdvisoryRecommendation';
    description: 'Produce an advisory recommendation from the SewerOpsAdvisor based on intake data and historical operational patterns.';
    displayName: 'Generate Advisory Recommendation';
    modifiedEntities: {
      AdvisoryRecommendation: {
        created: true;
        modified: false;
      };
    };
    parameters: generateAdvisoryRecommendation.ParamsDefinition;
    rid: 'ri.action.generate-advisory-recommendation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-advisory-recommendation';

    signatures: generateAdvisoryRecommendation.Signatures;
  };
  apiName: 'generateAdvisoryRecommendation';
  type: 'action';
  unsanitizedApiName: 'generate-advisory-recommendation';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateAdvisoryRecommendation: generateAdvisoryRecommendation = {
  apiName: 'generateAdvisoryRecommendation',
  type: 'action',
  unsanitizedApiName: 'generate-advisory-recommendation',
  osdkMetadata: $osdkMetadata,
};
