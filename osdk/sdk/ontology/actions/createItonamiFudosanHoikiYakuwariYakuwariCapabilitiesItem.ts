import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem {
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

    readonly capability?: ActionParam.PrimitiveType<'string'> | null;

    readonly decision?: ActionParam.PrimitiveType<'string'> | null;

    readonly note?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: createItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem.Params>,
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
 * @param {ActionParam.PrimitiveType<"string">} [recordId]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 */
export interface createItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem extends ActionDefinition<createItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem';
    description: '';
    displayName: 'Create ItonamiFudosanHoikiYakuwari :yakuwari/capabilities Item';
    modifiedEntities: {
      ItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem: {
        created: true;
        modified: false;
      };
    };
    parameters: createItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem.ParamsDefinition;
    rid: 'ri.action.create-itonami-fudosan-hoiki-yakuwari-yakuwari-capabilities-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-itonami-fudosan-hoiki-yakuwari-yakuwari-capabilities-item';

    signatures: createItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem.Signatures;
  };
  apiName: 'createItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem';
  type: 'action';
  unsanitizedApiName: 'create-itonami-fudosan-hoiki-yakuwari-yakuwari-capabilities-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const createItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem: createItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem =
  {
    apiName: 'createItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem',
    type: 'action',
    unsanitizedApiName: 'create-itonami-fudosan-hoiki-yakuwari-yakuwari-capabilities-item',
    osdkMetadata: $osdkMetadata,
  };
