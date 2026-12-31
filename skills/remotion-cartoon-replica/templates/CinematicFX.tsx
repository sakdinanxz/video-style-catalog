import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

// ============================================================================
// 1. FOREGROUND OCCLUSION WIPE TRANSITION (20–24 frames @ 60fps)
//    Exact cinema technique: a large, blurred diegetic foreground object
//    (wooden crate stack, sandbag/bullet pillar, tree trunk, wall) sweeps
//    across the lens while a synced CSS clipPath reveals Scene B RIGHT BEHIND
//    the center line of the passing object!
// ============================================================================

export type WipeObjectType = "crateStack" | "sandbagStack" | "treeTrunk" | "darkPillar";

const WipePropArt: React.FC<{ type: WipeObjectType; width: number }> = ({ type, width }) => {
  if (type === "crateStack") {
    const planks = Array.from({ length: 10 }, (_, i) => i);
    return (
      <svg width={width} height={1920} viewBox={`0 0 ${width} 1920`}>
        <defs>
          <linearGradient id="crateWood" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6D441F" />
            <stop offset="22%" stopColor="#B47636" />
            <stop offset="78%" stopColor="#9B6128" />
            <stop offset="100%" stopColor="#4F2E12" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={width} height={1920} fill="url(#crateWood)" />
        {planks.map((i) => (
          <g key={i} transform={`translate(0, ${i * 192})`}>
            <rect x={0} y={0} width={width} height={184} fill="none" stroke="#3F240D" strokeWidth={14} />
            <line x1={18} y1={52} x2={width - 18} y2={52} stroke="#5B3616" strokeWidth={8} opacity={0.6} />
            <line x1={18} y1={132} x2={width - 18} y2={132} stroke="#5B3616" strokeWidth={8} opacity={0.6} />
          </g>
        ))}
      </svg>
    );
  }

  if (type === "sandbagStack") {
    const bags = Array.from({ length: 14 }, (_, i) => i);
    return (
      <svg width={width} height={1920} viewBox={`0 0 ${width} 1920`}>
        <defs>
          <radialGradient id="bagGrad" cx="45%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#DFC69B" />
            <stop offset="65%" stopColor="#B09062" />
            <stop offset="100%" stopColor="#634B2D" />
          </radialGradient>
        </defs>
        {bags.map((i) => {
          const y = i * 140 - 15;
          const jitter = (i % 2 === 0 ? -10 : 12);
          return (
            <g key={i} transform={`translate(${jitter}, ${y})`}>
              <rect
                x={8}
                y={0}
                width={width - 16}
                height={152}
                rx={68}
                fill="url(#bagGrad)"
                stroke="#4A3620"
                strokeWidth={8}
              />
              <path
                d={`M ${width * 0.45} 18 Q ${width * 0.5} 75 ${width * 0.48} 134`}
                stroke="#584024"
                strokeWidth={10}
                fill="none"
                opacity={0.5}
              />
            </g>
          );
        })}
      </svg>
    );
  }

  if (type === "treeTrunk") {
    return (
      <svg width={width} height={1920} viewBox={`0 0 ${width} 1920`}>
        <defs>
          <linearGradient id="barkGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3B2314" />
            <stop offset="28%" stopColor="#7C4E31" />
            <stop offset="66%" stopColor="#623B23" />
            <stop offset="100%" stopColor="#26140A" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={width} height={1920} fill="url(#barkGrad)" />
        <path
          d={`M ${width * 0.25} 0 Q ${width * 0.35} 640 ${width * 0.22} 1280 T ${width * 0.3} 1920`}
          stroke="#2E1A0E"
          strokeWidth={18}
          fill="none"
          opacity={0.45}
        />
        <path
          d={`M ${width * 0.68} 0 Q ${width * 0.60} 580 ${width * 0.72} 1300 T ${width * 0.64} 1920`}
          stroke="#2E1A0E"
          strokeWidth={22}
          fill="none"
          opacity={0.4}
        />
      </svg>
    );
  }

  return (
    <div
      style={{
        width,
        height: 1920,
        background: "linear-gradient(90deg, #0D1018 0%, #242B3D 45%, #0A0D14 100%)",
      }}
    />
  );
};

