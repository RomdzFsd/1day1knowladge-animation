
import {Animation, CharacterType} from './animationTypes';
import {Expression} from './expressions';

export type InteractionEvent = {
  id: string;
  startFrame: number;
  duration: number;
  character: CharacterType;
  animation: Animation;
  expression: Expression;
  prop: 'knowledge-orb';
};

export type ActiveInteraction = InteractionEvent & {
  progress: number;
};
