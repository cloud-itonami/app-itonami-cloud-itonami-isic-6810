import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createJpnKyosaiS0Record {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    kyosaiPackBenefitTaxation: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    kyosaiPackHealthInformation: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    kyosaiPackInsuranceRegulation: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    kyosaiPackJurisdiction: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    kyosaiPackMutualAid: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    kyosaiPackReview: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    kyosaiPackSourcesAccessedOn: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    kyosaiPackStage: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    title: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  export interface Params {
    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly kyosaiPackBenefitTaxation?: ActionParam.PrimitiveType<'string'> | null;

    readonly kyosaiPackHealthInformation?: ActionParam.PrimitiveType<'string'> | null;

    readonly kyosaiPackInsuranceRegulation?: ActionParam.PrimitiveType<'string'> | null;

    readonly kyosaiPackJurisdiction?: ActionParam.PrimitiveType<'string'> | null;

    readonly kyosaiPackMutualAid?: ActionParam.PrimitiveType<'string'> | null;

    readonly kyosaiPackReview?: ActionParam.PrimitiveType<'string'> | null;

    readonly kyosaiPackSourcesAccessedOn?: ActionParam.PrimitiveType<'string'> | null;

    readonly kyosaiPackStage?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: createJpnKyosaiS0Record.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createJpnKyosaiS0Record.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 *
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [artifactId]
 * @param {ActionParam.PrimitiveType<"string">} [kyosaiPackBenefitTaxation]
 * @param {ActionParam.PrimitiveType<"string">} [kyosaiPackHealthInformation]
 * @param {ActionParam.PrimitiveType<"string">} [kyosaiPackInsuranceRegulation]
 * @param {ActionParam.PrimitiveType<"string">} [kyosaiPackJurisdiction]
 * @param {ActionParam.PrimitiveType<"string">} [kyosaiPackMutualAid]
 * @param {ActionParam.PrimitiveType<"string">} [kyosaiPackReview]
 * @param {ActionParam.PrimitiveType<"string">} [kyosaiPackSourcesAccessedOn]
 * @param {ActionParam.PrimitiveType<"string">} [kyosaiPackStage]
 * @param {ActionParam.PrimitiveType<"string">} [recordId]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 */
export interface createJpnKyosaiS0Record extends ActionDefinition<createJpnKyosaiS0Record.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createJpnKyosaiS0Record';
    description: '';
    displayName: 'Create JpnKyosaiS0 Record';
    modifiedEntities: {
      JpnKyosaiS0Record: {
        created: true;
        modified: false;
      };
    };
    parameters: createJpnKyosaiS0Record.ParamsDefinition;
    rid: 'ri.action.create-jpn-kyosai-s0-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-jpn-kyosai-s0-record';

    signatures: createJpnKyosaiS0Record.Signatures;
  };
  apiName: 'createJpnKyosaiS0Record';
  type: 'action';
  unsanitizedApiName: 'create-jpn-kyosai-s0-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const createJpnKyosaiS0Record: createJpnKyosaiS0Record = {
  apiName: 'createJpnKyosaiS0Record',
  type: 'action',
  unsanitizedApiName: 'create-jpn-kyosai-s0-record',
  osdkMetadata: $osdkMetadata,
};
