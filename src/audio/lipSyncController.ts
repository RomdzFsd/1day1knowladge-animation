import {CharacterId, VisemeCue} from './audioTypes';
import {Viseme} from '../characters/visemeTypes';

export const getVisemeAtFrame = (
  frame: number,
  character: CharacterId,
  cues: VisemeCue[],
): Viseme => {
  const cue = cues.find(
    (item) =>
      item.character === character &&
      frame >= item.startFrame &&
      frame < item.endFrame,
  );

  return cue?.viseme ?? 'REST';
};
