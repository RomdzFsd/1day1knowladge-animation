import type {Animation, CharacterType} from '../characters/animationTypes';
import type {Expression} from '../characters/expressions';
import type {Viseme} from '../characters/visemeTypes';
import type {EpisodeAssetManifest} from '../assets/assetTypes';

export type EpisodeId = string;
export type SceneId = string;

export type EpisodeCharacterTrack = {
  id: string;
  character: CharacterType;
  startFrame: number;
  durationInFrames: number;
  animation: Animation;
  expression: Expression;
  viseme?: Viseme;
  dialogue?: {
    text: string;
    language: string;
  };
};

export type EpisodeScene = {
  id: SceneId;
  name: string;
  startFrame: number;
  durationInFrames: number;
  environmentId: string;
  characterTracks: EpisodeCharacterTrack[];
  propIds: string[];
};

export type EpisodeDefinition = {
  id: EpisodeId;
  version: number;
  title: string;
  description: string;
  language: string;
  fps: number;
  width: number;
  height: number;
  durationInFrames: number;
  assets: EpisodeAssetManifest;
  scenes: EpisodeScene[];
};
