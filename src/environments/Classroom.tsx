
import React from 'react';
import {mat} from '../characters/materials';
import {Blackboard} from '../props/Blackboard';

const Window: React.FC<{x: number}> = ({x}) => (
  <group position={[x, 0.85, -3.45]}>
    {/* Window frame */}
    <mesh>
      <boxGeometry args={[0.78, 1.35, 0.10]} />
      {mat('#F0D8B8')}
    </mesh>

    {/* Glass */}
    <mesh position={[0, 0, 0.06]}>
      <boxGeometry args={[0.66, 1.22, 0.025]} />
      {mat('#83C5DF', 0.35)}
    </mesh>

    {/* Window crossbars */}
    <mesh position={[0, 0, 0.09]}>
      <boxGeometry args={[0.045, 1.22, 0.035]} />
      {mat('#F8E8CE')}
    </mesh>

    <mesh position={[0, 0, 0.09]}>
      <boxGeometry args={[0.66, 0.045, 0.035]} />
      {mat('#F8E8CE')}
    </mesh>
  </group>
);

const WallClock: React.FC = () => (
  <group position={[1.72, 2.05, -3.25]}>
    <mesh>
      <cylinderGeometry args={[0.25, 0.25, 0.09, 20]} />
      {mat('#F4E8D0')}
    </mesh>
    <mesh position={[0, 0, 0.055]}>
      <circleGeometry args={[0.21, 20]} />
      {mat('#FFF9E9')}
    </mesh>
    <mesh position={[0, 0.065, 0.075]}>
      <boxGeometry args={[0.018, 0.12, 0.015]} />
      {mat('#344054')}
    </mesh>
    <mesh position={[0.045, 0, 0.08]} rotation={[0, 0, -0.8]}>
      <boxGeometry args={[0.11, 0.018, 0.015]} />
      {mat('#344054')}
    </mesh>
  </group>
);

const Bookshelf: React.FC = () => (
  <group position={[-1.75, -1.25, -3.25]}>
    <mesh>
      <boxGeometry args={[0.62, 1.35, 0.32]} />
      {mat('#875638')}
    </mesh>

    {[-0.38, 0, 0.38].map((y) => (
      <mesh key={y} position={[0, y, 0.19]}>
        <boxGeometry args={[0.64, 0.055, 0.38]} />
        {mat('#C18A58')}
      </mesh>
    ))}

    {[
      {x: -0.19, y: -0.18, color: '#D66A55'},
      {x: -0.07, y: -0.18, color: '#E9C46A'},
      {x: 0.06, y: -0.18, color: '#5A91A5'},
      {x: 0.19, y: -0.18, color: '#8E78AD'},
      {x: -0.15, y: 0.22, color: '#5A91A5'},
      {x: 0, y: 0.22, color: '#D66A55'},
      {x: 0.15, y: 0.22, color: '#E9C46A'},
    ].map((book, i) => (
      <mesh
        key={i}
        position={[book.x, book.y, 0.22]}
        rotation={[0, 0, (i % 2 ? 1 : -1) * 0.06]}
      >
        <boxGeometry args={[0.095, 0.30, 0.12]} />
        {mat(book.color)}
      </mesh>
    ))}
  </group>
);

export const Classroom: React.FC = () => {
  return (
    <group>
      {/* Back wall */}
      <mesh position={[0, 0, -3.65]}>
        <boxGeometry args={[8, 8, 0.18]} />
        {mat('#D9D3C5')}
      </mesh>

      {/* Wall decoration */}
      <mesh position={[0, 2.65, -3.50]}>
        <boxGeometry args={[7.7, 0.10, 0.08]} />
        {mat('#B99A79')}
      </mesh>

      {/* Main classroom board */}
      <Blackboard />

      {/* Windows */}
      <Window x={-1.72} />
      <Window x={1.72} />

      {/* Clock and bookshelf */}
      <WallClock />
      <Bookshelf />

      {/* Floor */}
      <mesh position={[0, -2.42, -1.7]}>
        <boxGeometry args={[8, 0.16, 5]} />
        {mat('#C9A98B')}
      </mesh>

      {/* Floor front edge */}
      <mesh position={[0, -2.52, 0]}>
        <boxGeometry args={[8, 0.08, 0.25]} />
        {mat('#A98265')}
      </mesh>
    </group>
  );
};