export const ForegroundWipeTransition: React.FC<{
  /** Outgoing Scene A */
  fromScene: React.ReactNode;
  /** Incoming Scene B */
  toScene: React.ReactNode;
  /** Frame when wipe starts inside this component */
  wipeStartFrame: number;
  /** Total sweep frames (recommended 20–24 frames at 60fps = 0.33–0.40s) */
  wipeDurationFrames?: number;
  /** Sweep direction across the lens */
  direction?: "leftToRight" | "rightToLeft";
  /** Foreground occluder visual style */
  objectType?: WipeObjectType;
  /** Custom foreground occluder React node (overrides objectType) */
  customObject?: React.ReactNode;
  /** Width of the occluding foreground object in px (recommended 380–520) */
  objectWidth?: number;
  /** Optical bokeh + motion blur strength in px (recommended 9–14) */
  blurPx?: number;
}> = ({
  fromScene,
  toScene,
  wipeStartFrame,
  wipeDurationFrames = 22,
  direction = "leftToRight",
  objectType = "crateStack",
  customObject,
  objectWidth = 440,
  blurPx = 11,
}) => {
  const frame = useCurrentFrame();
  const rawP = (frame - wipeStartFrame) / wipeDurationFrames;

  if (rawP <= 0) {
    return <AbsoluteFill>{fromScene}</AbsoluteFill>;
  }
  if (rawP >= 1) {
    return <AbsoluteFill>{toScene}</AbsoluteFill>;
  }

  const p = interpolate(rawP, [0, 1], [0, 1], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Center X of the sweeping object travels fully off-screen to off-screen
  const margin = objectWidth * 0.65;
  const centerX =
    direction === "leftToRight"
      ? interpolate(p, [0, 1], [-margin, 1080 + margin])
      : interpolate(p, [0, 1], [1080 + margin, -margin]);

  // Split percentage stays strictly hidden behind centerX of the sweeping object
  const splitPct = Math.max(0, Math.min(100, (centerX / 1080) * 100));
  const toClip =
    direction === "leftToRight"
      ? `inset(0 ${100 - splitPct}% 0 0)`
      : `inset(0 0 0 ${splitPct}%)`;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Outgoing Scene A */}
      <AbsoluteFill>{fromScene}</AbsoluteFill>

      {/* Incoming Scene B revealed directly behind the passing object */}
      <AbsoluteFill style={{ clipPath: toClip }}>{toScene}</AbsoluteFill>

      {/* Sweeping Blurred Foreground Occluder */}
      <div
        style={{
          position: "absolute",
          top: -20,
          left: centerX - objectWidth / 2,
          width: objectWidth,
          height: 1960,
          filter: `blur(${blurPx}px) drop-shadow(0 0 28px rgba(0,0,0,0.45))`,
          pointerEvents: "none",
        }}
      >
        {customObject ?? <WipePropArt type={objectType} width={objectWidth} />}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. DIRECTIONAL GROUND CAST SHADOW + CONTACT AO
//    Replaces flat oval stickers with sun-angled cast shadow + tight foot AO
// ============================================================================

export const DirectionalCastShadow: React.FC<{
  x: number;
  y: number;
  width?: number;
  length?: number;
  skewDeg?: number;
  color?: string;
  opacity?: number;
}> = ({
  x,
  y,
  width = 110,
  length = 42,
  skewDeg = -34,
  color = "#2C1410",
  opacity = 0.38,
}) => {
  const gradId = `cshad_${Math.round(x)}_${Math.round(y)}_${color.replace("#", "")}`;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <radialGradient id={gradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity={opacity * 0.85} />
          <stop offset="68%" stopColor={color} stopOpacity={opacity * 0.48} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${gradId}_ao`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#140C0A" stopOpacity={Math.min(0.58, opacity + 0.16)} />
          <stop offset="72%" stopColor="#140C0A" stopOpacity={opacity * 0.5} />
          <stop offset="100%" stopColor="#140C0A" stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* Long angled cast shadow matching sun/key-light direction (zero CPU blur filter!) */}
      <ellipse
        cx={skewDeg < 0 ? length * 0.65 : -length * 0.65}
        cy={length * 0.25}
        rx={width * 0.92}
        ry={length * 0.58}
        fill={`url(#${gradId})`}
        transform={`skewX(${skewDeg})`}
      />
      {/* Tight dark Contact Ambient Occlusion directly under feet/wheels */}
      <ellipse
        cx={0}
        cy={0}
        rx={width * 0.54}
        ry={length * 0.26}
        fill={`url(#${gradId}_ao)`}
      />
    </g>
  );
};

// ============================================================================
// 3. VOLUMETRIC LAYERED DUST SYSTEM (Radial Burst & Running Chase Trails)
// ============================================================================

export interface DustBurstConfig {
  id: string;
  originX: number;
  originY: number;
  startFrame: number;
  count?: number;
  radius?: number;
  windX?: number;
  color?: string;
  mode?: "radialBurst" | "trail";
}

function seededRand(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export const VolumetricDustSystem: React.FC<{
  bursts: DustBurstConfig[];
}> = ({ bursts }) => {
  const frame = useCurrentFrame();

  return (
    <g filter="url(#dustCloud)">
      {bursts.map((b, bIdx) => {
        const count = b.count ?? 14;
        const color = b.color ?? "#E5CBA0";
        const mode = b.mode ?? "radialBurst";
        const windX = b.windX ?? -35;
        const maxRadius = b.radius ?? 160;

        return Array.from({ length: count }, (_, i) => {
          const seed = bIdx * 100 + i + 1;
          const delay = Math.floor(seededRand(seed) * (mode === "trail" ? 18 : 6));
          const life = 22 + Math.floor(seededRand(seed + 7) * 16);
          const age = frame - (b.startFrame + delay);
          if (age < 0 || age > life) return null;

          const t = age / life;
          const angle =
            mode === "radialBurst"
              ? (i / count) * Math.PI * 2 + (seededRand(seed + 13) - 0.5) * 0.45
              : Math.PI + (seededRand(seed + 19) - 0.5) * 0.9;
          const dist = interpolate(t, [0, 1], [10, maxRadius * (0.55 + seededRand(seed + 23) * 0.6)], {
            easing: Easing.out(Easing.cubic),
          });
          const px = b.originX + Math.cos(angle) * dist + windX * t;
          const py = b.originY + Math.sin(angle) * dist * 0.55 - t * 28;
          const r = (18 + seededRand(seed + 31) * 26) * interpolate(t, [0, 0.35, 1], [0.45, 1.35, 1.95]);
          const alpha = interpolate(t, [0, 0.2, 0.72, 1], [0, 0.68, 0.42, 0]);

          return (
            <circle
              key={`${b.id}-${i}`}
              cx={px}
              cy={py}
              r={r}
              fill={color}
              opacity={alpha}
            />
          );
        });
      })}
    </g>
  );
};

// ============================================================================
// 4. 2-JOINT RUNNING GAIT + Y-DEPTH SORTED HERD SCATTER CONTROLLER
// ============================================================================

export interface RunningGaitPose {
  frontHipDeg: number;
  frontKneeDeg: number;
  rearHipDeg: number;
  rearKneeDeg: number;
  bodyLeanDeg: number;
  bodyBobY: number;
  neckCounterDeg: number;
  footstrikePulse: boolean;
}

export function computeRunningGait(
  frame: number,
  speedHz = 3.2,
  phaseOffset = 0,
  stepped = true
): RunningGaitPose {
  const f = stepped ? Math.floor(frame / 2) * 2 : frame;
  const phase = (f / 60) * speedHz * Math.PI * 2 + phaseOffset;
  const s = Math.sin(phase);
  const c = Math.cos(phase);

  return {
    frontHipDeg: s * 38,
    frontKneeDeg: Math.max(0, -c) * 48,
    rearHipDeg: -s * 38,
    rearKneeDeg: Math.max(0, c) * 48,
    bodyLeanDeg: 11 + Math.abs(c) * 4,
    bodyBobY: -Math.abs(s) * 14,
    neckCounterDeg: -s * 9,
    footstrikePulse: Math.abs(c) > 0.94,
  };
}

export interface HerdEntityState {
  id: number;
  x: number;
  y: number;
  scale: number;
  facingLeft: boolean;
  phaseOffset: number;
  gait: RunningGaitPose;
}

/**
 * Computes Y-depth-sorted radial scatter positions for a herd of 15–30 running animals/characters.
 */
export function computeHerdScatter(params: {
  frame: number;
  scatterStartFrame: number;
  count: number;
  centerX: number;
  centerY: number;
  maxSpreadX?: number;
  maxSpreadY?: number;
  durationFrames?: number;
}): HerdEntityState[] {
  const {
    frame,
    scatterStartFrame,
    count,
    centerX,
    centerY,
    maxSpreadX = 480,
    maxSpreadY = 340,
    durationFrames = 140,
  } = params;

  const t = interpolate(frame - scatterStartFrame, [0, durationFrames], [0, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const entities: HerdEntityState[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + (seededRand(i * 17 + 3) - 0.5) * 0.35;
    const speedFactor = 0.68 + seededRand(i * 29 + 5) * 0.55;
    const startR = 18 + seededRand(i * 41 + 9) * 58;
    const rX = startR + t * maxSpreadX * speedFactor;
    const rY = startR * 0.45 + t * maxSpreadY * speedFactor;

    const x = centerX + Math.cos(angle) * rX;
    const y = centerY + Math.sin(angle) * rY;
    // Perspective foreshortening: closer entities (higher Y) render slightly larger
    const scale = 0.72 + ((y - (centerY - maxSpreadY)) / (maxSpreadY * 2)) * 0.52;
    const phaseOffset = seededRand(i * 53 + 11) * Math.PI * 2;
    const isRunning = frame >= scatterStartFrame;

    entities.push({
      id: i,
      x,
      y,
      scale: Math.max(0.55, Math.min(1.35, scale)),
      facingLeft: Math.cos(angle) < 0,
      phaseOffset,
      gait: isRunning
        ? computeRunningGait(frame, 3.6 + seededRand(i * 7) * 0.8, phaseOffset)
        : {
            frontHipDeg: 0,
            frontKneeDeg: 0,
            rearHipDeg: 0,
            rearKneeDeg: 0,
            bodyLeanDeg: 0,
            bodyBobY: 0,
            neckCounterDeg: 0,
            footstrikePulse: false,
          },
    });
  }

  // Painter's Algorithm: sort ascending by Y so foreground overlaps background naturally
  return entities.sort((a, b) => a.y - b.y);
}

// ============================================================================
// 5. EXPRESSIVE PUPIL-TRACKING EYES & MICRO-ACTING OVERLAY
// ============================================================================

export type EyeMood = "neutral" | "annoyed" | "shocked" | "smug" | "focused";

export const ExpressiveEyes: React.FC<{
  cx: number;
  cy: number;
  spacing?: number;
  lookX?: number;
  lookY?: number;
  mood?: EyeMood;
  showVein?: boolean;
  showSweat?: boolean;
  blinkFrame?: number;
}> = ({
  cx,
  cy,
  spacing = 34,
  lookX = 0,
  lookY = 0,
  mood = "neutral",
  showVein = false,
  showSweat = false,
  blinkFrame,
}) => {
  const frame = useCurrentFrame();
  const f = blinkFrame ?? frame;
  // Natural 3-frame blink every ~185 frames
  const isBlinking = f % 185 >= 182;

  const r = mood === "shocked" ? 13 : 9;
  const eyelidCut =
    mood === "annoyed" ? 0.52 : mood === "smug" ? 0.42 : mood === "focused" ? 0.25 : 0;

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {[-spacing / 2, spacing / 2].map((ex, idx) => (
        <g key={idx} transform={`translate(${ex}, 0)`}>
          {isBlinking ? (
            <line x1={-10} y1={0} x2={10} y2={0} stroke="#1A1817" strokeWidth={5} strokeLinecap="round" />
          ) : (
            <>
              {mood === "shocked" && (
                <circle cx={0} cy={0} r={r + 4} fill="#FFFFFF" stroke="#1A1817" strokeWidth={4.5} />
              )}
              <circle cx={lookX * 4} cy={lookY * 3} r={mood === "shocked" ? 5 : r * 0.62} fill="#1A1817" />
              {eyelidCut > 0 && (
                <g>
                  <rect
                    x={-14}
                    y={-16}
                    width={28}
                    height={16 * eyelidCut + 8}
                    fill="#FBFBF2"
                  />
                  <line
                    x1={-13}
                    y1={-8 + 16 * eyelidCut}
                    x2={13}
                    y2={-8 + 16 * eyelidCut + (mood === "annoyed" ? (idx === 0 ? 3 : -3) : 0)}
                    stroke="#1A1817"
                    strokeWidth={4.5}
                    strokeLinecap="round"
                  />
                </g>
              )}
            </>
          )}
        </g>
      ))}

      {/* Expressive Eyebrows */}
      {mood === "annoyed" && (
        <>
          <line x1={-spacing / 2 - 14} y1={-18} x2={-spacing / 2 + 10} y2={-11} stroke="#1A1817" strokeWidth={5} strokeLinecap="round" />
          <line x1={spacing / 2 + 14} y1={-18} x2={spacing / 2 - 10} y2={-11} stroke="#1A1817" strokeWidth={5} strokeLinecap="round" />
        </>
      )}
      {mood === "smug" && (
        <>
          <path d={`M ${-spacing / 2 - 13} -15 Q ${-spacing / 2} -21 ${-spacing / 2 + 11} -13`} stroke="#1A1817" strokeWidth={4.5} fill="none" strokeLinecap="round" />
          <path d={`M ${spacing / 2 - 11} -13 Q ${spacing / 2} -21 ${spacing / 2 + 13} -15`} stroke="#1A1817" strokeWidth={4.5} fill="none" strokeLinecap="round" />
        </>
      )}

      {/* Anime/Cartoon Forehead Anger Vein */}
      {showVein && (
        <g transform={`translate(${-spacing * 0.95}, -32) scale(0.85)`} stroke="#D83B32" strokeWidth={3.5} fill="none" strokeLinecap="round">
          <path d="M -8 -8 Q -2 -2 -8 4" />
          <path d="M 8 -8 Q 2 -2 8 4" />
          <path d="M -4 -10 Q 0 -4 4 -10" />
          <path d="M -4 6 Q 0 0 4 6" />
        </g>
      )}

      {/* Nervous / Annoyed Sweat Drop */}
      {showSweat && (
        <path
          d={`M ${spacing * 0.98} -30 Q ${spacing * 0.98 + 9} -14 ${spacing * 0.98} -8 Q ${spacing * 0.98 - 9} -14 ${spacing * 0.98} -30 Z`}
          fill="#8CD8FF"
          stroke="#1A1817"
          strokeWidth={2.8}
        />
      )}
    </g>
  );
};
