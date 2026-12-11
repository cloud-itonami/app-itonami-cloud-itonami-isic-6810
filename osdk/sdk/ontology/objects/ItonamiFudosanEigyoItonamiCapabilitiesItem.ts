import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EdnArtifactIndex } from './EdnArtifactIndex.js';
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

export namespace ItonamiFudosanEigyoItonamiCapabilitiesItem {
  export type PropertyKeys = 'artifactId' | 'capability' | 'decision' | 'note' | 'recordId' | 'title';

  export interface Links {
    readonly sourceArtifact: $SingleLinkAccessor<EdnArtifactIndex>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly artifactId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly capability: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly decision: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly note: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly recordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly title: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<
    ItonamiFudosanEigyoItonamiCapabilitiesItem,
    ItonamiFudosanEigyoItonamiCapabilitiesItem.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItonamiFudosanEigyoItonamiCapabilitiesItem.Props =
      keyof ItonamiFudosanEigyoItonamiCapabilitiesItem.Props,
  > = $Osdk.Instance<ItonamiFudosanEigyoItonamiCapabilitiesItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItonamiFudosanEigyoItonamiCapabilitiesItem.Props =
      keyof ItonamiFudosanEigyoItonamiCapabilitiesItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ItonamiFudosanEigyoItonamiCapabilitiesItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ItonamiFudosanEigyoItonamiCapabilitiesItem';
  primaryKeyApiName: 'recordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ItonamiFudosanEigyoItonamiCapabilitiesItem.ObjectSet;
    props: ItonamiFudosanEigyoItonamiCapabilitiesItem.Props;
    linksType: ItonamiFudosanEigyoItonamiCapabilitiesItem.Links;
    strictProps: ItonamiFudosanEigyoItonamiCapabilitiesItem.StrictProps;
    requiredProps: 'recordId';
    apiName: 'ItonamiFudosanEigyoItonamiCapabilitiesItem';
    description: undefined;
    displayName: 'ItonamiFudosanEigyoItonami :capabilities Item';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      sourceArtifact: $ObjectMetadata.Link<EdnArtifactIndex, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'recordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      artifactId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      capability: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      decision: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      note: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      recordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ItonamiFudosanEigyoItonamiCapabilitiesItem';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: undefined;
  };
}

export const ItonamiFudosanEigyoItonamiCapabilitiesItem = {
  type: 'object',
  apiName: 'ItonamiFudosanEigyoItonamiCapabilitiesItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ItonamiFudosanEigyoItonamiCapabilitiesItem',
  },
} satisfies ItonamiFudosanEigyoItonamiCapabilitiesItem & {
  internalDoNotUseMetadata: { rid: string };
} as ItonamiFudosanEigyoItonamiCapabilitiesItem;
