import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeTitleTransfer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    closingActorId: {
      displayName: 'ClosingActorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    closingId: {
      displayName: 'ClosingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceCheckpointsPassed: {
      displayName: 'ComplianceCheckpointsPassed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    finalSalePrice: {
      displayName: 'FinalSalePrice';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    listingId: {
      displayName: 'ListingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    settlementDate: {
      displayName: 'SettlementDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceId: {
      displayName: 'SourceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    titleTransferStatus: {
      displayName: 'TitleTransferStatus';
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
   * Initiates a title-transfer execution against the official land-registry source, validating authority and recording compliance checkpoints.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly closingActorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly closingId: ActionParam.PrimitiveType<'string'>;

    readonly complianceCheckpointsPassed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalSalePrice: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly listingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly settlementDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly titleTransferStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a title-transfer execution against the official land-registry source, validating authority and recording compliance checkpoints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeTitleTransfer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeTitleTransfer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a title-transfer execution against the official land-registry source, validating authority and recording compliance checkpoints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [closingActorId]
 * @param {ActionParam.PrimitiveType<"string">} closingId
 * @param {ActionParam.PrimitiveType<"integer">} [complianceCheckpointsPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} finalSalePrice
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [listingId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} settlementDate
 * @param {ActionParam.PrimitiveType<"string">} [sourceId]
 * @param {ActionParam.PrimitiveType<"string">} titleTransferStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeTitleTransfer extends ActionDefinition<executeTitleTransfer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeTitleTransfer';
    description: 'Initiates a title-transfer execution against the official land-registry source, validating authority and recording compliance checkpoints.';
    displayName: 'Execute Title Transfer';
    modifiedEntities: {
      ClosingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: executeTitleTransfer.ParamsDefinition;
    rid: 'ri.action.execute-title-transfer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-title-transfer';

    signatures: executeTitleTransfer.Signatures;
  };
  apiName: 'executeTitleTransfer';
  type: 'action';
  unsanitizedApiName: 'execute-title-transfer';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeTitleTransfer: executeTitleTransfer = {
  apiName: 'executeTitleTransfer',
  type: 'action',
  unsanitizedApiName: 'execute-title-transfer',
  osdkMetadata: $osdkMetadata,
};
