
import type {EpisodeDefinition} from './episodeTypes';
import {getAsset} from '../assets/assetRegistry';
import {validateAssetManifest} from '../assets/assetResolver';

export const validateEpisode = (episode: EpisodeDefinition): string[] => {
  const errors: string[] = [];

  if (!episode || typeof episode !== 'object') {
    return ['Episode definition is required.'];
  }

  if (typeof episode.id !== 'string' || !episode.id.trim()) {
    errors.push('Episode ID is required.');
  }

  if (typeof episode.title !== 'string' || !episode.title.trim()) {
    errors.push('Episode title is required.');
  }

  if (!Number.isInteger(episode.version) || episode.version < 1) {
    errors.push('Episode version must be a positive integer.');
  }

  if (!Number.isInteger(episode.fps) || episode.fps < 1) {
    errors.push('FPS must be a positive integer.');
  }

  if (!Number.isInteger(episode.width) || episode.width < 1) {
    errors.push('Width must be a positive integer.');
  }

  if (!Number.isInteger(episode.height) || episode.height < 1) {
    errors.push('Height must be a positive integer.');
  }

  if (
    !Number.isInteger(episode.durationInFrames) ||
    episode.durationInFrames < 1
  ) {
    errors.push('Episode duration must be a positive integer.');
  }

  const manifestValid =
    episode.assets !== null &&
    typeof episode.assets === 'object' &&
    typeof episode.assets.episodeId === 'string' &&
    Array.isArray(episode.assets.assets);

  if (!manifestValid) {
    errors.push('Episode asset manifest is missing or invalid.');
  } else {
    if (episode.assets.episodeId !== episode.id) {
      errors.push('Asset manifest episode ID does not match episode ID.');
    }

    errors.push(...validateAssetManifest(episode.assets));
  }

  if (!Array.isArray(episode.scenes)) {
    errors.push('Episode scenes must be an array.');
    return errors;
  }

  const manifestAssets = new Map(
    manifestValid
      ? episode.assets.assets.map((reference) => [
          reference.assetId,
          getAsset(reference.assetId, reference.version),
        ])
      : [],
  );

  const checkAssetKind = (
    assetId: string,
    expectedKind: 'character' | 'environment' | 'prop',
    context: string,
  ) => {
    const asset = manifestAssets.get(assetId);

    if (!asset) {
      errors.push(`${context}: asset "${assetId}" is missing from manifest.`);
    } else if (asset.kind !== expectedKind) {
      errors.push(
        `${context}: asset "${assetId}" must be of kind "${expectedKind}".`,
      );
    }
  };

  if (episode.scenes.length === 0) {
    errors.push('An episode must contain at least one scene.');
  }

  const sceneIds = new Set<string>();

  for (const scene of episode.scenes) {
    if (!scene || typeof scene !== 'object') {
      errors.push('Episode contains an invalid scene.');
      continue;
    }

    if (typeof scene.id !== 'string' || !scene.id.trim()) {
      errors.push('Scene ID is required.');
    }

    if (sceneIds.has(scene.id)) {
      errors.push(`Duplicate scene ID: ${scene.id}`);
    }
    sceneIds.add(scene.id);

    if (typeof scene.name !== 'string' || !scene.name.trim()) {
      errors.push(`Scene ${scene.id}: name is required.`);
    }

    if (
      typeof scene.environmentId !== 'string' ||
      !scene.environmentId.trim()
    ) {
      errors.push(`Scene ${scene.id}: environment ID is required.`);
    } else {
      checkAssetKind(
        scene.environmentId,
        'environment',
        `Scene ${scene.id}`,
      );
    }

    const sceneEnd = scene.startFrame + scene.durationInFrames;

    if (
      !Number.isInteger(scene.startFrame) ||
      scene.startFrame < 0 ||
      !Number.isInteger(scene.durationInFrames) ||
      scene.durationInFrames < 1
    ) {
      errors.push(`Scene ${scene.id}: invalid frame range.`);
    }

    if (sceneEnd > episode.durationInFrames) {
      errors.push(`Scene ${scene.id}: exceeds episode duration.`);
    }

    if (!Array.isArray(scene.characterTracks)) {
      errors.push(`Scene ${scene.id}: character tracks must be an array.`);
      continue;
    }

    const trackIds = new Set<string>();

    for (const track of scene.characterTracks) {
      if (!track || typeof track !== 'object') {
        errors.push(`Scene ${scene.id}: invalid character track.`);
        continue;
      }

      checkAssetKind(
        track.character,
        'character',
        `Scene ${scene.id}, track ${track.id}`,
      );

      if (trackIds.has(track.id)) {
        errors.push(
          `Scene ${scene.id}: duplicate character track ID ${track.id}.`,
        );
      }
      trackIds.add(track.id);

      if (typeof track.id !== 'string' || !track.id.trim()) {
        errors.push(`Scene ${scene.id}: character track ID is required.`);
      }

      if (
        !Number.isInteger(track.startFrame) ||
        track.startFrame < 0 ||
        !Number.isInteger(track.durationInFrames) ||
        track.durationInFrames < 1
      ) {
        errors.push(
          `Scene ${scene.id}, track ${track.id}: invalid frame range.`,
        );
        continue;
      }

      const trackStart = scene.startFrame + track.startFrame;
      const trackEnd = trackStart + track.durationInFrames;

      if (trackEnd > sceneEnd) {
        errors.push(
          `Scene ${scene.id}, track ${track.id}: exceeds scene duration.`,
        );
      }
    }

    if (!Array.isArray(scene.propIds)) {
      errors.push(`Scene ${scene.id}: prop IDs must be an array.`);
      continue;
    }

    const propIds = new Set<string>();

    for (const propId of scene.propIds) {
      checkAssetKind(propId, 'prop', `Scene ${scene.id}`);

      if (propIds.has(propId)) {
        errors.push(`Scene ${scene.id}: duplicate prop ID ${propId}.`);
      }

      propIds.add(propId);
    }
  }

  return errors;
};
