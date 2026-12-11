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

export namespace ItonamiFudosanDonyuYakuwariYakuwariRunnersItem {
  export type PropertyKeys = 'artifactId' | 'recordId' | 'runner' | 'title' | 'weight';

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
    readonly recordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly runner: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly title: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Weight'
     */
    readonly weight: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<
    ItonamiFudosanDonyuYakuwariYakuwariRunnersItem,
    ItonamiFudosanDonyuYakuwariYakuwariRunnersItem.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItonamiFudosanDonyuYakuwariYakuwariRunnersItem.Props =
      keyof ItonamiFudosanDonyuYakuwariYakuwariRunnersItem.Props,
  > = $Osdk.Instance<ItonamiFudosanDonyuYakuwariYakuwariRunnersItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItonamiFudosanDonyuYakuwariYakuwariRunnersItem.Props =
      keyof ItonamiFudosanDonyuYakuwariYakuwariRunnersItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ItonamiFudosanDonyuYakuwariYakuwariRunnersItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ItonamiFudosanDonyuYakuwariYakuwariRunnersItem';
  primaryKeyApiName: 'recordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ItonamiFudosanDonyuYakuwariYakuwariRunnersItem.ObjectSet;
    props: ItonamiFudosanDonyuYakuwariYakuwariRunnersItem.Props;
    linksType: ItonamiFudosanDonyuYakuwariYakuwariRunnersItem.Links;
    strictProps: ItonamiFudosanDonyuYakuwariYakuwariRunnersItem.StrictProps;
    requiredProps: 'recordId';
    apiName: 'ItonamiFudosanDonyuYakuwariYakuwariRunnersItem';
    description: undefined;
    displayName: 'ItonamiFudosanDonyuYakuwari :yakuwari/runners Item';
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
      recordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      runner: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Weight'
       */
      weight: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.ItonamiFudosanDonyuYakuwariYakuwariRunnersItem';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: undefined;
  };
}

export const ItonamiFudosanDonyuYakuwariYakuwariRunnersItem = {
  type: 'object',
  apiName: 'ItonamiFudosanDonyuYakuwariYakuwariRunnersItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ItonamiFudosanDonyuYakuwariYakuwariRunnersItem',
  },
} satisfies ItonamiFudosanDonyuYakuwariYakuwariRunnersItem & {
  internalDoNotUseMetadata: { rid: string };
} as ItonamiFudosanDonyuYakuwariYakuwariRunnersItem;
