import React from "react";
import { Composition } from "remotion";
import { TinyZombieComposition } from "./Composition";
import { TinyZombieHook60fps } from "./components/HookMaster60fps";
import rawSpec from "./data/spec.json";

export const RemotionRoot: React.FC = () => {
  const fps = rawSpec.meta.render_fps;
  const durationInFrames = Math.round(rawSpec.meta.duration_sec * fps);

  return (
    <>
      <Composition
        id="TinyZombieReplica"
        component={TinyZombieComposition}
        durationInFrames={durationInFrames}
        fps={fps}
        width={rawSpec.meta.resolution.width}
        height={rawSpec.meta.resolution.height}
      />
      <Composition
        id="TinyZombieHook60fps"
        component={TinyZombieHook60fps}
        durationInFrames={720}
        fps={60}
        width={1280}
        height={720}
      />
    </>
  );
};
