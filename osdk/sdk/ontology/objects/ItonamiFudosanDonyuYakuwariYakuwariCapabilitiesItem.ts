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

export namespace ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem {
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
    ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem,
    ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem.Props =
      keyof ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem.Props,
  > = $Osdk.Instance<ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem.Props =
      keyof ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem';
  primaryKeyApiName: 'recordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem.ObjectSet;
    props: ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem.Props;
    linksType: ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem.Links;
    strictProps: ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem.StrictProps;
    requiredProps: 'recordId';
    apiName: 'ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem';
    description: undefined;
    displayName: 'ItonamiFudosanDonyuYakuwari :yakuwari/capabilities Item';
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
    rid: 'ri.ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: undefined;
  };
}

export const ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem = {
  type: 'object',
  apiName: 'ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem',
  },
} satisfies ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem & {
  internalDoNotUseMetadata: { rid: string };
} as ItonamiFudosanDonyuYakuwariYakuwariCapabilitiesItem;
