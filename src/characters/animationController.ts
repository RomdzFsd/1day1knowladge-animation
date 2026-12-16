import {Animation, AnimationPose, CharacterType} from './animationTypes';

const clamp01 = (value: number) =>
  Math.max(0, Math.min(1, value));

const smoothstep = (value: number) => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};

export const getAnimationPose = (
  animation: Animation,
  frame: number,
  character: CharacterType
): AnimationPose => {
  const phase = frame / 30;
  const fast = Math.sin(phase * 10);
  const slow = Math.sin(phase * 3);
  const step = Math.sin(phase * 8);
  const jumpCycle = (frame % 30) / 30;
  const jumpLift = Math.sin(Math.PI * jumpCycle);
  const reactPulse = Math.sin(phase * 15) * Math.exp(-phase * 0.12);

  const buddy = character === 'buddy';
  const armScale = buddy ? 1.15 : 1;
  const legScale = buddy ? 0.85 : 1;

  const pose: AnimationPose = {
    bodyY: 0,
    bodyRotation: 0,
    leftArmRotation: 0,
    rightArmRotation: 0,
    leftLegRotation: 0,
    rightLegRotation: 0,
  };

  switch (animation) {
    case 'idle':
      pose.bodyY = slow * 0.035;
      pose.bodyRotation = slow * 0.025;
      pose.leftArmRotation = Math.sin(phase * 2) * 0.035;
      pose.rightArmRotation = -Math.sin(phase * 2) * 0.035;
      break;

    case 'walk':
      pose.bodyY = Math.abs(step) * 0.075;
      pose.bodyRotation = step * 0.035;
      pose.leftArmRotation = step * 0.38 * armScale;
      pose.rightArmRotation = -step * 0.38 * armScale;
      pose.leftLegRotation = -step * 0.48 * legScale;
      pose.rightLegRotation = step * 0.48 * legScale;
      break;

    case 'run':
      pose.bodyY = Math.abs(fast) * 0.13;
      pose.bodyRotation = fast * 0.055;
      pose.leftArmRotation = fast * 0.85 * armScale;
      pose.rightArmRotation = -fast * 0.85 * armScale;
      pose.leftLegRotation = -fast * 0.85 * legScale;
      pose.rightLegRotation = fast * 0.85 * legScale;
      break;

    case 'talk':
      pose.bodyY = Math.abs(Math.sin(phase * 5)) * 0.035;
      pose.leftArmRotation = Math.sin(phase * 4) * 0.12;
      pose.rightArmRotation = -Math.sin(phase * 4 + 1) * 0.16;
      break;

    case 'explain':
      pose.bodyY = slow * 0.025;
      pose.leftArmRotation = -0.75 + Math.sin(phase * 3) * 0.12;
      pose.rightArmRotation = -0.25 + Math.sin(phase * 3 + 1) * 0.10;
      break;

    case 'point':
      pose.rightArmRotation = -1.05 + Math.sin(phase * 2) * 0.035;
      pose.leftArmRotation = 0.12;
      pose.bodyRotation = -0.035;
      break;

    case 'jump':
      pose.bodyY = jumpLift * 0.65;
      pose.leftArmRotation = -jumpLift * 1.1;
      pose.rightArmRotation = jumpLift * 1.1;
      pose.leftLegRotation = jumpLift * 0.30;
      pose.rightLegRotation = -jumpLift * 0.30;
      break;

    case 'fall':
      pose.bodyRotation = 0.85;
      pose.bodyY = -0.12 + Math.sin(phase * 5) * 0.035;
      pose.leftArmRotation = 1.0;
      pose.rightArmRotation = -1.0;
      pose.leftLegRotation = -0.35;
      pose.rightLegRotation = 0.35;
      break;

    case 'laugh':
      pose.bodyY = Math.abs(Math.sin(phase * 9)) * 0.12;
      pose.bodyRotation = Math.sin(phase * 9) * 0.09;
      pose.leftArmRotation = -0.45 + Math.sin(phase * 9) * 0.15;
      pose.rightArmRotation = 0.45 - Math.sin(phase * 9) * 0.15;
      break;

    case 'react': {
      const pulse = clamp01(Math.abs(reactPulse));
      pose.bodyY = pulse * 0.18;
      pose.bodyRotation = Math.sin(phase * 15) * 0.07 * pulse;
      pose.leftArmRotation = -pulse * 0.85;
      pose.rightArmRotation = pulse * 0.85;
      break;
    }
  }

  // Small secondary movement keeps calm poses from feeling frozen.
  if (
    animation === 'idle' ||
    animation === 'talk' ||
    animation === 'explain' ||
    animation === 'point'
  ) {
    const personalityOffset = buddy ? 0.8 : 0;
    const breathing = Math.sin(phase * 1.7 + personalityOffset);
    const sway = Math.sin(phase * 0.85 + personalityOffset);

    pose.bodyY += breathing * 0.012;
    pose.bodyRotation += sway * 0.009;
  }

  return pose;
};

export const blendAnimationPoses = (
  from: AnimationPose,
  to: AnimationPose,
  progress: number
): AnimationPose => {
  const t = smoothstep(progress);

  return {
    bodyY: from.bodyY + (to.bodyY - from.bodyY) * t,
    bodyRotation:
      from.bodyRotation + (to.bodyRotation - from.bodyRotation) * t,
    leftArmRotation:
      from.leftArmRotation + (to.leftArmRotation - from.leftArmRotation) * t,
    rightArmRotation:
      from.rightArmRotation + (to.rightArmRotation - from.rightArmRotation) * t,
    leftLegRotation:
      from.leftLegRotation + (to.leftLegRotation - from.leftLegRotation) * t,
    rightLegRotation:
      from.rightLegRotation + (to.rightLegRotation - from.rightLegRotation) * t,
  };
};

export const getBlendedAnimationPose = (
  fromAnimation: Animation,
  toAnimation: Animation,
  frame: number,
  character: CharacterType,
  progress: number
): AnimationPose => {
  const fromPose = getAnimationPose(fromAnimation, frame, character);
  const toPose = getAnimationPose(toAnimation, frame, character);

  return blendAnimationPoses(fromPose, toPose, progress);
};
