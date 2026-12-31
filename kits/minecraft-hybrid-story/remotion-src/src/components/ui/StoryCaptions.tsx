import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CaptionCue } from "../../data/storySpec";

// Adaptive Thai + EN Story Captions (LINE Seed Sans TH Bold)
// Generous line-height & padding prevent Thai top tone-marks/vowels from clipping.
export const StoryCaptions: React.FC<{ cues: CaptionCue[] }> = ({ cues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = cues.find(
    (c) => frame >= c.startFrame && frame <= c.endFrame
  );
  if (!active) return null;

  const localF = frame - active.startFrame;
  const remainingF = active.endFrame - frame;

  const pop = spring({
    frame: localF,
    fps,
    config: { damping: 18, stiffness: 210, mass: 0.7 },
  });
  const fadeOut = interpolate(remainingF, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(1, pop * 1.15) * fadeOut;
  const translateY = interpolate(pop, [0, 1], [16, 0]);

  const isLight = active.theme === "light";

  // Split around highlight word if present
  const renderText = () => {
    if (!active.highlight || !active.text.includes(active.highlight)) {
      return active.text;
    }
    const idx = active.text.indexOf(active.highlight);
    const before = active.text.slice(0, idx);
    const match = active.text.slice(idx, idx + active.highlight.length);
    const after = active.text.slice(idx + active.highlight.length);
    return (
      <>
        {before}
        <span
          style={{
            color: isLight ? "#0284C7" : "#5CECE6",
            textShadow: isLight
              ? "none"
              : "0 0 18px rgba(92, 236, 230, 0.55), 0 3px 10px rgba(0,0,0,0.85)",
          }}
        >
          {match}
        </span>
        {after}
      </>
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 34,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pointerEvents: "none",
        opacity,
        transform: `translate3d(0, ${translateY}px, 0)`,
        zIndex: 40,
      }}
    >
      <div
        style={{
          fontFamily: "'LINESeedTH', 'Noto Sans Thai', sans-serif",
          fontSize: 30,
          fontWeight: 700,
          lineHeight: 1.5,
          padding: "10px 28px",
          borderRadius: 14,
          color: isLight ? "#181C24" : "#FFFFFF",
          backgroundColor: isLight
            ? "rgba(255, 255, 255, 0.88)"
            : "rgba(10, 14, 24, 0.62)",
          border: isLight
            ? "1.5px solid rgba(15, 23, 42, 0.08)"
            : "1.5px solid rgba(255, 255, 255, 0.14)",
          boxShadow: isLight
            ? "0 10px 28px rgba(15, 23, 42, 0.09)"
            : "0 12px 32px rgba(0, 0, 0, 0.45)",
          textShadow: isLight ? "none" : "0 2px 10px rgba(0, 0, 0, 0.8)",
          backdropFilter: "blur(8px)",
          whiteSpace: "nowrap",
        }}
      >
        {renderText()}
      </div>
    </div>
  );
};
