
import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {ThreeCanvas} from '@remotion/three';

const skin = '#F4B98D';
const coat = '#F5F3EE';
const dark = '#342A35';
const teal = '#36C9B5';

const mat = (color: string) => (
  <meshStandardMaterial
    color={color}
    roughness={0.82}
    flatShading
  />
);

const Eye = ({x, y}: {x: number; y: number}) => (
  <mesh position={[x, y, 0.57]} scale={[0.09, 0.13, 0.055]}>
    <sphereGeometry args={[1, 12, 10]} />
    {mat('#24202A')}
  </mesh>
);

const Professor = ({frame}: {frame: number}) => {
  const bob = Math.sin(frame / 12) * 0.07;
  const wave = Math.sin(frame / 9) * 0.22;

  return (
    <group position={[-1.05, -0.55 + bob, 0]}>
      {/* Body */}
      <mesh position={[0, -0.65, 0]} scale={[0.68, 0.88, 0.43]}>
        <sphereGeometry args={[1, 16, 12]} />
        {mat(coat)}
      </mesh>

      {/* Head */}
      <mesh position={[0, 0.48, 0]} scale={[0.65, 0.68, 0.55]}>
        <sphereGeometry args={[1, 20, 16]} />
        {mat(skin)}
      </mesh>

      {/* Hair */}
      <mesh position={[0, 0.93, -0.02]} scale={[0.65, 0.30, 0.52]}>
        <sphereGeometry args={[1, 14, 10]} />
        {mat('#49352D')}
      </mesh>

      {/* Eyes */}
      <Eye x={-0.22} y={0.53} />
      <Eye x={0.22} y={0.53} />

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

      {/* Arms */}
      <group position={[-0.64, -0.45, 0]} rotation={[0, 0, wave]}>
        <mesh scale={[0.22, 0.55, 0.22]}>
          <sphereGeometry args={[1, 12, 10]} />
          {mat(coat)}
        </mesh>
      </group>

      <group position={[0.64, -0.45, 0]} rotation={[0, 0, -wave - 0.25]}>
        <mesh scale={[0.22, 0.55, 0.22]}>
          <sphereGeometry args={[1, 12, 10]} />
          {mat(coat)}
        </mesh>
        <mesh position={[0, -0.52, 0]}>
          <sphereGeometry args={[0.17, 12, 10]} />
          {mat(skin)}
        </mesh>
      </group>

      {/* Legs */}
      {[-0.32, 0.32].map((x) => (
        <mesh key={x} position={[x, -1.40, 0]} scale={[0.24, 0.36, 0.27]}>
          <sphereGeometry args={[1, 12, 10]} />
          {mat('#343B53')}
        </mesh>
      ))}
    </group>
  );
};

const Buddy = ({frame}: {frame: number}) => {
  const bob = Math.sin(frame / 10 + 1) * 0.11;
  const tilt = Math.sin(frame / 17) * 0.12;

  return (
    <group position={[1.05, -0.55 + bob, 0]} rotation={[0, 0, tilt]}>
      {/* Chubby body */}
      <mesh position={[0, -0.35, 0]} scale={[0.76, 0.90, 0.50]}>
        <sphereGeometry args={[1, 16, 12]} />
        {mat(teal)}
      </mesh>

      {/* Head */}
      <mesh position={[0, 0.55, 0]} scale={[0.65, 0.65, 0.54]}>
        <sphereGeometry args={[1, 18, 14]} />
        {mat('#65E0C8')}
      </mesh>

      {/* Antenna */}
      <mesh position={[0, 1.17, 0]}>
        <cylinderGeometry args={[0.045, 0.07, 0.25, 8]} />
        {mat('#318F86')}
      </mesh>

      <mesh position={[0, 1.33, 0]}>
        <sphereGeometry args={[0.13, 10, 8]} />
        {mat('#FFCE69')}
      </mesh>

      {/* Eyes */}
      <Eye x={-0.23} y={0.58} />
      <Eye x={0.23} y={0.58} />

      {/* Smile */}
      <mesh position={[0, 0.30, 0.54]} scale={[0.20, 0.07, 0.04]}>
        <sphereGeometry args={[1, 12, 8]} />
        {mat('#246B62')}
      </mesh>

      {/* Arms */}
      {[-0.72, 0.72].map((x, i) => (
        <mesh
          key={x}
          position={[x, -0.40, 0]}
          rotation={[0, 0, (i === 0 ? 1 : -1) * 0.3]}
          scale={[0.23, 0.52, 0.23]}
        >
          <sphereGeometry args={[1, 12, 10]} />
          {mat(teal)}
        </mesh>
      ))}

      {/* Feet */}
      {[-0.35, 0.35].map((x) => (
        <mesh key={x} position={[x, -1.18, 0]} scale={[0.27, 0.20, 0.30]}>
          <sphereGeometry args={[1, 12, 10]} />
          {mat('#238F83')}
        </mesh>
      ))}
    </group>
  );
};

export const StudioPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: {
      damping: 14,
      stiffness: 85,
      mass: 0.8,
    },
  });

  const titleOpacity = interpolate(
    frame,
    [0, 20, 130, 150],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(155deg, #172B50 0%, #345D80 52%, #F3B78A 100%)',
        overflow: 'hidden',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        camera={{fov: 35, position: [0, 0, 12]}}
        style={{backgroundColor: 'transparent'}}
      >
        <ambientLight intensity={1.3} />
        <directionalLight position={[4, 8, 6]} intensity={2.3} />
        <pointLight position={[-4, 3, 5]} intensity={1.0} color="#FFD8B0" />

        {/* Background decorative spheres */}
        <mesh position={[-2.1, 2.0, -2]} scale={0.65}>
          <sphereGeometry args={[1, 12, 10]} />
          {mat('#6686A5')}
        </mesh>

        <mesh position={[2.2, 2.2, -2]} scale={0.8}>
          <sphereGeometry args={[1, 12, 10]} />
          {mat('#719BB5')}
        </mesh>

        <Professor frame={frame} />
        <Buddy frame={frame} />

        {/* Floor */}
        <mesh position={[0, -2.35, -1]}>
          <boxGeometry args={[7, 0.16, 2]} />
          {mat('#D8A88B')}
        </mesh>
      </ThreeCanvas>

      {/* Title overlay */}
      <div
        style={{
          position: 'absolute',
          top: 180,
          width: '100%',
          textAlign: 'center',
          opacity: titleOpacity,
          color: '#FFFFFF',
          fontSize: 76,
          fontWeight: 900,
          letterSpacing: 2,
          textShadow: '0 5px 20px #18243D88',
        }}
      >
        DID YOU KNOW?
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 190,
          width: '100%',
          textAlign: 'center',
          color: '#FFFFFF',
          fontSize: 32,
          fontWeight: 700,
          padding: '0 60px',
          boxSizing: 'border-box',
          textShadow: '0 3px 12px #18243D',
        }}
      >
        Meet Professor & Buddy!
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 90,
          width: '100%',
          textAlign: 'center',
          color: '#FFE4B9',
          fontSize: 23,
          fontWeight: 700,
          letterSpacing: 3,
        }}
      >
        1 DAY 1 KNOWLEDGE AND PROFIT
      </div>
    </AbsoluteFill>
  );
};
