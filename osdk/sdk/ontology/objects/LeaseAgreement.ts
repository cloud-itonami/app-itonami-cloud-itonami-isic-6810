import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PropertyListing } from './PropertyListing.js';
import type { RealtorGovernorPolicy } from './RealtorGovernorPolicy.js';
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

export namespace LeaseAgreement {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'leaseEnd'
    | 'leaseId'
    | 'leaseStart'
    | 'listingId'
    | 'monthlyRent'
    | 'ontologyVerificationState'
    | 'policyId'
    | 'repositoryAnchorId'
    | 'tenancyProtectionVerified'
    | 'tenantName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingPolicy: $SingleLinkAccessor<RealtorGovernorPolicy>;
    readonly listing: $SingleLinkAccessor<PropertyListing>;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LeaseEnd'
     */
    readonly leaseEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LeaseId'
     */
    readonly leaseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LeaseStart'
     */
    readonly leaseStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ListingId'
     */
    readonly listingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MonthlyRent'
     */
    readonly monthlyRent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyId'
     */
    readonly policyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TenancyProtectionVerified'
     */
    readonly tenancyProtectionVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TenantName'
     */
    readonly tenantName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LeaseAgreement, LeaseAgreement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LeaseAgreement.Props = keyof LeaseAgreement.Props,
  > = $Osdk.Instance<LeaseAgreement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LeaseAgreement.Props = keyof LeaseAgreement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LeaseAgreement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LeaseAgreement';
  primaryKeyApiName: 'leaseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LeaseAgreement.ObjectSet;
    props: LeaseAgreement.Props;
    linksType: LeaseAgreement.Links;
    strictProps: LeaseAgreement.StrictProps;
    requiredProps: 'leaseId';
    apiName: 'LeaseAgreement';
    description: 'A residential or commercial lease agreement record including tenant identity, lease terms, and tenancy-protection compliance status.';
    displayName: 'Lease Agreement';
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
      governingPolicy: $ObjectMetadata.Link<RealtorGovernorPolicy, false>;
      listing: $ObjectMetadata.Link<PropertyListing, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'leaseId';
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LeaseEnd'
       */
      leaseEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LeaseId'
       */
      leaseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LeaseStart'
       */
      leaseStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ListingId'
       */
      listingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MonthlyRent'
       */
      monthlyRent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyId'
       */
      policyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenancyProtectionVerified'
       */
      tenancyProtectionVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenantName'
       */
      tenantName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.LeaseAgreement';
    status: 'ACTIVE';
    titleProperty: 'leaseId';
    type: 'object';
    visibility: undefined;
  };
}

export const LeaseAgreement = {
  type: 'object',
  apiName: 'LeaseAgreement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'leaseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LeaseAgreement',
  },
} satisfies LeaseAgreement & { internalDoNotUseMetadata: { rid: string } } as LeaseAgreement;
