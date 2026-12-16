import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PropertyListing } from './PropertyListing.js';
import type { LandRegistrySource } from './LandRegistrySource.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ClosingRecord {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'closingActorId'
    | 'closingId'
    | 'complianceCheckpointsPassed'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'finalSalePrice'
    | 'governanceStatus'
    | 'listingId'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'settlementDate'
    | 'sourceId'
    | 'titleTransferStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly listing: $SingleLinkAccessor<PropertyListing>;
    readonly source: $SingleLinkAccessor<LandRegistrySource>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClosingActorId'
     */
    readonly closingActorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClosingId'
     */
    readonly closingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ComplianceCheckpointsPassed'
     */
    readonly complianceCheckpointsPassed: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FinalSalePrice'
     */
    readonly finalSalePrice: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ListingId'
     */
    readonly listingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettlementDate'
     */
    readonly settlementDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceId'
     */
    readonly sourceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TitleTransferStatus'
     */
    readonly titleTransferStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ClosingRecord, ClosingRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ClosingRecord.Props = keyof ClosingRecord.Props,
  > = $Osdk.Instance<ClosingRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ClosingRecord.Props = keyof ClosingRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ClosingRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ClosingRecord';
  primaryKeyApiName: 'closingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ClosingRecord.ObjectSet;
    props: ClosingRecord.Props;
    linksType: ClosingRecord.Links;
    strictProps: ClosingRecord.StrictProps;
    requiredProps: 'closingId';
    apiName: 'ClosingRecord';
    description: 'A real-estate closing or title-transfer execution record capturing the final transaction state, settlement details, and regulatory compliance checkpoints.';
    displayName: 'Closing Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      listing: $ObjectMetadata.Link<PropertyListing, false>;
      source: $ObjectMetadata.Link<LandRegistrySource, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'closingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClosingActorId'
       */
      closingActorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClosingId'
       */
      closingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplianceCheckpointsPassed'
       */
      complianceCheckpointsPassed: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FinalSalePrice'
       */
      finalSalePrice: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ListingId'
       */
      listingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettlementDate'
       */
      settlementDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceId'
       */
      sourceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TitleTransferStatus'
       */
      titleTransferStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ClosingRecord';
    status: 'ACTIVE';
    titleProperty: 'closingId';
    type: 'object';
    visibility: undefined;
  };
}

export const ClosingRecord = {
  type: 'object',
  apiName: 'ClosingRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'closingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ClosingRecord',
  },
} satisfies ClosingRecord & { internalDoNotUseMetadata: { rid: string } } as ClosingRecord;
