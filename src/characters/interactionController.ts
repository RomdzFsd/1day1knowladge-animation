
import {
  ActiveInteraction,
  InteractionEvent,
} from './interactionTypes';

export const getActiveInteractions = (
  frame: number,
  events: InteractionEvent[],
): ActiveInteraction[] => {
  return events
    .filter((event) => {
      return (
        frame >= event.startFrame &&
        frame < event.startFrame + event.duration
      );
    })
    .map((event) => ({
      ...event,
      progress: Math.max(
        0,
        Math.min(
          1,
          (frame - event.startFrame) / event.duration,
        ),
      ),
    }));
};

export const getCharacterInteraction = (
  interactions: ActiveInteraction[],
  character: ActiveInteraction['character'],
) => {
  return interactions.find(
    (interaction) => interaction.character === character,
  );
};
