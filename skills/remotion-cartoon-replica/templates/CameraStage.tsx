import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

export type LightingPreset =
  | "day"
  | "indoor"
  | "rainy"
  | "court"
  | "night"
  | "sunset"
  | "sunsetMagenta"
  | "cyberNeon"
  | "outbackWarm";

export interface CameraStageProps {
  /** Far background clean-plate image (can be optically blurred for DOF) */
  bgSrc?: string;
  /** Optional midground ground/environment plate rendered at 1.0x hero parallax */
  midgroundLayer?: React.ReactNode;
  /** Optional extreme foreground bokeh layer (crates, grass, falling bills, pillars) */
  foregroundLayer?: React.ReactNode;
  /** Hero focal scale (forward dolly / close-up punch-in) */
  scale?: number;
  /** Horizontal camera pan in px */
  panX?: number;
  /** Vertical camera pan in px */
  panY?: number;
  /** 2.5D perspective pitch (e.g., crane-up bird's-eye tilt: 0..20deg) */
  rotateXDeg?: number;
  /** 2.5D perspective orbital yaw (e.g., sweeping arc pan: -8..+8deg) */
  rotateYDeg?: number;
  /** Optional subtle banking roll in degrees (default 0 — never fake wobble) */
  rotateZDeg?: number;
  /** CSS 3D perspective depth in px (default 1200) */
  perspectivePx?: number;
  /** Transform origin for zoom/dolly */
  origin?: string;
  /** Optical Depth-of-Field blur on far background (px, e.g. 4–9 for cinematic bokeh) */
  bgBlurPx?: number;
  /** Optical Depth-of-Field blur on extreme foreground elements (px, e.g. 5–12) */
  fgBlurPx?: number;
  /** Global lens blur (px) */
  blurPx?: number;
  /** True directional motion blur along X axis (SVG feGaussianBlur stdDeviation X) */
  motionBlurX?: number;
  /** True directional motion blur along Y axis (SVG feGaussianBlur stdDeviation Y) */
  motionBlurY?: number;
  /** Parallax multiplier for far background (default 0.45 for authentic 2.5D depth) */
  bgParallax?: number;
  /** Parallax multiplier for foreground bokeh layer (default 1.85) */
  fgParallax?: number;
  /** Scene color-bounce & atmosphere lighting preset */
  lighting?: LightingPreset;
  /** Directional whip-pan entry */
  whipIn?: "left" | "right" | "none";
  /** Directional whip-pan exit */
  whipOut?: "left" | "right" | "none";
  /** Optional speed dive-in white bloom transition (0..1) */
  diveBloom?: number;
  /** Sequence duration in frames (for whipOut calculation) */
  durationInFrames?: number;
  /** Soft cross-dissolve fade-in duration */
  fadeInFrames?: number;
  /** Step camera cadence to authentic 24fps (default true) */
  stepped24fps?: boolean;
  /** Hero plane SVG children (characters, props, shadows, dust) */
  children: React.ReactNode;
}

const LIGHTING_CONFIG: Record<
  LightingPreset,
  {
    vignette: number;
    rimColor: string;
    bounceOverlay: string;
    bounceBlend: React.CSSProperties["mixBlendMode"];
    shadowFlood: string;
  }
> = {
  day: {
    vignette: 0.14,
    rimColor: "rgba(255, 250, 230, 0.18)",
    bounceOverlay: "none",
    bounceBlend: "normal",
    shadowFlood: "#1A1412",
  },
  outbackWarm: {
    vignette: 0.18,
    rimColor: "rgba(255, 224, 152, 0.28)",
    bounceOverlay:
      "linear-gradient(180deg, rgba(255,212,138,0.08) 0%, rgba(218,128,62,0.12) 100%)",
    bounceBlend: "soft-light",
    shadowFlood: "#3B1E10",
  },
  indoor: {
    vignette: 0.16,
    rimColor: "rgba(255, 246, 224, 0.16)",
    bounceOverlay: "none",
    bounceBlend: "normal",
    shadowFlood: "#181414",
  },
  rainy: {
    vignette: 0.26,
    rimColor: "rgba(182, 212, 240, 0.20)",
    bounceOverlay:
      "linear-gradient(180deg, rgba(90,126,162,0.16) 0%, rgba(30,44,62,0.18) 100%)",
    bounceBlend: "multiply",
    shadowFlood: "#121A24",
  },
  court: {
    vignette: 0.28,
    rimColor: "rgba(255, 238, 198, 0.22)",
    bounceOverlay:
      "linear-gradient(180deg, rgba(255,222,168,0.10) 0%, rgba(62,36,22,0.14) 100%)",
    bounceBlend: "soft-light",
    shadowFlood: "#1C120E",
  },
  sunset: {
    vignette: 0.22,
    rimColor: "rgba(255, 198, 118, 0.30)",
    bounceOverlay:
      "linear-gradient(135deg, rgba(255,214,132,0.22) 0%, rgba(255,146,66,0.10) 55%, rgba(92,42,74,0.16) 100%)",
    bounceBlend: "screen",
    shadowFlood: "#2C1418",
  },
  sunsetMagenta: {
    vignette: 0.28,
    rimColor: "rgba(255, 142, 188, 0.34)",
    bounceOverlay:
      "linear-gradient(160deg, rgba(235,88,158,0.24) 0%, rgba(255,148,108,0.16) 48%, rgba(84,18,46,0.26) 100%)",
    bounceBlend: "soft-light",
    shadowFlood: "#320A16",
  },
  cyberNeon: {
    vignette: 0.34,
    rimColor: "rgba(92, 240, 255, 0.32)",
    bounceOverlay:
      "radial-gradient(circle at 30% 25%, rgba(84,235,255,0.18) 0%, rgba(255,112,164,0.10) 52%, rgba(10,16,38,0.34) 100%)",
    bounceBlend: "screen",
    shadowFlood: "#090E22",
  },
  night: {
    vignette: 0.42,
    rimColor: "rgba(154, 188, 255, 0.24)",
    bounceOverlay:
      "radial-gradient(circle at 65% 22%, rgba(160,185,255,0.08) 0%, rgba(12,16,46,0.34) 100%)",
    bounceBlend: "normal",
    shadowFlood: "#0A0E24",
  },
};

