import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { ItonamiFudosanItonamiCapabilitiesItem } from '../objects/ItonamiFudosanItonamiCapabilitiesItem.js';

export namespace modifyItonamiFudosanItonamiCapabilitiesItem {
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
      type: ActionMetadata.DataType.Object<ItonamiFudosanItonamiCapabilitiesItem>;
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

    readonly objectToModifyParameter: ActionParam.ObjectType<ItonamiFudosanItonamiCapabilitiesItem>;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: modifyItonamiFudosanItonamiCapabilitiesItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<modifyItonamiFudosanItonamiCapabilitiesItem.Params>,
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
 * @param {ActionParam.ObjectType<ItonamiFudosanItonamiCapabilitiesItem>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [title]
 */
export interface modifyItonamiFudosanItonamiCapabilitiesItem extends ActionDefinition<modifyItonamiFudosanItonamiCapabilitiesItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'modifyItonamiFudosanItonamiCapabilitiesItem';
    description: '';
    displayName: 'Modify ItonamiFudosanItonami :capabilities Item';
    modifiedEntities: {
      ItonamiFudosanItonamiCapabilitiesItem: {
        created: false;
        modified: true;
      };
    };
    parameters: modifyItonamiFudosanItonamiCapabilitiesItem.ParamsDefinition;
    rid: 'ri.action.modify-itonami-fudosan-itonami-capabilities-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'modify-itonami-fudosan-itonami-capabilities-item';

    signatures: modifyItonamiFudosanItonamiCapabilitiesItem.Signatures;
  };
  apiName: 'modifyItonamiFudosanItonamiCapabilitiesItem';
  type: 'action';
  unsanitizedApiName: 'modify-itonami-fudosan-itonami-capabilities-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const modifyItonamiFudosanItonamiCapabilitiesItem: modifyItonamiFudosanItonamiCapabilitiesItem = {
  apiName: 'modifyItonamiFudosanItonamiCapabilitiesItem',
  type: 'action',
  unsanitizedApiName: 'modify-itonami-fudosan-itonami-capabilities-item',
  osdkMetadata: $osdkMetadata,
};
