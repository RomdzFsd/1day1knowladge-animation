import type {EpisodeDefinition, EpisodeId} from './episodeTypes';
import {validateEpisode} from './episodeValidator';

const episodes = new Map<EpisodeId, EpisodeDefinition>();

export const registerEpisode = (episode: EpisodeDefinition): void => {
  const errors = validateEpisode(episode);

  if (errors.length > 0) {
    throw new Error(
      `Invalid episode "${episode.id}":\n- ${errors.join('\n- ')}`,
    );
  }

  if (episodes.has(episode.id)) {
    throw new Error(`Episode ID "${episode.id}" is already registered.`);
  }

  episodes.set(episode.id, episode);
};

export const getEpisode = (
  id: EpisodeId,
): EpisodeDefinition | undefined => episodes.get(id);

export const getRegisteredEpisodes = (): EpisodeDefinition[] =>
  Array.from(episodes.values());

export const clearEpisodeRegistry = (): void => {
  episodes.clear();
};
