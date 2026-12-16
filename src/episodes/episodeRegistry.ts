
import type {EpisodeDefinition, EpisodeId} from './episodeTypes';
import {validateEpisode} from './episodeValidator';
import {registerDefaultAssets} from '../assets/defaultAssets';

const episodes = new Map<EpisodeId, EpisodeDefinition>();

const freezeDeep = <T>(value: T): T => {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);

    for (const child of Object.values(value as Record<string, unknown>)) {
      freezeDeep(child);
    }
  }

  return value;
};

const createEpisodeSnapshot = (
  episode: EpisodeDefinition,
): EpisodeDefinition => {
  const snapshot: EpisodeDefinition = {
    ...episode,
    assets: {
      ...episode.assets,
      assets: episode.assets.assets.map((asset) => ({...asset})),
    },
    scenes: episode.scenes.map((scene) => ({
      ...scene,
      characterTracks: scene.characterTracks.map((track) => ({
        ...track,
        dialogue: track.dialogue ? {...track.dialogue} : undefined,
      })),
      propIds: [...scene.propIds],
    })),
  };

  return freezeDeep(snapshot);
};

export const registerEpisode = (episode: EpisodeDefinition): void => {
  if (!episode || typeof episode.id !== 'string' || !episode.id.trim()) {
    throw new Error('Cannot register episode without a valid ID.');
  }

  if (episodes.has(episode.id)) {
    throw new Error(`Episode ID "${episode.id}" is already registered.`);
  }

  registerDefaultAssets();

  const errors = validateEpisode(episode);

  if (errors.length > 0) {
    throw new Error(
      `Invalid episode "${episode.id}":\n- ${errors.join('\n- ')}`,
    );
  }

  episodes.set(episode.id, createEpisodeSnapshot(episode));
};

export const getEpisode = (
  id: EpisodeId,
): EpisodeDefinition | undefined => episodes.get(id);

export const getRegisteredEpisodes = (): EpisodeDefinition[] =>
  Array.from(episodes.values());
