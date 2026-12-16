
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
import {VisemeCue} from './audio/audioTypes';
import {getVisemeAtFrame} from './audio/lipSyncController';
import {NarrationAudio} from './audio/NarrationAudio';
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

  const professorBaseIndex =
    Math.floor(frame / 90) % professorAnimations.length;
  const buddyBaseIndex =
    Math.floor(frame / 90) % buddyAnimations.length;

  const professorBaseAnimation = professorAnimations[professorBaseIndex];
  const buddyBaseAnimation = buddyAnimations[buddyBaseIndex];

  const professorAnimation =
    professorAction?.animation ?? professorBaseAnimation;
  const buddyAnimation =
    buddyAction?.animation ?? buddyBaseAnimation;

  const professorActiveEvent = activeInteractions.find(
    (event) => event.character === 'professor',
  );
  const buddyActiveEvent = activeInteractions.find(
    (event) => event.character === 'buddy',
  );

  const professorEndingEvent = interactionEvents.find(
    (event) =>
      event.character === 'professor' &&
      frame >= event.startFrame + event.duration &&
      frame < event.startFrame + event.duration + 12,
  );
  const buddyEndingEvent = interactionEvents.find(
    (event) =>
      event.character === 'buddy' &&
      frame >= event.startFrame + event.duration &&
      frame < event.startFrame + event.duration + 12,
  );

  const professorTransitionFrom = professorActiveEvent
    ? professorAnimations[
        (Math.floor((professorActiveEvent.startFrame - 1) / 90) %
          professorAnimations.length +
          professorAnimations.length) %
          professorAnimations.length
      ]
    : professorEndingEvent
      ? professorEndingEvent.animation
      : frame >= 90 && frame % 90 < 12
        ? professorAnimations[
            (professorBaseIndex - 1 + professorAnimations.length) %
              professorAnimations.length
          ]
        : professorAnimation;

  const buddyTransitionFrom = buddyActiveEvent
    ? buddyAnimations[
        (Math.floor((buddyActiveEvent.startFrame - 1) / 90) %
          buddyAnimations.length +
          buddyAnimations.length) %
          buddyAnimations.length
      ]
    : buddyEndingEvent
      ? buddyEndingEvent.animation
      : frame >= 90 && frame % 90 < 12
        ? buddyAnimations[
            (buddyBaseIndex - 1 + buddyAnimations.length) %
              buddyAnimations.length
          ]
        : buddyAnimation;

  const professorTransitionProgress = professorActiveEvent
    ? (frame - professorActiveEvent.startFrame) / 12
    : professorEndingEvent
      ? (frame -
          (professorEndingEvent.startFrame + professorEndingEvent.duration)) /
        12
      : frame % 90 / 12;

  const buddyTransitionProgress = buddyActiveEvent
    ? (frame - buddyActiveEvent.startFrame) / 12
    : buddyEndingEvent
      ? (frame -
          (buddyEndingEvent.startFrame + buddyEndingEvent.duration)) /
        12
      : frame % 90 / 12;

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

  // Temporary cue timeline for testing lip-sync timing.
  const visemeCues: VisemeCue[] = [
    {character: 'professor', startFrame: 30, endFrame: 38, viseme: 'AA'},
    {character: 'professor', startFrame: 38, endFrame: 46, viseme: 'EE'},
    {character: 'professor', startFrame: 46, endFrame: 54, viseme: 'FV'},
    {character: 'professor', startFrame: 54, endFrame: 62, viseme: 'MBP'},
    {character: 'professor', startFrame: 62, endFrame: 72, viseme: 'OO'},
    {character: 'professor', startFrame: 72, endFrame: 82, viseme: 'AA'},

    {character: 'buddy', startFrame: 110, endFrame: 118, viseme: 'OO'},
    {character: 'buddy', startFrame: 118, endFrame: 126, viseme: 'AA'},
    {character: 'buddy', startFrame: 126, endFrame: 134, viseme: 'EE'},
    {character: 'buddy', startFrame: 134, endFrame: 142, viseme: 'MBP'},
    {character: 'buddy', startFrame: 142, endFrame: 152, viseme: 'FV'},
  ];

  const professorViseme = getVisemeAtFrame(
    frame,
    'professor',
    visemeCues,
  );

  const buddyViseme = getVisemeAtFrame(
    frame,
    'buddy',
    visemeCues,
  );

  // Set to 'audio/narration.mp3' after adding a narration file.
  const narrationSrc: string | undefined = undefined;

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
      <NarrationAudio src={narrationSrc} />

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
          transitionFrom={professorTransitionFrom}
          transitionProgress={professorTransitionProgress}
          viseme={professorViseme}
        />

        <Buddy
          frame={frame}
          expression={buddyExpression}
          animation={buddyAnimation}
          transitionFrom={buddyTransitionFrom}
          transitionProgress={buddyTransitionProgress}
          viseme={buddyViseme}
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
