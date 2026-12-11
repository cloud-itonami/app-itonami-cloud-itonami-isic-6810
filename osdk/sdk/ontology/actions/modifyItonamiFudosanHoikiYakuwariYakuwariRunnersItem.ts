import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { ItonamiFudosanHoikiYakuwariYakuwariRunnersItem } from '../objects/ItonamiFudosanHoikiYakuwariYakuwariRunnersItem.js';

export namespace modifyItonamiFudosanHoikiYakuwariYakuwariRunnersItem {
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
      type: ActionMetadata.DataType.Object<ItonamiFudosanHoikiYakuwariYakuwariRunnersItem>;
    };
    runner: {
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
    weight: {
      displayName: 'Weight';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  export interface Params {
    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<ItonamiFudosanHoikiYakuwariYakuwariRunnersItem>;

    readonly runner?: ActionParam.PrimitiveType<'string'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;

    readonly weight?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: modifyItonamiFudosanHoikiYakuwariYakuwariRunnersItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<modifyItonamiFudosanHoikiYakuwariYakuwariRunnersItem.Params>,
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
 * @param {ActionParam.ObjectType<ItonamiFudosanHoikiYakuwariYakuwariRunnersItem>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [runner]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 * @param {ActionParam.PrimitiveType<"integer">} [weight]
 */
export interface modifyItonamiFudosanHoikiYakuwariYakuwariRunnersItem extends ActionDefinition<modifyItonamiFudosanHoikiYakuwariYakuwariRunnersItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'modifyItonamiFudosanHoikiYakuwariYakuwariRunnersItem';
    description: '';
    displayName: 'Modify ItonamiFudosanHoikiYakuwari :yakuwari/runners Item';
    modifiedEntities: {
      ItonamiFudosanHoikiYakuwariYakuwariRunnersItem: {
        created: false;
        modified: true;
      };
    };
    parameters: modifyItonamiFudosanHoikiYakuwariYakuwariRunnersItem.ParamsDefinition;
    rid: 'ri.action.modify-itonami-fudosan-hoiki-yakuwari-yakuwari-runners-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'modify-itonami-fudosan-hoiki-yakuwari-yakuwari-runners-item';

    signatures: modifyItonamiFudosanHoikiYakuwariYakuwariRunnersItem.Signatures;
  };
  apiName: 'modifyItonamiFudosanHoikiYakuwariYakuwariRunnersItem';
  type: 'action';
  unsanitizedApiName: 'modify-itonami-fudosan-hoiki-yakuwari-yakuwari-runners-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const modifyItonamiFudosanHoikiYakuwariYakuwariRunnersItem: modifyItonamiFudosanHoikiYakuwariYakuwariRunnersItem =
  {
    apiName: 'modifyItonamiFudosanHoikiYakuwariYakuwariRunnersItem',
    type: 'action',
    unsanitizedApiName: 'modify-itonami-fudosan-hoiki-yakuwari-yakuwari-runners-item',
    osdkMetadata: $osdkMetadata,
  };
