import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { ItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem } from '../objects/ItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem.js';

export namespace modifyItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    capability: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    decision: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    note: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<ItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem>;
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

    readonly capability?: ActionParam.PrimitiveType<'string'> | null;

    readonly decision?: ActionParam.PrimitiveType<'string'> | null;

    readonly note?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<ItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem>;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: modifyItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<modifyItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem.Params>,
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
 * @param {ActionParam.PrimitiveType<"string">} [capability]
 * @param {ActionParam.PrimitiveType<"string">} [decision]
 * @param {ActionParam.PrimitiveType<"string">} [note]
 * @param {ActionParam.ObjectType<ItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [title]
 */
export interface modifyItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem extends ActionDefinition<modifyItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'modifyItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem';
    description: '';
    displayName: 'Modify ItonamiFudosanHoikiYakuwari :yakuwari/capabilities Item';
    modifiedEntities: {
      ItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem: {
        created: false;
        modified: true;
      };
    };
    parameters: modifyItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem.ParamsDefinition;
    rid: 'ri.action.modify-itonami-fudosan-hoiki-yakuwari-yakuwari-capabilities-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'modify-itonami-fudosan-hoiki-yakuwari-yakuwari-capabilities-item';

    signatures: modifyItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem.Signatures;
  };
  apiName: 'modifyItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem';
  type: 'action';
  unsanitizedApiName: 'modify-itonami-fudosan-hoiki-yakuwari-yakuwari-capabilities-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const modifyItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem: modifyItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem =
  {
    apiName: 'modifyItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem',
    type: 'action',
    unsanitizedApiName: 'modify-itonami-fudosan-hoiki-yakuwari-yakuwari-capabilities-item',
    osdkMetadata: $osdkMetadata,
  };
