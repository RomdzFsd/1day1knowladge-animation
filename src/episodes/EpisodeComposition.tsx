import React from 'react';

import {episode001} from './episode-001';
import {registerEpisode, getEpisode} from './episodeRegistry';
import {EpisodeRenderer} from './EpisodeRenderer';

export type EpisodeCompositionProps = {
  episodeId: string;
};

if (!getEpisode(episode001.id)) {
  registerEpisode(episode001);
}

export const EpisodeComposition: React.FC<
  EpisodeCompositionProps
> = ({episodeId}) => {
  const episode = getEpisode(episodeId);

  if (!episode) {
    throw new Error(
      `Episode "${episodeId}" is not registered.`,
    );
  }

  return <EpisodeRenderer episode={episode} />;
};
