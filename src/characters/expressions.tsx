import React from 'react';
import {mat, COLORS} from './materials';

export type Expression =
  | 'neutral'
  | 'happy'
  | 'sad'
  | 'surprised'
  | 'angry'
  | 'confused'
  | 'thinking'
  | 'laughing';

type Props = {
  expression: Expression;
  character: 'professor' | 'buddy';
};

const expressionShape: Record<
  Expression,
  {eyeY: number; mouthX: number; mouthY: number; mouthHeight: number; mouthOffset: number}
> = {
  neutral:   {eyeY: 0.12, mouthX: 0.12, mouthY: 0.045, mouthHeight: 0.045, mouthOffset: 0},
  happy:     {eyeY: 0.10, mouthX: 0.19, mouthY: 0.075, mouthHeight: 0.06, mouthOffset: 0},
  sad:       {eyeY: 0.13, mouthX: 0.13, mouthY: 0.035, mouthHeight: 0.045, mouthOffset: -0.035},
  surprised:{eyeY: 0.18, mouthX: 0.075, mouthY: 0.09, mouthHeight: 0.085, mouthOffset: 0.015},
  angry:     {eyeY: 0.075, mouthX: 0.15, mouthY: 0.035, mouthHeight: 0.035, mouthOffset: 0},
  confused:  {eyeY: 0.15, mouthX: 0.10, mouthY: 0.045, mouthHeight: 0.05, mouthOffset: 0},
  thinking:  {eyeY: 0.09, mouthX: 0.08, mouthY: 0.035, mouthHeight: 0.04, mouthOffset: 0},
  laughing:  {eyeY: 0.055, mouthX: 0.17, mouthY: 0.12, mouthHeight: 0.10, mouthOffset: -0.005},
};

export const ExpressionFace: React.FC<Props> = ({
  expression,
  character,
}) => {
  const shape = expressionShape[expression];
  const isProfessor = character === 'professor';
  const eyeZ = isProfessor ? 0.575 : 0.515;
  const mouthZ = isProfessor ? 0.59 : 0.54;
  const eyeX = isProfessor ? 0.22 : 0.23;
  const eyeY = isProfessor ? 0.53 : 0.58;
  const mouthY = (isProfessor ? 0.14 : 0.30) + shape.mouthOffset;

  return (
    <group>
      {[-eyeX, eyeX].map((x, index) => {
        const confusedTilt =
          expression === 'confused' && index === 0 ? 0.18 : 0;
        const angryTilt =
          expression === 'angry' ? (index === 0 ? -0.22 : 0.22) : 0;

        return (
          <mesh
            key={x}
            position={[x, eyeY, eyeZ]}
            rotation={[0, 0, confusedTilt + angryTilt]}
            scale={[
              0.085,
              shape.eyeY,
              0.055,
            ]}
          >
            <sphereGeometry args={[1, 14, 12]} />
            {mat(COLORS.eye)}
          </mesh>
        );
      })}

      <mesh
        position={[0, mouthY, mouthZ]}
        scale={[shape.mouthX, shape.mouthY, 0.04]}
      >
        <sphereGeometry args={[1, 16, 12]} />
        {mat(isProfessor ? '#542D35' : '#246B62')}
      </mesh>
    </group>
  );
};
