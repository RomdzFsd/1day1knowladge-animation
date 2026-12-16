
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
import {Classroom} from './environments/Classroom';
import {KnowledgeOrb} from './props/KnowledgeOrb';

import {Expression} from './characters/expressions';
import {Animation} from './characters/animationTypes';
import {InteractionEvent} from './characters/interactionTypes';
import {
  getActiveInteractions,
  getCharacterInteraction,
} from './characters/interactionController';

const interactionEvents: InteractionEvent[] = [
  {
    id: 'professor-introduces-orb',
    startFrame: 90,
    duration: 120,
    character: 'professor',
    animation: 'point',
    expression: 'happy',
    prop: 'knowledge-orb',
  },
  {
    id: 'buddy-reacts-to-orb',
    startFrame: 90,
    duration: 120,
    character: 'buddy',
    animation: 'react',
    expression: 'surprised',
    prop: 'knowledge-orb',
  },
];

export const StudioPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const activeInteractions = getActiveInteractions(
    frame,
    interactionEvents,
  );

  const professorAction = getCharacterInteraction(
    activeInteractions,
    'professor',
  );

  const buddyAction = getCharacterInteraction(
    activeInteractions,
    'buddy',
  );

  const professorAnimations: Animation[] = ['idle', 'talk', 'explain'];
  const buddyAnimations: Animation[] = ['idle', 'talk', 'react'];

  const professorAnimation =
    professorAction?.animation ??
    professorAnimations[Math.floor(frame / 90) % professorAnimations.length];

  const buddyAnimation =
    buddyAction?.animation ??
    buddyAnimations[Math.floor(frame / 90) % buddyAnimations.length];

  const professorExpressions: Expression[] = [
    'happy',
    'thinking',
    'neutral',
  ];

  const buddyExpressions: Expression[] = [
    'happy',
    'confused',
    'neutral',
  ];

  const professorExpression =
    professorAction?.expression ??
    professorExpressions[Math.floor(frame / 90) % professorExpressions.length];

  const buddyExpression =
    buddyAction?.expression ??
    buddyExpressions[Math.floor(frame / 90) % buddyExpressions.length];

  const orbVisible = activeInteractions.some(
    (interaction) => interaction.prop === 'knowledge-orb',
  );

  const titleOpacity = interpolate(
    frame,
    [0, 20, 260, 300],
    [0, 1, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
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
          intensity={1}
          color="#FFD8B0"
        />

        <Classroom />

        <KnowledgeOrb frame={frame} visible={orbVisible} />

        <Professor
          frame={frame}
          expression={professorExpression}
          animation={professorAnimation}
        />

        <Buddy
          frame={frame}
          expression={buddyExpression}
          animation={buddyAnimation}
        />
      </ThreeCanvas>

      <div
        style={{
          position: 'absolute',
          top: 150,
          width: '100%',
          textAlign: 'center',
          opacity: titleOpacity,
          color: '#FFFFFF',
          fontSize: 88,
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
          bottom: 210,
          width: '100%',
          textAlign: 'center',
          color: '#FFFFFF',
          fontSize: 38,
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
          bottom: 105,
          width: '100%',
          textAlign: 'center',
          color: '#FFE4B9',
          fontSize: 25,
          fontWeight: 700,
          letterSpacing: 3,
        }}
      >
        1 DAY 1 KNOWLEDGE AND PROFIT
      </div>
    </AbsoluteFill>
  );
};
