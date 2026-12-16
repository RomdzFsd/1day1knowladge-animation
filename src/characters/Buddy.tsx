import React from 'react';
import {mat, COLORS} from './materials';

type Props = {
  frame: number;
};

export const Buddy: React.FC<Props> = ({frame}) => {
  const bob = Math.sin(frame / 10 + 1) * 0.09;
  const tilt = Math.sin(frame / 17) * 0.10;
  const armWave = Math.sin(frame / 9) * 0.12;

  return (
    <group
      position={[1.05, -0.55 + bob, 0]}
      rotation={[0, 0, tilt]}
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

      {/* Eyes */}
      {[-0.23, 0.23].map((x) => (
        <mesh key={x} position={[x, 0.58, 0.515]} scale={[0.09, 0.13, 0.06]}>
          <sphereGeometry args={[1, 14, 12]} />
          {mat(COLORS.eye)}
        </mesh>
      ))}

      {/* Smile */}
      <mesh position={[0, 0.30, 0.54]} scale={[0.20, 0.07, 0.04]}>
        <sphereGeometry args={[1, 14, 10]} />
        {mat('#246B62')}
      </mesh>

      {/* Chest panel */}
      <mesh position={[0, -0.36, 0.47]} scale={[0.32, 0.25, 0.07]}>
        <sphereGeometry args={[1, 16, 12]} />
        {mat('#8BF0DF')}
      </mesh>

      {/* Chest indicator */}
      <mesh position={[0, -0.36, 0.54]}>
        <sphereGeometry args={[0.075, 12, 10]} />
        {mat(COLORS.gold)}
      </mesh>

      {/* Arms */}
      {[-0.72, 0.72].map((x, i) => (
        <group
          key={x}
          position={[x, -0.40, 0]}
          rotation={[0, 0, (i === 0 ? 1 : -1) * (0.3 + armWave)]}
        >
          <mesh scale={[0.23, 0.52, 0.23]}>
            <sphereGeometry args={[1, 14, 12]} />
            {mat(COLORS.cyan)}
          </mesh>
        </group>
      ))}

      {/* Feet */}
      {[-0.35, 0.35].map((x) => (
        <mesh key={x} position={[x, -1.18, 0]} scale={[0.27, 0.20, 0.30]}>
          <sphereGeometry args={[1, 14, 12]} />
          {mat(COLORS.cyanDark)}
        </mesh>
      ))}
    </group>
  );
};
