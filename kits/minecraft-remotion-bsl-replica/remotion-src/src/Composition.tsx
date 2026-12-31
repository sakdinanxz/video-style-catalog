import React, { useMemo } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import rawSpec from "./data/spec.json";
import { SceneRenderer, ShotSpec } from "./components/SceneRenderer";
import { EndEyesSting } from "./components/EndEyesSting";

const shots = rawSpec.shots as ShotSpec[];

function findShotForFrame(frame: number): ShotSpec {
  for (let i = 0; i < shots.length; i++) {
    const s = shots[i];
    if (frame >= s.timing.start_frame_30fps && frame < s.timing.end_frame_30fps) {
      return s;
    }
  }
  return shots[shots.length - 1];
}

export const TinyZombieComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  const activeShot = useMemo(() => findShotForFrame(frame), [frame]);
  const localFrame = Math.max(0, frame - activeShot.timing.start_frame_30fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Audio src={staticFile("audio.m4a")} />

      {activeShot.set === "end_eyes" ? (
        <EndEyesSting localFrame={localFrame} />
      ) : (
        <>
          <ThreeCanvas
            width={width}
            height={height}
            shadows
            gl={{ antialias: true, powerPreference: "high-performance" }}
            style={{ position: "absolute", inset: 0 }}
          >
            <SceneRenderer shot={activeShot} localFrame={localFrame} fps={fps} />
          </ThreeCanvas>
          {/* Subtle ig-edit / BSL filmic lens vignette */}
          <AbsoluteFill
            style={{
              pointerEvents: "none",
              background:
                "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.22) 100%)",
            }}
          />
        </>
      )}
    </AbsoluteFill>
  );
};
