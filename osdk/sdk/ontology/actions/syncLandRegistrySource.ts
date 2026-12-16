import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncLandRegistrySource {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    officialAuthority: {
      displayName: 'OfficialAuthority';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registryName: {
      displayName: 'RegistryName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reliabilityScore: {
      displayName: 'ReliabilityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceId: {
      displayName: 'SourceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers a data synchronization against an official land-registry source, updating the lastSyncedAt timestamp and recomputing the reliability score.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly officialAuthority: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly registryName: ActionParam.PrimitiveType<'string'>;

    readonly reliabilityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a data synchronization against an official land-registry source, updating the lastSyncedAt timestamp and recomputing the reliability score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncLandRegistrySource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncLandRegistrySource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a data synchronization against an official land-registry source, updating the lastSyncedAt timestamp and recomputing the reliability score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} officialAuthority
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} registryName
 * @param {ActionParam.PrimitiveType<"double">} [reliabilityScore]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncLandRegistrySource extends ActionDefinition<syncLandRegistrySource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncLandRegistrySource';
    description: 'Triggers a data synchronization against an official land-registry source, updating the lastSyncedAt timestamp and recomputing the reliability score.';
    displayName: 'Sync Land Registry Source';
    modifiedEntities: {
      LandRegistrySource: {
        created: true;
        modified: false;
      };
    };
    parameters: syncLandRegistrySource.ParamsDefinition;
    rid: 'ri.action.sync-land-registry-source';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-land-registry-source';

    signatures: syncLandRegistrySource.Signatures;
  };
  apiName: 'syncLandRegistrySource';
  type: 'action';
  unsanitizedApiName: 'sync-land-registry-source';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncLandRegistrySource: syncLandRegistrySource = {
  apiName: 'syncLandRegistrySource',
  type: 'action',
  unsanitizedApiName: 'sync-land-registry-source',
  osdkMetadata: $osdkMetadata,
};
