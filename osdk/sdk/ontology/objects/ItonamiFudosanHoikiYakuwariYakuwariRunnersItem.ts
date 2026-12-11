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

export namespace ItonamiFudosanHoikiYakuwariYakuwariRunnersItem {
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
    ItonamiFudosanHoikiYakuwariYakuwariRunnersItem,
    ItonamiFudosanHoikiYakuwariYakuwariRunnersItem.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItonamiFudosanHoikiYakuwariYakuwariRunnersItem.Props =
      keyof ItonamiFudosanHoikiYakuwariYakuwariRunnersItem.Props,
  > = $Osdk.Instance<ItonamiFudosanHoikiYakuwariYakuwariRunnersItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItonamiFudosanHoikiYakuwariYakuwariRunnersItem.Props =
      keyof ItonamiFudosanHoikiYakuwariYakuwariRunnersItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ItonamiFudosanHoikiYakuwariYakuwariRunnersItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ItonamiFudosanHoikiYakuwariYakuwariRunnersItem';
  primaryKeyApiName: 'recordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ItonamiFudosanHoikiYakuwariYakuwariRunnersItem.ObjectSet;
    props: ItonamiFudosanHoikiYakuwariYakuwariRunnersItem.Props;
    linksType: ItonamiFudosanHoikiYakuwariYakuwariRunnersItem.Links;
    strictProps: ItonamiFudosanHoikiYakuwariYakuwariRunnersItem.StrictProps;
    requiredProps: 'recordId';
    apiName: 'ItonamiFudosanHoikiYakuwariYakuwariRunnersItem';
    description: undefined;
    displayName: 'ItonamiFudosanHoikiYakuwari :yakuwari/runners Item';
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
    rid: 'ri.ItonamiFudosanHoikiYakuwariYakuwariRunnersItem';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: undefined;
  };
}

export const ItonamiFudosanHoikiYakuwariYakuwariRunnersItem = {
  type: 'object',
  apiName: 'ItonamiFudosanHoikiYakuwariYakuwariRunnersItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ItonamiFudosanHoikiYakuwariYakuwariRunnersItem',
  },
} satisfies ItonamiFudosanHoikiYakuwariYakuwariRunnersItem & {
  internalDoNotUseMetadata: { rid: string };
} as ItonamiFudosanHoikiYakuwariYakuwariRunnersItem;
