
import React from 'react';
import {mat} from '../characters/materials';

export const Blackboard: React.FC = () => {
  return (
    <group position={[0, 1.15, -3.35]}>
      {/* Wooden frame */}
      <mesh>
        <boxGeometry args={[2.85, 1.55, 0.12]} />
        {mat('#8A593B')}
      </mesh>

      {/* Green writing surface */}
      <mesh position={[0, 0, 0.075]}>
        <boxGeometry args={[2.65, 1.35, 0.025]} />
        {mat('#244C48')}
      </mesh>

      {/* Chalk tray */}
      <mesh position={[0, -0.76, 0.13]}>
        <boxGeometry args={[2.75, 0.09, 0.20]} />
        {mat('#A66D45')}
      </mesh>

      {/* Chalk pieces */}
      <mesh position={[-0.85, -0.68, 0.25]} rotation={[0, 0, 0.08]}>
        <boxGeometry args={[0.18, 0.035, 0.035]} />
        {mat('#F5F0D8')}
      </mesh>

      <mesh position={[0.85, -0.68, 0.25]}>
        <boxGeometry args={[0.13, 0.035, 0.035]} />
        {mat('#F1D27B')}
      </mesh>
    </group>
  );
};
