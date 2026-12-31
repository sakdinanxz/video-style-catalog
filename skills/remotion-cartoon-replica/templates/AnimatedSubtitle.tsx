import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import captions from "../data/captions.json";

interface CaptionLine {
  start: number;
  end: number;
  text: string;
}

export const AnimatedSubtitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const active = (captions as CaptionLine[]).find(
    (c) => currentSec >= c.start && currentSec < c.end
  );

  if (!active) return null;

  const localFrame = Math.max(0, Math.round((currentSec - active.start) * fps));
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 260, mass: 0.6 },
  });

  const scale = interpolate(enter, [0, 1], [0.92, 1.0]);
  const translateY = interpolate(enter, [0, 1], [8, 0]);
  const opacity = interpolate(localFrame, [0, 4], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: "69.5%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        paddingLeft: 56,
        paddingRight: 56,
        pointerEvents: "none",
        zIndex: 90,
      }}
    >
      <div
        style={{
          fontFamily: "'LINESeedSansTH', sans-serif",
          fontWeight: 700,
          fontSize: 54,
          lineHeight: 1.2,
          textAlign: "center",
          color: "#FFFFFF",
          WebkitTextStroke: "13px #141414",
          paintOrder: "stroke fill",
          textShadow: "0px 4px 10px rgba(0, 0, 0, 0.72)",
          transform: `translateY(${translateY}px) scale(${scale})`,
          opacity,
          letterSpacing: "0.01em",
        }}
      >
        {active.text}
      </div>
    </div>
  );
};
