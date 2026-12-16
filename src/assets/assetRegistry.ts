import type {AssetDefinition} from './assetTypes';

const assets = new Map<string, AssetDefinition>();

const makeKey = (id: string, version: number) => `${id}@${version}`;

export const registerAsset = (asset: AssetDefinition): void => {
  if (!asset.id.trim()) {
    throw new Error('Asset ID is required.');
  }

  if (!Number.isInteger(asset.version) || asset.version < 1) {
    throw new Error(`Invalid version for asset "${asset.id}".`);
  }

  if (!asset.description.trim()) {
    throw new Error(`Description is required for asset "${asset.id}".`);
  }

  if (
    asset.scope.type === 'episode' &&
    !asset.scope.episodeId.trim()
  ) {
    throw new Error(`Episode scope requires an episode ID.`);
  }

  if (
    asset.scope.type === 'reusable' &&
    !asset.scope.approvedBy.trim()
  ) {
    throw new Error(`Reusable assets require an approval reference.`);
  }

  const key = makeKey(asset.id, asset.version);

  if (assets.has(key)) {
    throw new Error(`Asset version "${key}" is already registered.`);
  }

  assets.set(
    key,
    Object.freeze({
      ...asset,
      scope: Object.freeze({...asset.scope}),
    }),
  );
};

export const getAsset = (
  id: string,
  version: number,
): AssetDefinition | undefined => assets.get(makeKey(id, version));

export const getAssetVersions = (id: string): AssetDefinition[] =>
  Array.from(assets.values())
    .filter((asset) => asset.id === id)
    .sort((a, b) => a.version - b.version);

export const getAllAssets = (): AssetDefinition[] =>
  Array.from(assets.values());

