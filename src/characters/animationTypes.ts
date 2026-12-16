export type Animation =
  | 'idle'
  | 'walk'
  | 'run'
  | 'talk'
  | 'explain'
  | 'point'
  | 'jump'
  | 'fall'
  | 'laugh'
  | 'react';

export type CharacterType = 'professor' | 'buddy';

export type AnimationPose = {
  bodyY: number;
  bodyRotation: number;
  leftArmRotation: number;
  rightArmRotation: number;
  leftLegRotation: number;
  rightLegRotation: number;
};
