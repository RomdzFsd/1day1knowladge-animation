import React from 'react';
import {Audio, staticFile} from 'remotion';

type Props = {
  src?: string;
  volume?: number;
  startFrom?: number;
};

export const NarrationAudio: React.FC<Props> = ({
  src,
  volume = 1,
  startFrom = 0,
}) => {
  if (!src) {
    return null;
  }

  return (
    <Audio
      src={staticFile(src)}
      volume={volume}
      startFrom={startFrom}
    />
  );
};
