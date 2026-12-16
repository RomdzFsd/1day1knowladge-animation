
import React from 'react';
import {mat} from '../characters/materials';

type Props = {
  frame: number;
  visible?: boolean;
};

export const KnowledgeOrb: React.FC<Props> = ({
  frame,
  visible = true,
}) => {
  if (!visible) return null;

  const bob = Math.sin(frame / 12) * 0.10;
  const rotation = frame / 45;

  return (
    <group
      position={[0, 0.65 + bob, 1.0]}
      rotation={[0, rotation, 0]}
    >
      {/* Main energy sphere */}
      <mesh>
        <sphereGeometry args={[0.36, 24, 18]} />
        <meshStandardMaterial
          color="#63DDF0"
          emissive="#168DAF"
          emissiveIntensity={0.65}
          roughness={0.25}
          metalness={0.12}
        />
      </mesh>

      {/* Outer ring */}
      <mesh rotation={[0.5, 0, 0.3]}>
        <torusGeometry args={[0.49, 0.025, 8, 40]} />
        {mat('#FFE08A', 0.3)}
      </mesh>

      {/* Inner core */}
      <mesh scale={0.45}>
        <sphereGeometry args={[0.36, 16, 12]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>

      {/* Small orbiting particles */}
      {[0, 1, 2].map((index) => {
        const angle = rotation * 1.8 + (index * Math.PI * 2) / 3;

        return (
          <mesh
            key={index}
            position={[
              Math.cos(angle) * 0.56,
              Math.sin(angle * 1.3) * 0.12,
              Math.sin(angle) * 0.56,
            ]}
          >
            <sphereGeometry args={[0.055, 10, 8]} />
            <meshBasicMaterial color="#FFE08A" />
          </mesh>
        );
      })}
    </group>
  );
};
