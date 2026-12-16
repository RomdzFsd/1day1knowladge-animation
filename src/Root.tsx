import React from 'react';
import {Composition} from 'remotion';

import {StudioPreview} from './StudioPreview';
import {EpisodeComposition} from './episodes/EpisodeComposition';

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="StudioPreview"
        component={StudioPreview}
        durationInFrames={300}
        fps={30}
        width={720}
        height={1080}
      />

      <Composition
        id="Episode001"
        component={EpisodeComposition}
        defaultProps={{
          episodeId: 'episode-001',
        }}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};