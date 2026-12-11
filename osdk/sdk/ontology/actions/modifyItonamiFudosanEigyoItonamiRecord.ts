import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { ItonamiFudosanEigyoItonamiRecord } from '../objects/ItonamiFudosanEigyoItonamiRecord.js';

export namespace modifyItonamiFudosanEigyoItonamiRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agentKind: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    authority: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    awaiBusiness: {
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
    ids: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    inference: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    invocation: {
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
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<ItonamiFudosanEigyoItonamiRecord>;
    };
    orgGithub: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    orgPath: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    orgUnit: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    orgWorld: {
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
    profileHermesCompatible: {
      displayName: 'ItonamiBlueprintRobotics';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    profileId: {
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
    readonly agentKind?: ActionParam.PrimitiveType<'string'> | null;

    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly authority?: ActionParam.PrimitiveType<'string'> | null;

    readonly awaiBusiness?: ActionParam.PrimitiveType<'string'> | null;

    readonly bundle?: ActionParam.PrimitiveType<'string'> | null;

    readonly capabilities?: ActionParam.PrimitiveType<'string'> | null;

    readonly cron?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ids?: ActionParam.PrimitiveType<'string'> | null;

    readonly inference?: ActionParam.PrimitiveType<'string'> | null;

    readonly invocation?: ActionParam.PrimitiveType<'string'> | null;

    readonly itonamiSchema?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<ItonamiFudosanEigyoItonamiRecord>;

    readonly orgGithub?: ActionParam.PrimitiveType<'string'> | null;

    readonly orgPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly orgUnit?: ActionParam.PrimitiveType<'string'> | null;

    readonly orgWorld?: ActionParam.PrimitiveType<'string'> | null;

    readonly placement?: ActionParam.PrimitiveType<'string'> | null;

    readonly profileDescription?: ActionParam.PrimitiveType<'string'> | null;

    readonly profileHermesCompatible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly profileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runtime?: ActionParam.PrimitiveType<'string'> | null;

    readonly state?: ActionParam.PrimitiveType<'string'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: modifyItonamiFudosanEigyoItonamiRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<modifyItonamiFudosanEigyoItonamiRecord.Params>,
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
 * @param {ActionParam.PrimitiveType<"string">} [agentKind]
 * @param {ActionParam.PrimitiveType<"string">} [artifactId]
 * @param {ActionParam.PrimitiveType<"string">} [authority]
 * @param {ActionParam.PrimitiveType<"string">} [awaiBusiness]
 * @param {ActionParam.PrimitiveType<"string">} [bundle]
 * @param {ActionParam.PrimitiveType<"string">} [capabilities]
 * @param {ActionParam.PrimitiveType<"boolean">} [cron]
 * @param {ActionParam.PrimitiveType<"string">} [ids]
 * @param {ActionParam.PrimitiveType<"string">} [inference]
 * @param {ActionParam.PrimitiveType<"string">} [invocation]
 * @param {ActionParam.PrimitiveType<"string">} [itonamiSchema]
 * @param {ActionParam.ObjectType<ItonamiFudosanEigyoItonamiRecord>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [orgGithub]
 * @param {ActionParam.PrimitiveType<"string">} [orgPath]
 * @param {ActionParam.PrimitiveType<"string">} [orgUnit]
 * @param {ActionParam.PrimitiveType<"string">} [orgWorld]
 * @param {ActionParam.PrimitiveType<"string">} [placement]
 * @param {ActionParam.PrimitiveType<"string">} [profileDescription]
 * @param {ActionParam.PrimitiveType<"boolean">} [profileHermesCompatible]
 * @param {ActionParam.PrimitiveType<"string">} [profileId]
 * @param {ActionParam.PrimitiveType<"string">} [runtime]
 * @param {ActionParam.PrimitiveType<"string">} [state]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 */
export interface modifyItonamiFudosanEigyoItonamiRecord extends ActionDefinition<modifyItonamiFudosanEigyoItonamiRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'modifyItonamiFudosanEigyoItonamiRecord';
    description: '';
    displayName: 'Modify ItonamiFudosanEigyoItonami Record';
    modifiedEntities: {
      ItonamiFudosanEigyoItonamiRecord: {
        created: false;
        modified: true;
      };
    };
    parameters: modifyItonamiFudosanEigyoItonamiRecord.ParamsDefinition;
    rid: 'ri.action.modify-itonami-fudosan-eigyo-itonami-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'modify-itonami-fudosan-eigyo-itonami-record';

    signatures: modifyItonamiFudosanEigyoItonamiRecord.Signatures;
  };
  apiName: 'modifyItonamiFudosanEigyoItonamiRecord';
  type: 'action';
  unsanitizedApiName: 'modify-itonami-fudosan-eigyo-itonami-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const modifyItonamiFudosanEigyoItonamiRecord: modifyItonamiFudosanEigyoItonamiRecord = {
  apiName: 'modifyItonamiFudosanEigyoItonamiRecord',
  type: 'action',
  unsanitizedApiName: 'modify-itonami-fudosan-eigyo-itonami-record',
  osdkMetadata: $osdkMetadata,
};
