import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createItonamiFudosanHoikiYakuwariRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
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
    yakuwariCapabilities: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    yakuwariId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    yakuwariRunners: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  export interface Params {
    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;

    readonly yakuwariCapabilities?: ActionParam.PrimitiveType<'string'> | null;

    readonly yakuwariId?: ActionParam.PrimitiveType<'string'> | null;

    readonly yakuwariRunners?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: createItonamiFudosanHoikiYakuwariRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createItonamiFudosanHoikiYakuwariRecord.Params>,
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
 * @param {ActionParam.PrimitiveType<"string">} [recordId]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 * @param {ActionParam.PrimitiveType<"string">} [yakuwariCapabilities]
 * @param {ActionParam.PrimitiveType<"string">} [yakuwariId]
 * @param {ActionParam.PrimitiveType<"string">} [yakuwariRunners]
 */
export interface createItonamiFudosanHoikiYakuwariRecord extends ActionDefinition<createItonamiFudosanHoikiYakuwariRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createItonamiFudosanHoikiYakuwariRecord';
    description: '';
    displayName: 'Create ItonamiFudosanHoikiYakuwari Record';
    modifiedEntities: {
      ItonamiFudosanHoikiYakuwariRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: createItonamiFudosanHoikiYakuwariRecord.ParamsDefinition;
    rid: 'ri.action.create-itonami-fudosan-hoiki-yakuwari-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-itonami-fudosan-hoiki-yakuwari-record';

    signatures: createItonamiFudosanHoikiYakuwariRecord.Signatures;
  };
  apiName: 'createItonamiFudosanHoikiYakuwariRecord';
  type: 'action';
  unsanitizedApiName: 'create-itonami-fudosan-hoiki-yakuwari-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const createItonamiFudosanHoikiYakuwariRecord: createItonamiFudosanHoikiYakuwariRecord = {
  apiName: 'createItonamiFudosanHoikiYakuwariRecord',
  type: 'action',
  unsanitizedApiName: 'create-itonami-fudosan-hoiki-yakuwari-record',
  osdkMetadata: $osdkMetadata,
};
