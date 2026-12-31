import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// Minimalist White-Canvas Paper Slide Transition (Signature short-form Minecraft explainer aesthetic)
// Slides smoothly from right -> center (in), stays crisp off-white paper canvas, then whips out cleanly left.
export const PaperSlideCanvas: React.FC<{
  slideInFrame: number;
  wipeOutFrame: number;
  children: React.ReactNode;
}> = ({ slideInFrame, wipeOutFrame, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: Math.max(0, frame - slideInFrame),
    fps,
    config: { damping: 20, stiffness: 155, mass: 0.9 },
  });

  const exitProgress = spring({
    frame: Math.max(0, frame - wipeOutFrame),
    fps,
    config: { damping: 22, stiffness: 185, mass: 0.8 },
  });

  const translateX =
    frame < slideInFrame
      ? 1320
      : frame < wipeOutFrame
      ? interpolate(enterProgress, [0, 1], [1320, 0])
      : interpolate(exitProgress, [0, 1], [0, -1340]);

  if (frame < slideInFrame - 2 || frame > wipeOutFrame + 38) {
    return null;
  }

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${translateX}px, 0, 0)`,
        backgroundColor: "#F6F5F0",
        boxShadow:
          "-28px 0 60px rgba(10, 14, 24, 0.36), 28px 0 60px rgba(10, 14, 24, 0.28)",
        overflow: "hidden",
      }}
    >
      {/* Subtle architectural dot-grid & warm paper lighting */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(30, 36, 48, 0.085) 1.25px, transparent 1.25px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 42%, rgba(255,255,255,0.68) 0%, rgba(238,236,228,0.52) 100%)",
        }}
      />

      {/* Left Paper Edge Highlight Seam */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: 4,
          background: "linear-gradient(180deg, #FFFFFF 0%, #E3E0D6 100%)",
        }}
      />

      {/* Clean Minimal Editorial Corner Labels */}
      <div
        style={{
          position: "absolute",
          top: 26,
          left: 38,
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontFamily: "'LINESeedTH', system-ui, sans-serif",
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "0.08em",
          color: "#6B7280",
          textTransform: "uppercase",
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: 2,
            backgroundColor: "#0EA5E9",
            display: "inline-block",
          }}
        />
        MINECRAFT CRAFTING GUIDE · 3×3
      </div>

      <div
        style={{
          position: "absolute",
          top: 26,
          right: 38,
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          fontSize: 12,
          fontWeight: 700,
          color: "#9CA3AF",
          letterSpacing: "0.06em",
        }}
      >
        RECIPE // BEACON
      </div>

      {children}
    </AbsoluteFill>
  );
};
