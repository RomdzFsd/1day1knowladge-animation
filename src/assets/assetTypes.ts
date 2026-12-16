import type React from 'react';
import type {EpisodeId} from '../episodes/episodeTypes';

export type AssetKind =
  | 'character'
  | 'environment'
  | 'prop'
  | 'effect'
  | 'audio'
  | 'image';

export type AssetScope =
  | {type: 'global'}
  | {type: 'episode'; episodeId: EpisodeId}
  | {type: 'reusable'; approvedBy: string};

export type AssetReference = {
  assetId: string;
  version: number;
};

export type AssetDefinition = {
  id: string;
  version: number;
  kind: AssetKind;
  scope: AssetScope;
  description: string;
  component?: React.ComponentType<any>;
  source?: string;
};

export type EpisodeAssetManifest = {
  episodeId: EpisodeId;
  assets: AssetReference[];
};
