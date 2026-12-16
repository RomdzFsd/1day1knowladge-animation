import {Viseme} from '../characters/visemeTypes';

export type CharacterId = 'professor' | 'buddy';

export type VisemeCue = {
  character: CharacterId;
  startFrame: number;
  endFrame: number;
  viseme: Viseme;
};

export type NarrationConfig = {
  src: string;
  volume?: number;
  startFrom?: number;
};
