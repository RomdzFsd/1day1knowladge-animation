import type {EpisodeDefinition} from './episodeTypes';

export const validateEpisode = (episode: EpisodeDefinition): string[] => {
  const errors: string[] = [];

  if (!episode.id.trim()) errors.push('Episode ID is required.');
  if (!episode.title.trim()) errors.push('Episode title is required.');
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
  if (episode.scenes.length === 0) {
    errors.push('An episode must contain at least one scene.');
  }

  const sceneIds = new Set<string>();

  for (const scene of episode.scenes) {
    if (sceneIds.has(scene.id)) {
      errors.push(`Duplicate scene ID: ${scene.id}`);
    }
    sceneIds.add(scene.id);

    if (!scene.id.trim()) errors.push('Scene ID is required.');
    if (!scene.name.trim()) errors.push(`Scene ${scene.id}: name is required.`);
    if (!scene.environmentId.trim()) {
      errors.push(`Scene ${scene.id}: environment ID is required.`);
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

    const trackIds = new Set<string>();

    for (const track of scene.characterTracks) {
      if (trackIds.has(track.id)) {
        errors.push(
          `Scene ${scene.id}: duplicate character track ID ${track.id}.`,
        );
      }
      trackIds.add(track.id);

      if (!track.id.trim()) {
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

    const propIds = new Set<string>();
    for (const propId of scene.propIds) {
      if (propIds.has(propId)) {
        errors.push(`Scene ${scene.id}: duplicate prop ID ${propId}.`);
      }
      propIds.add(propId);
    }
  }

  return errors;
};
