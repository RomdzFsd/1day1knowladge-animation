import type {
  AssetDefinition,
  AssetReference,
  EpisodeAssetManifest,
} from './assetTypes';
import {getAsset} from './assetRegistry';

export const resolveAsset = (
  reference: AssetReference,
  episodeId: string,
): AssetDefinition => {
  if (!reference.assetId?.trim()) {
    throw new Error('Asset reference requires an asset ID.');
  }

  if (!Number.isInteger(reference.version) || reference.version < 1) {
    throw new Error(
      `Invalid version for asset "${reference.assetId}".`,
    );
  }

  const asset = getAsset(reference.assetId, reference.version);

  if (!asset) {
    throw new Error(
      `Asset "${reference.assetId}@${reference.version}" was not found.`,
    );
  }

  if (
    asset.scope.type === 'episode' &&
    asset.scope.episodeId !== episodeId
  ) {
    throw new Error(
      `Asset "${reference.assetId}" belongs to episode ` +
      `"${asset.scope.episodeId}", not "${episodeId}".`,
    );
  }

  return asset;
};

export const validateAssetManifest = (
  manifest: EpisodeAssetManifest,
): string[] => {
  const errors: string[] = [];

  if (
    !manifest ||
    typeof manifest.episodeId !== 'string' ||
    !manifest.episodeId.trim()
  ) {
    return ['Asset manifest requires a valid episode ID.'];
  }

  if (!Array.isArray(manifest.assets)) {
    return ['Asset manifest assets must be an array.'];
  }

  const seenAssetIds = new Set<string>();

  for (const reference of manifest.assets) {
    if (!reference || typeof reference.assetId !== 'string' ||
        !reference.assetId.trim()) {
      errors.push('Asset reference requires a valid asset ID.');
      continue;
    }

    if (!Number.isInteger(reference.version) || reference.version < 1) {
      errors.push(
        `Invalid version for asset "${reference.assetId}".`,
      );
      continue;
    }

    if (seenAssetIds.has(reference.assetId)) {
      errors.push(
        `Duplicate asset ID in manifest: "${reference.assetId}". ` +
        'Only one version of an asset is allowed per episode.',
      );
      continue;
    }

    seenAssetIds.add(reference.assetId);

    try {
      resolveAsset(reference, manifest.episodeId);
    } catch (error) {
      errors.push(
        error instanceof Error ? error.message : String(error),
      );
    }
  }

  return errors;
};
