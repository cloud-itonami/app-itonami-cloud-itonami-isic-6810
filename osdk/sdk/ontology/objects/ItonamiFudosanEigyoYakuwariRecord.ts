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

export namespace ItonamiFudosanEigyoYakuwariRecord {
  export type PropertyKeys =
    'artifactId' | 'recordId' | 'title' | 'yakuwariCapabilities' | 'yakuwariId' | 'yakuwariRunners';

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
    readonly title: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly yakuwariCapabilities: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly yakuwariId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly yakuwariRunners: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<
    ItonamiFudosanEigyoYakuwariRecord,
    ItonamiFudosanEigyoYakuwariRecord.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItonamiFudosanEigyoYakuwariRecord.Props = keyof ItonamiFudosanEigyoYakuwariRecord.Props,
  > = $Osdk.Instance<ItonamiFudosanEigyoYakuwariRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItonamiFudosanEigyoYakuwariRecord.Props = keyof ItonamiFudosanEigyoYakuwariRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ItonamiFudosanEigyoYakuwariRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ItonamiFudosanEigyoYakuwariRecord';
  primaryKeyApiName: 'recordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ItonamiFudosanEigyoYakuwariRecord.ObjectSet;
    props: ItonamiFudosanEigyoYakuwariRecord.Props;
    linksType: ItonamiFudosanEigyoYakuwariRecord.Links;
    strictProps: ItonamiFudosanEigyoYakuwariRecord.StrictProps;
    requiredProps: 'recordId';
    apiName: 'ItonamiFudosanEigyoYakuwariRecord';
    description: undefined;
    displayName: 'ItonamiFudosanEigyoYakuwari Record';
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
      title: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      yakuwariCapabilities: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      yakuwariId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      yakuwariRunners: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ItonamiFudosanEigyoYakuwariRecord';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: undefined;
  };
}

export const ItonamiFudosanEigyoYakuwariRecord = {
  type: 'object',
  apiName: 'ItonamiFudosanEigyoYakuwariRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ItonamiFudosanEigyoYakuwariRecord',
  },
} satisfies ItonamiFudosanEigyoYakuwariRecord & {
  internalDoNotUseMetadata: { rid: string };
} as ItonamiFudosanEigyoYakuwariRecord;