export const CameraStage: React.FC<CameraStageProps> = ({
  bgSrc,
  midgroundLayer,
  foregroundLayer,
  scale = 1,
  panX = 0,
  panY = 0,
  rotateXDeg = 0,
  rotateYDeg = 0,
  rotateZDeg = 0,
  perspectivePx = 1200,
  origin = "50% 50%",
  bgBlurPx = 0,
  fgBlurPx = 6,
  blurPx = 0,
  motionBlurX = 0,
  motionBlurY = 0,
  bgParallax = 0.45,
  fgParallax = 1.85,
  lighting = "day",
  whipIn = "none",
  whipOut = "none",
  diveBloom = 0,
  durationInFrames = 300,
  fadeInFrames = 0,
  stepped24fps = true,
  children,
}) => {
  const frame = useCurrentFrame();

  // Authentic 24fps stepped camera cadence (2-frame hold at 60fps)
  const stepFrame = stepped24fps ? Math.floor(frame / 2) * 2 : frame;
  // Authentic 12fps hand-drawn line boil seed (steps every 5 frames at 60fps)
  const boilSeed = (Math.floor(frame / 5) % 24) + 1;

  // Directional Whip-Pan IN / OUT with true horizontal motion streak
  let whipOffsetX = 0;
  let whipStreakX = 0;
  if (whipIn !== "none" && stepFrame < 16) {
    const dir = whipIn === "right" ? 1 : -1;
    whipOffsetX += interpolate(stepFrame, [0, 16], [dir * 1080, 0], {
      easing: Easing.out(Easing.cubic),
      extrapolateRight: "clamp",
    });
    whipStreakX += interpolate(stepFrame, [0, 5, 16], [26, 16, 0], {
      extrapolateRight: "clamp",
    });
  }
  if (whipOut !== "none" && stepFrame > durationInFrames - 16) {
    const dir = whipOut === "right" ? 1 : -1;
    const rem = stepFrame - (durationInFrames - 16);
    whipOffsetX += interpolate(rem, [0, 16], [0, dir * -1080], {
      easing: Easing.in(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    whipStreakX += interpolate(rem, [0, 8, 16], [0, 16, 28], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  const opacity =
    fadeInFrames > 0
      ? interpolate(frame, [0, fadeInFrames], [0, 1], { extrapolateRight: "clamp" })
      : 1;

  const totalMotionBlurX = motionBlurX + whipStreakX;
  const totalMotionBlurY = motionBlurY;
  const useDirectionalBlur = totalMotionBlurX > 0.5 || totalMotionBlurY > 0.5;

  const heroX = panX + whipOffsetX;
  const heroY = panY;

  // Depth-separated parallax offsets for authentic 2.5D camera motion
  const bgScale = 1 + (scale - 1) * Math.max(0.55, bgParallax) + (bgBlurPx > 0 ? 0.06 : 0.02);
  const bgX = heroX * bgParallax;
  const bgY = heroY * bgParallax;

  const fgScale = 1 + (scale - 1) * fgParallax;
  const fgX = heroX * fgParallax;
  const fgY = heroY * fgParallax;

  const cfg = LIGHTING_CONFIG[lighting];
  const transform3D =
    rotateXDeg !== 0 || rotateYDeg !== 0 || rotateZDeg !== 0
      ? `perspective(${perspectivePx}px) rotateX(${rotateXDeg}deg) rotateY(${rotateYDeg}deg) rotateZ(${rotateZDeg}deg)`
      : "";

  const masterFilter = [
    blurPx > 0.4 ? `blur(${blurPx}px)` : "",
    useDirectionalBlur ? "url(#dirMotionBlur)" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <AbsoluteFill style={{ backgroundColor: "#141418", overflow: "hidden", opacity }}>
      {/* Global hidden SVG filter definitions for directional motion blur */}
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <defs>
          <filter id="dirMotionBlur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation={`${totalMotionBlurX.toFixed(1)} ${totalMotionBlurY.toFixed(1)}`}
            />
          </filter>
        </defs>
      </svg>

      <div
        style={{
          position: "absolute",
          inset: 0,
          filter: masterFilter || "none",
        }}
      >
        {/* PLANE 1: FAR BACKGROUND (Optical Depth-of-Field Blur + Slower Parallax) */}
        {bgSrc && (
          <div
            style={{
              position: "absolute",
              inset: -40,
              transform: `${transform3D} translate(${bgX}px, ${bgY}px) scale(${bgScale})`,
              transformOrigin: origin,
              filter: bgBlurPx > 0.2 ? `blur(${bgBlurPx}px)` : "none",
            }}
          >
            <img
              src={bgSrc}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
        )}

        {/* PLANE 2: HERO FOCAL PLANE (Razor-Sharp Details, Characters, Ground Shadows & Dust) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `${transform3D} translate(${heroX}px, ${heroY}px) scale(${scale})`,
            transformOrigin: origin,
          }}
        >
          {midgroundLayer}

          <svg
            width={1080}
            height={1920}
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0, overflow: "visible" }}
          >
            <defs>
              {/* Authentic 12fps hand-drawn ink boil + scene-tinted grounding shadow */}
              <filter id="inkBoil" x="-15%" y="-15%" width="130%" height="130%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.014"
                  numOctaves="2"
                  seed={boilSeed}
                  result="noise"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale="2.1"
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result="boiled"
                />
                <feDropShadow
                  in="boiled"
                  dx="0"
                  dy="5"
                  stdDeviation="4.5"
                  floodColor={cfg.shadowFlood}
                  floodOpacity="0.26"
                />
              </filter>

              {/* Alias for backward compatibility */}
              <filter id="charDrop" x="-15%" y="-15%" width="130%" height="130%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.014"
                  numOctaves="2"
                  seed={boilSeed}
                  result="noise"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale="2.1"
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result="boiled"
                />
                <feDropShadow
                  in="boiled"
                  dx="0"
                  dy="5"
                  stdDeviation="4.5"
                  floodColor={cfg.shadowFlood}
                  floodOpacity="0.26"
                />
              </filter>

              {/* Environment Rim / Bounce Glow Filter for close-up character integration */}
              <filter id="rimBounce" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow
                  in="SourceGraphic"
                  dx="-3"
                  dy="-3"
                  stdDeviation="4"
                  floodColor={cfg.rimColor}
                  floodOpacity="1"
                />
              </filter>

              {/* Organic billowing dust cloud filter */}
              <filter id="dustCloud" x="-30%" y="-30%" width="160%" height="160%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.032"
                  numOctaves="3"
                  seed={boilSeed}
                  result="dnoise"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="dnoise"
                  scale="14"
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result="distorted"
                />
                <feGaussianBlur in="distorted" stdDeviation="4.5" />
              </filter>
            </defs>
            {children}
          </svg>
        </div>

        {/* PLANE 3: EXTREME FOREGROUND BOKEH LAYER (Faster Parallax + Optical Foreground Blur) */}
        {foregroundLayer && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `${transform3D} translate(${fgX}px, ${fgY}px) scale(${fgScale})`,
              transformOrigin: origin,
              filter: fgBlurPx > 0.2 ? `blur(${fgBlurPx}px)` : "none",
              pointerEvents: "none",
            }}
          >
            {foregroundLayer}
          </div>
        )}

        {/* ATMOSPHERE COLOR BOUNCE OVERLAY */}
        {cfg.bounceOverlay !== "none" && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: cfg.bounceOverlay,
              mixBlendMode: cfg.bounceBlend,
              pointerEvents: "none",
            }}
          />
        )}
      </div>

      {/* SPEED DIVE-IN WHITE BLOOM TRANSITION */}
      {diveBloom > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.98) 0%, rgba(232,246,255,0.92) 55%, rgba(190,218,236,0.88) 100%)",
            opacity: Math.min(1, diveBloom),
            pointerEvents: "none",
          }}
        />
      )}

      {/* CINEMATIC VIGNETTE */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 56%, rgba(16,12,10,${cfg.vignette}) 100%)`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
