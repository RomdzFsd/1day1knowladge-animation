import React from 'react';
import {Composition} from 'remotion';
import {StudioPreview} from './StudioPreview';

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
    </>
  );
};
