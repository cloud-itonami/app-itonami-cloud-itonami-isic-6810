import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BlueprintRecord } from './BlueprintRecord.js';
import type { KotobaAppRecord } from './KotobaAppRecord.js';
import type { ItonamiFudosanDonyuItonamiRecord } from './ItonamiFudosanDonyuItonamiRecord.js';
import type { ItonamiFudosanDonyuItonamiCapabilitiesItem } from './ItonamiFudosanDonyuItonamiCapabilitiesItem.js';
import type { ItonamiFudosanDonyuYakuwariRecord } from './ItonamiFudosanDonyuYakuwariRecord.js';
import type { ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem } from './ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem.js';
import type { ItonamiFudosanDonyuYakuwariYakuwariRunnersItem } from './ItonamiFudosanDonyuYakuwariYakuwariRunnersItem.js';
import type { ItonamiFudosanEigyoItonamiRecord } from './ItonamiFudosanEigyoItonamiRecord.js';
import type { ItonamiFudosanEigyoItonamiCapabilitiesItem } from './ItonamiFudosanEigyoItonamiCapabilitiesItem.js';
import type { ItonamiFudosanEigyoYakuwariRecord } from './ItonamiFudosanEigyoYakuwariRecord.js';
import type { ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem } from './ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem.js';
import type { ItonamiFudosanEigyoYakuwariYakuwariRunnersItem } from './ItonamiFudosanEigyoYakuwariYakuwariRunnersItem.js';
import type { ItonamiFudosanHoikiItonamiRecord } from './ItonamiFudosanHoikiItonamiRecord.js';
import type { ItonamiFudosanHoikiItonamiCapabilitiesItem } from './ItonamiFudosanHoikiItonamiCapabilitiesItem.js';
import type { ItonamiFudosanHoikiYakuwariRecord } from './ItonamiFudosanHoikiYakuwariRecord.js';
import type { ItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem } from './ItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem.js';
import type { ItonamiFudosanHoikiYakuwariYakuwariRunnersItem } from './ItonamiFudosanHoikiYakuwariYakuwariRunnersItem.js';
import type { ItonamiFudosanItonamiRecord } from './ItonamiFudosanItonamiRecord.js';
import type { ItonamiFudosanItonamiCapabilitiesItem } from './ItonamiFudosanItonamiCapabilitiesItem.js';
import type { ItonamiFudosanYakuwariRecord } from './ItonamiFudosanYakuwariRecord.js';
import type { ItonamiFudosanYakuwariYakuwariCapabilitiesItem } from './ItonamiFudosanYakuwariYakuwariCapabilitiesItem.js';
import type { ItonamiFudosanYakuwariYakuwariRunnersItem } from './ItonamiFudosanYakuwariYakuwariRunnersItem.js';
import type { PhysaiIsic6810ItonamiRecord } from './PhysaiIsic6810ItonamiRecord.js';
import type { PhysicsRecord } from './PhysicsRecord.js';
import type { PhysicsCasesItem } from './PhysicsCasesItem.js';
import type { JpnKyosaiS0Record } from './JpnKyosaiS0Record.js';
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

export namespace EdnArtifactIndex {
  export type PropertyKeys =
    'artifactId' | 'dualMaintenanceMode' | 'relativePath' | 'repoId' | 'schemaKind' | 'sourceSha256';

