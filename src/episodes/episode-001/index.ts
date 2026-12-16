import {episode001Assets} from './assets';
import type {EpisodeDefinition} from '../episodeTypes';

export const episode001: EpisodeDefinition = {
  id: 'episode-001',
  assets: episode001Assets,
  version: 1,
  title: 'The Knowledge Begins',
  description: 'A short development episode for testing the episode data model.',
  language: 'en',
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 300,
  scenes: [
    {
      id: 'classroom-intro',
      name: 'Classroom Introduction',
      startFrame: 0,
      durationInFrames: 300,
      environmentId: 'classroom',
      characterTracks: [
        {
          id: 'professor-intro',
          character: 'professor',
          startFrame: 0,
          durationInFrames: 300,
          animation: 'explain',
          expression: 'happy',
          dialogue: {
            text: 'Welcome! Today, we are exploring something interesting.',
            language: 'en',
          },
        },
        {
          id: 'buddy-reaction',
          character: 'buddy',
          startFrame: 0,
          durationInFrames: 300,
          animation: 'idle',
          expression: 'happy',
        },
      ],
      propIds: ['knowledge-orb'],
    },
  ],
};
