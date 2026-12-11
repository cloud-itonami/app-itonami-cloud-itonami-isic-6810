import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createPhysaiIsic6810ItonamiRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    bundle: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    capabilities: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cron: {
      displayName: 'ItonamiBlueprintRobotics';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    inference: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    itonamiSchema: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    placement: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    profileDescription: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    profileId: {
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
    runtime: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    state: {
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

    readonly bundle?: ActionParam.PrimitiveType<'string'> | null;

    readonly capabilities?: ActionParam.PrimitiveType<'string'> | null;

    readonly cron?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly inference?: ActionParam.PrimitiveType<'string'> | null;

    readonly itonamiSchema?: ActionParam.PrimitiveType<'string'> | null;

    readonly placement?: ActionParam.PrimitiveType<'string'> | null;

    readonly profileDescription?: ActionParam.PrimitiveType<'string'> | null;

    readonly profileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runtime?: ActionParam.PrimitiveType<'string'> | null;

    readonly state?: ActionParam.PrimitiveType<'string'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: createPhysaiIsic6810ItonamiRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createPhysaiIsic6810ItonamiRecord.Params>,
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
 * @param {ActionParam.PrimitiveType<"string">} [bundle]
 * @param {ActionParam.PrimitiveType<"string">} [capabilities]
 * @param {ActionParam.PrimitiveType<"boolean">} [cron]
 * @param {ActionParam.PrimitiveType<"string">} [inference]
 * @param {ActionParam.PrimitiveType<"string">} [itonamiSchema]
 * @param {ActionParam.PrimitiveType<"string">} [placement]
 * @param {ActionParam.PrimitiveType<"string">} [profileDescription]
 * @param {ActionParam.PrimitiveType<"string">} [profileId]
 * @param {ActionParam.PrimitiveType<"string">} [recordId]
 * @param {ActionParam.PrimitiveType<"string">} [runtime]
 * @param {ActionParam.PrimitiveType<"string">} [state]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 */
export interface createPhysaiIsic6810ItonamiRecord extends ActionDefinition<createPhysaiIsic6810ItonamiRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createPhysaiIsic6810ItonamiRecord';
    description: '';
    displayName: 'Create PhysaiIsic6810Itonami Record';
    modifiedEntities: {
      PhysaiIsic6810ItonamiRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: createPhysaiIsic6810ItonamiRecord.ParamsDefinition;
    rid: 'ri.action.create-physai-isic6810-itonami-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-physai-isic6810-itonami-record';

    signatures: createPhysaiIsic6810ItonamiRecord.Signatures;
  };
  apiName: 'createPhysaiIsic6810ItonamiRecord';
  type: 'action';
  unsanitizedApiName: 'create-physai-isic6810-itonami-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const createPhysaiIsic6810ItonamiRecord: createPhysaiIsic6810ItonamiRecord = {
  apiName: 'createPhysaiIsic6810ItonamiRecord',
  type: 'action',
  unsanitizedApiName: 'create-physai-isic6810-itonami-record',
  osdkMetadata: $osdkMetadata,
};
