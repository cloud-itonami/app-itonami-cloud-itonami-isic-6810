import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { ItonamiFudosanHoikiItonamiCapabilitiesItem } from '../objects/ItonamiFudosanHoikiItonamiCapabilitiesItem.js';

export namespace modifyItonamiFudosanHoikiItonamiCapabilitiesItem {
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
      type: ActionMetadata.DataType.Object<ItonamiFudosanHoikiItonamiCapabilitiesItem>;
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

    readonly objectToModifyParameter: ActionParam.ObjectType<ItonamiFudosanHoikiItonamiCapabilitiesItem>;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: modifyItonamiFudosanHoikiItonamiCapabilitiesItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<modifyItonamiFudosanHoikiItonamiCapabilitiesItem.Params>,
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
 * @param {ActionParam.ObjectType<ItonamiFudosanHoikiItonamiCapabilitiesItem>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [title]
 */
export interface modifyItonamiFudosanHoikiItonamiCapabilitiesItem extends ActionDefinition<modifyItonamiFudosanHoikiItonamiCapabilitiesItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'modifyItonamiFudosanHoikiItonamiCapabilitiesItem';
    description: '';
    displayName: 'Modify ItonamiFudosanHoikiItonami :capabilities Item';
    modifiedEntities: {
      ItonamiFudosanHoikiItonamiCapabilitiesItem: {
        created: false;
        modified: true;
      };
    };
    parameters: modifyItonamiFudosanHoikiItonamiCapabilitiesItem.ParamsDefinition;
    rid: 'ri.action.modify-itonami-fudosan-hoiki-itonami-capabilities-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'modify-itonami-fudosan-hoiki-itonami-capabilities-item';

    signatures: modifyItonamiFudosanHoikiItonamiCapabilitiesItem.Signatures;
  };
  apiName: 'modifyItonamiFudosanHoikiItonamiCapabilitiesItem';
  type: 'action';
  unsanitizedApiName: 'modify-itonami-fudosan-hoiki-itonami-capabilities-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const modifyItonamiFudosanHoikiItonamiCapabilitiesItem: modifyItonamiFudosanHoikiItonamiCapabilitiesItem = {
  apiName: 'modifyItonamiFudosanHoikiItonamiCapabilitiesItem',
  type: 'action',
  unsanitizedApiName: 'modify-itonami-fudosan-hoiki-itonami-capabilities-item',
  osdkMetadata: $osdkMetadata,
};
