import React from "react";
import { Composition } from "remotion";
import { HybridStoryMaster60fps } from "./components/HybridStoryMaster60fps";
import { STORY_SPEC } from "./data/storySpec";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MinecraftHybridStory60fps"
        component={HybridStoryMaster60fps}
        durationInFrames={STORY_SPEC.totalFrames}
        fps={STORY_SPEC.fps}
        width={STORY_SPEC.width}
        height={STORY_SPEC.height}
        defaultProps={{ withAudio: true }}
      />
    </>
  );
};
