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

export const Professor: React.FC<Props> = ({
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
    'professor',
    transitionProgress,
  );

  return (
    <group
      position={[-1.05, -0.55 + pose.bodyY, 0]}
      rotation={[0, 0, pose.bodyRotation]}
    >
      {/* Coat body */}
      <mesh position={[0, -0.65, 0]} scale={[0.68, 0.88, 0.43]}>
        <sphereGeometry args={[1, 20, 16]} />
        {mat(COLORS.coat)}
      </mesh>

      {/* Shirt and tie */}
      <mesh position={[0, -0.15, 0.405]} scale={[0.22, 0.40, 0.055]}>
        <sphereGeometry args={[1, 14, 12]} />
        {mat('#FFFFFF')}
      </mesh>

      <mesh position={[0, -0.42, 0.465]} scale={[0.085, 0.30, 0.055]}>
        <coneGeometry args={[1, 1, 5]} />
        {mat(COLORS.tie)}
      </mesh>

      {/* Coat lapels */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 0.19, -0.12, 0.43]}
          rotation={[0, 0, side * -0.22]}
          scale={[0.15, 0.43, 0.045]}
        >
          <sphereGeometry args={[1, 12, 10]} />
          {mat(COLORS.coatShadow)}
        </mesh>
      ))}

      {/* Head */}
      <mesh position={[0, 0.48, 0]} scale={[0.65, 0.68, 0.55]}>
        <sphereGeometry args={[1, 24, 20]} />
        {mat(COLORS.skin)}
      </mesh>

      {/* Hair */}
      <mesh position={[0, 0.91, -0.015]} scale={[0.66, 0.30, 0.55]}>
        <sphereGeometry args={[1, 20, 14]} />
        {mat(COLORS.hair)}
      </mesh>

      <mesh position={[0, 0.77, 0.39]} scale={[0.48, 0.13, 0.15]}>
        <sphereGeometry args={[1, 16, 10]} />
        {mat(COLORS.hair)}
      </mesh>

      {/* Glasses */}
      {[-0.22, 0.22].map((x) => (
        <mesh key={x} position={[x, 0.53, 0.615]}>
          <torusGeometry args={[0.145, 0.025, 8, 24]} />
          {mat('#49352D', 0.45)}
        </mesh>
      ))}

      <mesh position={[0, 0.53, 0.615]} scale={[0.10, 0.025, 0.025]}>
        <sphereGeometry args={[1, 12, 8]} />
        {mat('#49352D', 0.45)}
      </mesh>

      <ExpressionFace expression={expression} character="professor" frame={frame} viseme={viseme} />

      {/* Left arm */}
      <group
        position={[-0.64, -0.45, 0]}
        rotation={[0, 0, pose.leftArmRotation]}
      >
        <mesh scale={[0.22, 0.55, 0.22]}>
          <sphereGeometry args={[1, 14, 12]} />
          {mat(COLORS.coat)}
        </mesh>
      </group>

      {/* Right arm */}
      <group
        position={[0.64, -0.45, 0]}
        rotation={[0, 0, pose.rightArmRotation]}
      >
        <mesh scale={[0.22, 0.55, 0.22]}>
          <sphereGeometry args={[1, 14, 12]} />
          {mat(COLORS.coat)}
        </mesh>
        <mesh position={[0, -0.52, 0]}>
          <sphereGeometry args={[0.17, 14, 12]} />
          {mat(COLORS.skin)}
        </mesh>
      </group>

      {/* Animated legs and shoes */}
      {[
        {x: -0.32, rotation: pose.leftLegRotation},
        {x: 0.32, rotation: pose.rightLegRotation},
      ].map(({x, rotation}) => (
        <group
          key={x}
          position={[x, -1.20, 0]}
          rotation={[0, 0, rotation]}
        >
          <mesh position={[0, -0.20, 0]} scale={[0.24, 0.36, 0.27]}>
            <sphereGeometry args={[1, 14, 12]} />
            {mat(COLORS.trousers)}
          </mesh>
          <mesh position={[0, -0.42, 0.08]} scale={[0.27, 0.14, 0.38]}>
            <sphereGeometry args={[1, 14, 10]} />
            {mat('#25283A')}
          </mesh>
        </group>
      ))}
    </group>
  );
};
