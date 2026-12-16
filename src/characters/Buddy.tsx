import React from 'react';
import {mat, COLORS} from './materials';
import {ExpressionFace, Expression} from './expressions';
import {Animation} from './animationTypes';
import {getBlendedAnimationPose} from './animationController';
import {Viseme} from './visemeTypes';

type Props = {
  frame: number;
  expression?: Expression;
  animation?: Animation;
  transitionFrom?: Animation;
  transitionProgress?: number;
  viseme?: Viseme;
};

export const Buddy: React.FC<Props> = ({
  frame,
  expression = 'happy',
  animation = 'idle',
  transitionFrom,
  transitionProgress = 1,
  viseme = 'REST',
}) => {
  const pose = getBlendedAnimationPose(
    transitionFrom ?? animation,
    animation,
    frame,
    'buddy',
    transitionProgress,
  );

  return (
    <group
      position={[1.05, -0.55 + pose.bodyY, 0]}
      rotation={[0, 0, pose.bodyRotation]}
    >
      {/* Main body */}
      <mesh position={[0, -0.35, 0]} scale={[0.76, 0.90, 0.50]}>
        <sphereGeometry args={[1, 20, 16]} />
        {mat(COLORS.cyan)}
      </mesh>

      {/* Head */}
      <mesh position={[0, 0.55, 0]} scale={[0.65, 0.65, 0.54]}>
        <sphereGeometry args={[1, 22, 18]} />
        {mat(COLORS.cyanLight)}
      </mesh>

      {/* Antenna */}
      <mesh position={[0, 1.17, 0]}>
        <cylinderGeometry args={[0.045, 0.07, 0.25, 10]} />
        {mat(COLORS.cyanDark)}
      </mesh>

      <mesh position={[0, 1.33, 0]}>
        <sphereGeometry args={[0.13, 14, 12]} />
        {mat(COLORS.gold)}
      </mesh>

      <ExpressionFace expression={expression} character="buddy" frame={frame} viseme={viseme} />

      {/* Chest panel */}
      <mesh position={[0, -0.36, 0.47]} scale={[0.32, 0.25, 0.07]}>
        <sphereGeometry args={[1, 16, 12]} />
        {mat('#8BF0DF')}
      </mesh>

      <mesh position={[0, -0.36, 0.54]}>
        <sphereGeometry args={[0.075, 12, 10]} />
        {mat(COLORS.gold)}
      </mesh>

      {/* Animated arms */}
      {[
        {x: -0.72, rotation: pose.leftArmRotation},
        {x: 0.72, rotation: pose.rightArmRotation},
      ].map(({x, rotation}) => (
        <group
          key={x}
          position={[x, -0.40, 0]}
          rotation={[0, 0, rotation]}
        >
          <mesh scale={[0.23, 0.52, 0.23]}>
            <sphereGeometry args={[1, 14, 12]} />
            {mat(COLORS.cyan)}
          </mesh>
        </group>
      ))}

      {/* Animated feet */}
      {[
        {x: -0.35, rotation: pose.leftLegRotation},
        {x: 0.35, rotation: pose.rightLegRotation},
      ].map(({x, rotation}) => (
        <group
          key={x}
          position={[x, -1.18, 0]}
          rotation={[0, 0, rotation]}
        >
          <mesh scale={[0.27, 0.20, 0.30]}>
            <sphereGeometry args={[1, 14, 12]} />
            {mat(COLORS.cyanDark)}
          </mesh>
        </group>
      ))}
    </group>
  );
};
