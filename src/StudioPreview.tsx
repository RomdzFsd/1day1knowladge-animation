import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {Professor} from './characters/Professor';
import {Buddy} from './characters/Buddy';
import {mat} from './characters/materials';
import {Expression} from './characters/expressions';
import {Animation} from './characters/animationTypes';

export const StudioPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const animations: Animation[] = [
    'idle',
    'walk',
    'run',
    'talk',
    'explain',
    'point',
    'jump',
    'fall',
    'laugh',
    'react',
  ];

  const animation = animations[
    Math.floor(frame / 30) % animations.length
  ];

  const expressions: Expression[] = [
    'happy',
    'surprised',
    'confused',
    'thinking',
    'laughing',
    'sad',
    'angry',
    'neutral',
  ];

  const expressionIndex = Math.floor(frame / 36) % expressions.length;

  const professorExpression = expressions[expressionIndex];
  const buddyExpression =
    expressions[(expressionIndex + 1) % expressions.length];

  const titleOpacity = interpolate(
    frame,
    [0, 20, 130, 150],
    [0, 1, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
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
        <pointLight
          position={[-4, 3, 5]}
          intensity={1.0}
          color="#FFD8B0"
        />

        <mesh position={[-2.1, 2.0, -2]} scale={0.65}>
          <sphereGeometry args={[1, 12, 10]} />
          {mat('#6686A5')}
        </mesh>

        <mesh position={[2.2, 2.2, -2]} scale={0.8}>
          <sphereGeometry args={[1, 12, 10]} />
          {mat('#719BB5')}
        </mesh>

        <Professor
          frame={frame}
          expression={professorExpression}
          animation={animation}
        />

        <Buddy
          frame={frame}
          expression={buddyExpression}
          animation={animation}
        />

        <mesh position={[0, -2.35, -1]}>
          <boxGeometry args={[7, 0.16, 2]} />
          {mat('#D8A88B')}
        </mesh>
      </ThreeCanvas>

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
