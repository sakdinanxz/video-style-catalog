import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export const EndEyesSting: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(localFrame, [0, 2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pixel-exact calibration against 10_end_eyes.png (1280x720):
  // Left eye: x=511px (39.92%), Right eye: x=682px (53.28%), y=268px (37.22%), size: 17px
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000000",
        opacity,
      }}
      data-frame={frame}
    >
      <div
        style={{
          position: "absolute",
          left: "39.92%",
          top: "37.22%",
          width: 17,
          height: 17,
          backgroundColor: "#FFFFFF",
          boxShadow: "0 0 8px rgba(255,255,255,0.55)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "53.28%",
          top: "37.22%",
          width: 17,
          height: 17,
          backgroundColor: "#FFFFFF",
          boxShadow: "0 0 8px rgba(255,255,255,0.55)",
        }}
      />
    </AbsoluteFill>
  );
};
