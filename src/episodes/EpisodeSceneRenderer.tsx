import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';

import type {EpisodeDefinition, EpisodeScene} from './episodeTypes';
import {resolveAsset} from '../assets/assetResolver';

type Props = {
  episode: EpisodeDefinition;
  scene: EpisodeScene;
};

const getAssetComponent = (
  episode: EpisodeDefinition,
  assetId: string,
): React.ComponentType<any> => {
  const reference = episode.assets.assets.find(
    (asset) => asset.assetId === assetId,
  );

  if (!reference) {
    throw new Error(
      `Episode "${episode.id}" is missing asset "${assetId}" in its manifest.`,
    );
  }

  const asset = resolveAsset(reference, episode.id);

  if (!asset.component) {
    throw new Error(
      `Asset "${assetId}@${reference.version}" has no component.`,
    );
  }

  return asset.component;
};

export const EpisodeSceneRenderer: React.FC<Props> = ({
  episode,
  scene,
}) => {
  const sceneFrame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const Environment = getAssetComponent(
    episode,
    scene.environmentId,
  );

  const activeTracks = scene.characterTracks.filter((track) => {
    return (
      sceneFrame >= track.startFrame &&
      sceneFrame < track.startFrame + track.durationInFrames
    );
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(155deg, #172B50 0%, #345D80 52%, #F3B78A 100%)',
        overflow: 'hidden',
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        camera={{fov: 35, position: [0, 0, 12]}}
        style={{backgroundColor: 'transparent'}}
      >
        <ambientLight intensity={1.3} />

        <directionalLight
          position={[4, 8, 6]}
          intensity={2.3}
        />

        <pointLight
          position={[-4, 3, 5]}
          intensity={1}
          color="#FFD8B0"
        />

        {React.createElement(Environment)}

        {scene.propIds.map((propId) => {
          const Prop = getAssetComponent(episode, propId);

          return React.createElement(Prop, {
            key: propId,
            frame: sceneFrame,
            visible: true,
          });
        })}

        {activeTracks.map((track) => {
          const Character = getAssetComponent(
            episode,
            track.character,
          );

          return React.createElement(Character, {
            key: track.id,
            frame: sceneFrame - track.startFrame,
            expression: track.expression,
            animation: track.animation,
            viseme: track.viseme ?? 'REST',
          });
        })}
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
