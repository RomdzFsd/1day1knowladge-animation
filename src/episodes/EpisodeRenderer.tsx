import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';

import type {EpisodeDefinition} from './episodeTypes';
import {EpisodeSceneRenderer} from './EpisodeSceneRenderer';

type Props = {
  episode: EpisodeDefinition;
};

export const EpisodeRenderer: React.FC<Props> = ({episode}) => {
  return (
    <AbsoluteFill>
      {episode.scenes.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationInFrames}
        >
          <EpisodeSceneRenderer
            episode={episode}
            scene={scene}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
