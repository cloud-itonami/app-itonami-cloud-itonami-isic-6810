import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createPropertyListing {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    askingPrice: {
      displayName: 'AskingPrice';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    disclosureChecklistComplete: {
      displayName: 'DisclosureChecklistComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    listedAt: {
      displayName: 'ListedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    listingId: {
      displayName: 'ListingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    listingType: {
      displayName: 'ListingType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    propertyAddress: {
      displayName: 'PropertyAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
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
   * Creates a new property listing record from intake data, triggering the Realtor-LLM disclosure checklist generation and flagging any thin KYC files.
   */
  export interface Params {
    readonly askingPrice: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureChecklistComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly listedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly listingId: ActionParam.PrimitiveType<'string'>;

    readonly listingType: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly propertyAddress: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new property listing record from intake data, triggering the Realtor-LLM disclosure checklist generation and flagging any thin KYC files.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createPropertyListing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createPropertyListing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new property listing record from intake data, triggering the Realtor-LLM disclosure checklist generation and flagging any thin KYC files.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} askingPrice
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [disclosureChecklistComplete]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [listedAt]
 * @param {ActionParam.PrimitiveType<"string">} listingId
 * @param {ActionParam.PrimitiveType<"string">} listingType
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} propertyAddress
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createPropertyListing extends ActionDefinition<createPropertyListing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createPropertyListing';
    description: 'Creates a new property listing record from intake data, triggering the Realtor-LLM disclosure checklist generation and flagging any thin KYC files.';
    displayName: 'Create Property Listing';
    modifiedEntities: {
      PropertyListing: {
        created: true;
        modified: false;
      };
    };
    parameters: createPropertyListing.ParamsDefinition;
    rid: 'ri.action.create-property-listing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-property-listing';

    signatures: createPropertyListing.Signatures;
  };
  apiName: 'createPropertyListing';
  type: 'action';
  unsanitizedApiName: 'create-property-listing';
  osdkMetadata: typeof $osdkMetadata;
}

export const createPropertyListing: createPropertyListing = {
  apiName: 'createPropertyListing',
  type: 'action',
  unsanitizedApiName: 'create-property-listing',
  osdkMetadata: $osdkMetadata,
};
