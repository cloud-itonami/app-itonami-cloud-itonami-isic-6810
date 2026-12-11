import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { ItonamiFudosanEigyoYakuwariRecord } from '../objects/ItonamiFudosanEigyoYakuwariRecord.js';

export namespace modifyItonamiFudosanEigyoYakuwariRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<ItonamiFudosanEigyoYakuwariRecord>;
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

    readonly objectToModifyParameter: ActionParam.ObjectType<ItonamiFudosanEigyoYakuwariRecord>;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;

    readonly yakuwariCapabilities?: ActionParam.PrimitiveType<'string'> | null;

    readonly yakuwariId?: ActionParam.PrimitiveType<'string'> | null;

    readonly yakuwariRunners?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: modifyItonamiFudosanEigyoYakuwariRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<modifyItonamiFudosanEigyoYakuwariRecord.Params>,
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
 * @param {ActionParam.ObjectType<ItonamiFudosanEigyoYakuwariRecord>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [title]
 * @param {ActionParam.PrimitiveType<"string">} [yakuwariCapabilities]
 * @param {ActionParam.PrimitiveType<"string">} [yakuwariId]
 * @param {ActionParam.PrimitiveType<"string">} [yakuwariRunners]
 */
export interface modifyItonamiFudosanEigyoYakuwariRecord extends ActionDefinition<modifyItonamiFudosanEigyoYakuwariRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'modifyItonamiFudosanEigyoYakuwariRecord';
    description: '';
    displayName: 'Modify ItonamiFudosanEigyoYakuwari Record';
    modifiedEntities: {
      ItonamiFudosanEigyoYakuwariRecord: {
        created: false;
        modified: true;
      };
    };
    parameters: modifyItonamiFudosanEigyoYakuwariRecord.ParamsDefinition;
    rid: 'ri.action.modify-itonami-fudosan-eigyo-yakuwari-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'modify-itonami-fudosan-eigyo-yakuwari-record';

    signatures: modifyItonamiFudosanEigyoYakuwariRecord.Signatures;
  };
  apiName: 'modifyItonamiFudosanEigyoYakuwariRecord';
  type: 'action';
  unsanitizedApiName: 'modify-itonami-fudosan-eigyo-yakuwari-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const modifyItonamiFudosanEigyoYakuwariRecord: modifyItonamiFudosanEigyoYakuwariRecord = {
  apiName: 'modifyItonamiFudosanEigyoYakuwariRecord',
  type: 'action',
  unsanitizedApiName: 'modify-itonami-fudosan-eigyo-yakuwari-record',
  osdkMetadata: $osdkMetadata,
};