  export interface Links {
    readonly itemsBlueprintRecord: BlueprintRecord.ObjectSet;
    readonly itemsItonamiFudosanDonyuItonamiCapabilitiesItem: ItonamiFudosanDonyuItonamiCapabilitiesItem.ObjectSet;
    readonly itemsItonamiFudosanDonyuItonamiRecord: ItonamiFudosanDonyuItonamiRecord.ObjectSet;
    readonly itemsItonamiFudosanDonyuYakuwariRecord: ItonamiFudosanDonyuYakuwariRecord.ObjectSet;
    readonly itemsItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem: ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem.ObjectSet;
    readonly itemsItonamiFudosanDonyuYakuwariYakuwariRunnersItem: ItonamiFudosanDonyuYakuwariYakuwariRunnersItem.ObjectSet;
    readonly itemsItonamiFudosanEigyoItonamiCapabilitiesItem: ItonamiFudosanEigyoItonamiCapabilitiesItem.ObjectSet;
    readonly itemsItonamiFudosanEigyoItonamiRecord: ItonamiFudosanEigyoItonamiRecord.ObjectSet;
    readonly itemsItonamiFudosanEigyoYakuwariRecord: ItonamiFudosanEigyoYakuwariRecord.ObjectSet;
    readonly itemsItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem: ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem.ObjectSet;
    readonly itemsItonamiFudosanEigyoYakuwariYakuwariRunnersItem: ItonamiFudosanEigyoYakuwariYakuwariRunnersItem.ObjectSet;
    readonly itemsItonamiFudosanHoikiItonamiCapabilitiesItem: ItonamiFudosanHoikiItonamiCapabilitiesItem.ObjectSet;
    readonly itemsItonamiFudosanHoikiItonamiRecord: ItonamiFudosanHoikiItonamiRecord.ObjectSet;
    readonly itemsItonamiFudosanHoikiYakuwariRecord: ItonamiFudosanHoikiYakuwariRecord.ObjectSet;
    readonly itemsItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem: ItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem.ObjectSet;
    readonly itemsItonamiFudosanHoikiYakuwariYakuwariRunnersItem: ItonamiFudosanHoikiYakuwariYakuwariRunnersItem.ObjectSet;
    readonly itemsItonamiFudosanItonamiCapabilitiesItem: ItonamiFudosanItonamiCapabilitiesItem.ObjectSet;
    readonly itemsItonamiFudosanItonamiRecord: ItonamiFudosanItonamiRecord.ObjectSet;
    readonly itemsItonamiFudosanYakuwariRecord: ItonamiFudosanYakuwariRecord.ObjectSet;
    readonly itemsItonamiFudosanYakuwariYakuwariCapabilitiesItem: ItonamiFudosanYakuwariYakuwariCapabilitiesItem.ObjectSet;
    readonly itemsItonamiFudosanYakuwariYakuwariRunnersItem: ItonamiFudosanYakuwariYakuwariRunnersItem.ObjectSet;
    readonly itemsJpnKyosaiS0Record: JpnKyosaiS0Record.ObjectSet;
    readonly itemsKotobaAppRecord: KotobaAppRecord.ObjectSet;
    readonly itemsPhysaiIsic6810ItonamiRecord: PhysaiIsic6810ItonamiRecord.ObjectSet;
    readonly itemsPhysicsCasesItem: PhysicsCasesItem.ObjectSet;
    readonly itemsPhysicsRecord: PhysicsRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly artifactId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly dualMaintenanceMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly relativePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly repoId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly schemaKind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly sourceSha256: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EdnArtifactIndex, EdnArtifactIndex.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EdnArtifactIndex.Props = keyof EdnArtifactIndex.Props,
  > = $Osdk.Instance<EdnArtifactIndex, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EdnArtifactIndex.Props = keyof EdnArtifactIndex.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EdnArtifactIndex extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EdnArtifactIndex';
  primaryKeyApiName: 'artifactId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EdnArtifactIndex.ObjectSet;
    props: EdnArtifactIndex.Props;
    linksType: EdnArtifactIndex.Links;
    strictProps: EdnArtifactIndex.StrictProps;
    requiredProps: 'artifactId';
    apiName: 'EdnArtifactIndex';
    description: undefined;
    displayName: 'EDN Artifact Index';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      itemsBlueprintRecord: $ObjectMetadata.Link<BlueprintRecord, true>;
      itemsItonamiFudosanDonyuItonamiCapabilitiesItem: $ObjectMetadata.Link<
        ItonamiFudosanDonyuItonamiCapabilitiesItem,
        true
      >;
      itemsItonamiFudosanDonyuItonamiRecord: $ObjectMetadata.Link<ItonamiFudosanDonyuItonamiRecord, true>;
      itemsItonamiFudosanDonyuYakuwariRecord: $ObjectMetadata.Link<ItonamiFudosanDonyuYakuwariRecord, true>;
      itemsItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem: $ObjectMetadata.Link<
        ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem,
        true
      >;
      itemsItonamiFudosanDonyuYakuwariYakuwariRunnersItem: $ObjectMetadata.Link<
        ItonamiFudosanDonyuYakuwariYakuwariRunnersItem,
        true
      >;
      itemsItonamiFudosanEigyoItonamiCapabilitiesItem: $ObjectMetadata.Link<
        ItonamiFudosanEigyoItonamiCapabilitiesItem,
        true
      >;
      itemsItonamiFudosanEigyoItonamiRecord: $ObjectMetadata.Link<ItonamiFudosanEigyoItonamiRecord, true>;
      itemsItonamiFudosanEigyoYakuwariRecord: $ObjectMetadata.Link<ItonamiFudosanEigyoYakuwariRecord, true>;
      itemsItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem: $ObjectMetadata.Link<
        ItonamiFudosanEigyoYakuwariYakuwariCapabilitiesItem,
        true
      >;
      itemsItonamiFudosanEigyoYakuwariYakuwariRunnersItem: $ObjectMetadata.Link<
        ItonamiFudosanEigyoYakuwariYakuwariRunnersItem,
        true
      >;
      itemsItonamiFudosanHoikiItonamiCapabilitiesItem: $ObjectMetadata.Link<
        ItonamiFudosanHoikiItonamiCapabilitiesItem,
        true
      >;
      itemsItonamiFudosanHoikiItonamiRecord: $ObjectMetadata.Link<ItonamiFudosanHoikiItonamiRecord, true>;
      itemsItonamiFudosanHoikiYakuwariRecord: $ObjectMetadata.Link<ItonamiFudosanHoikiYakuwariRecord, true>;
      itemsItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem: $ObjectMetadata.Link<
        ItonamiFudosanHoikiYakuwariYakuwariCapabilitiesItem,
        true
      >;
      itemsItonamiFudosanHoikiYakuwariYakuwariRunnersItem: $ObjectMetadata.Link<
        ItonamiFudosanHoikiYakuwariYakuwariRunnersItem,
        true
      >;
      itemsItonamiFudosanItonamiCapabilitiesItem: $ObjectMetadata.Link<ItonamiFudosanItonamiCapabilitiesItem, true>;
      itemsItonamiFudosanItonamiRecord: $ObjectMetadata.Link<ItonamiFudosanItonamiRecord, true>;
      itemsItonamiFudosanYakuwariRecord: $ObjectMetadata.Link<ItonamiFudosanYakuwariRecord, true>;
      itemsItonamiFudosanYakuwariYakuwariCapabilitiesItem: $ObjectMetadata.Link<
        ItonamiFudosanYakuwariYakuwariCapabilitiesItem,
        true
      >;
      itemsItonamiFudosanYakuwariYakuwariRunnersItem: $ObjectMetadata.Link<
        ItonamiFudosanYakuwariYakuwariRunnersItem,
        true
      >;
      itemsJpnKyosaiS0Record: $ObjectMetadata.Link<JpnKyosaiS0Record, true>;
      itemsKotobaAppRecord: $ObjectMetadata.Link<KotobaAppRecord, true>;
      itemsPhysaiIsic6810ItonamiRecord: $ObjectMetadata.Link<PhysaiIsic6810ItonamiRecord, true>;
      itemsPhysicsCasesItem: $ObjectMetadata.Link<PhysicsCasesItem, true>;
      itemsPhysicsRecord: $ObjectMetadata.Link<PhysicsRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'artifactId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      artifactId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      dualMaintenanceMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      relativePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      repoId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      schemaKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      sourceSha256: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EdnArtifactIndex';
    status: 'ACTIVE';
    titleProperty: 'relativePath';
    type: 'object';
    visibility: undefined;
  };
}

export const EdnArtifactIndex = {
  type: 'object',
  apiName: 'EdnArtifactIndex',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'artifactId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EdnArtifactIndex',
  },
} satisfies EdnArtifactIndex & { internalDoNotUseMetadata: { rid: string } } as EdnArtifactIndex;
