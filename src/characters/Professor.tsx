import React from 'react';
import {mat, COLORS} from './materials';

type Props = {
  frame: number;
};

const Eye = ({x}: {x: number}) => (
  <mesh position={[x, 0.53, 0.575]} scale={[0.085, 0.125, 0.055]}>
    <sphereGeometry args={[1, 14, 12]} />
    {mat(COLORS.eye)}
  </mesh>
);

export const Professor: React.FC<Props> = ({frame}) => {
  const bob = Math.sin(frame / 12) * 0.055;
  const wave = Math.sin(frame / 9) * 0.20;

  return (
    <group position={[-1.05, -0.55 + bob, 0]}>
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

      {/* Hair fringe */}
      <mesh position={[0, 0.77, 0.39]} scale={[0.48, 0.13, 0.15]}>
        <sphereGeometry args={[1, 16, 10]} />
        {mat(COLORS.hair)}
      </mesh>

      {/* Glasses frames */}
      {[-0.22, 0.22].map((x) => (
        <mesh
          key={x}
          position={[x, 0.53, 0.615]}
          rotation={[0, 0, 0]}
        >
          <torusGeometry args={[0.145, 0.025, 8, 24]} />
          {mat('#49352D', 0.45)}
        </mesh>
      ))}

      {/* Glasses bridge */}
      <mesh position={[0, 0.53, 0.615]} scale={[0.10, 0.025, 0.025]}>
        <sphereGeometry args={[1, 12, 8]} />
        {mat('#49352D', 0.45)}
      </mesh>

      {/* Eyes */}
      <Eye x={-0.22} />
      <Eye x={0.22} />

      {/* Nose */}
      <mesh position={[0, 0.34, 0.57]} scale={[0.10, 0.12, 0.08]}>
        <sphereGeometry args={[1, 12, 10]} />
        {mat('#EAA77F')}
      </mesh>

      {/* Mouth */}
      <mesh position={[0, 0.14, 0.55]} scale={[0.13, 0.055, 0.04]}>
        <sphereGeometry args={[1, 12, 8]} />
        {mat('#542D35')}
      </mesh>

      {/* Left arm */}
      <group position={[-0.64, -0.45, 0]} rotation={[0, 0, wave]}>
        <mesh scale={[0.22, 0.55, 0.22]}>
          <sphereGeometry args={[1, 14, 12]} />
          {mat(COLORS.coat)}
        </mesh>
      </group>

      {/* Right arm and hand */}
      <group position={[0.64, -0.45, 0]} rotation={[0, 0, -wave - 0.25]}>
        <mesh scale={[0.22, 0.55, 0.22]}>
          <sphereGeometry args={[1, 14, 12]} />
          {mat(COLORS.coat)}
        </mesh>
        <mesh position={[0, -0.52, 0]}>
          <sphereGeometry args={[0.17, 14, 12]} />
          {mat(COLORS.skin)}
        </mesh>
      </group>

      {/* Legs and shoes */}
      {[-0.32, 0.32].map((x) => (
        <group key={x} position={[x, -1.40, 0]}>
          <mesh scale={[0.24, 0.36, 0.27]}>
            <sphereGeometry args={[1, 14, 12]} />
            {mat(COLORS.trousers)}
          </mesh>
          <mesh position={[0, -0.22, 0.08]} scale={[0.27, 0.14, 0.38]}>
            <sphereGeometry args={[1, 14, 10]} />
            {mat('#25283A')}
          </mesh>
        </group>
      ))}
    </group>
  );
};
