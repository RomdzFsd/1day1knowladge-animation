import {Professor} from '../characters/Professor';
import {Buddy} from '../characters/Buddy';
import {Classroom} from '../environments/Classroom';
import {KnowledgeOrb} from '../props/KnowledgeOrb';
import {getAsset, registerAsset} from './assetRegistry';

export const registerDefaultAssets = (): void => {
  const defaults = [
    {
      id: 'professor',
      version: 1,
      kind: 'character' as const,
      scope: {type: 'global' as const},
      description: 'Base Professor character model.',
      component: Professor,
    },
    {
      id: 'buddy',
      version: 1,
      kind: 'character' as const,
      scope: {type: 'global' as const},
      description: 'Base Buddy character model.',
      component: Buddy,
    },
    {
      id: 'classroom',
      version: 1,
      kind: 'environment' as const,
      scope: {type: 'global' as const},
      description: 'Main classroom environment.',
      component: Classroom,
    },
    {
      id: 'knowledge-orb',
      version: 1,
      kind: 'prop' as const,
      scope: {type: 'global' as const},
      description: 'Animated knowledge orb prop.',
      component: KnowledgeOrb,
    },
  ];

  for (const asset of defaults) {
    const existing = getAsset(asset.id, asset.version);

    if (existing) {
      const matches =
        existing.component === asset.component &&
        existing.kind === asset.kind &&
        existing.scope.type === 'global' &&
        existing.description === asset.description;

      if (!matches) {
        throw new Error(
          `Default asset conflict: ${asset.id}@${asset.version}`,
        );
      }

      continue;
    }

    registerAsset(asset);
  }
};
