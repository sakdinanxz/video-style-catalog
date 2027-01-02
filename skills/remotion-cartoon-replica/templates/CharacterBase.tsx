import React from "react";
import { interpolate } from "remotion";

// ============================================================================
// remotion-cartoon-replica v2.5 — ARTICULATED BASE RIG (CharacterBase.tsx)
// Locks the exact Visual Style DNA shown in the Video Style Catalog:
// - Cream-white round/oval head (#FBFBF2) — NEVER peach/human skin tone
// - 2-Segment Articulated stickman arms & legs (Elbow + Knee bends, #1A1817 7.5px)
// - Dynamic wrist anchors so handProp & leftHandProp stay glued to hands in EVERY pose
// - 14 expressive poses (including crossArms, pointAccuse, begHands, shrug, shockedJump)
// - Bold geometric flat-color torso/outfit with clean ink outline (#1A1817)
// - Strictly localFrame-driven (NEVER uses global useCurrentFrame)
// - Pose Hold + 3-frame Snap Pop (zero continuous bobblehead sine-wave rocking)
// - 12fps character timing (step12 = Math.floor(localFrame / 5))
// ============================================================================

export const INK = "#1A1817";

export type RigMood =
  | "neutral"
  | "happy"
  | "smugSmile"
  | "cheekyGrin"
  | "bigSmile"
  | "sad"
  | "hopeful"
  | "surprised"
  | "shocked"
  | "halfLid"
  | "angry";

export type RigPose =
  | "idle"
  | "handsOnHips"
  | "pointUp"
  | "pointAccuse"
  | "reachLeft"
  | "reachRight"
  | "holdPropRight"
  | "holdPropLeft"
  | "bothHandsUp"
  | "crossArms"
  | "begHands"
  | "shrug"
  | "shockedJump"
  | "bow";

export type RigHairStyle =
  | "bun"
  | "shortMessy"
  | "cap"
  | "bob"
  | "spiky"
  | "bald";

export interface CartoonRigProps {
  /** Strictly scene-local frame starting from 0 */
  localFrame: number;
  /** Ground-plane anchor X (center of feet) */
  x: number;
  /** Ground-plane anchor Y (feet touch floor; Medium Shot Y ≈ 1600–1690) */
  y: number;
  /** Recommended scale: Wide 1.45–1.75, Medium 1.95–2.45, Close-Up 2.65–3.25 */
  scale?: number;
  flipX?: boolean;
  mood?: RigMood;
  pose?: RigPose;
  /** Subtle deliberate head tilt in degrees (e.g. -8..+8 for cheeky/confused poses) */
  headTilt?: number;
  /** Primary flat garment color (vibrant catalog palette) */
  outfitColor?: string;
  /** Secondary accent (collar, pocket, vest trim, badge) */
  accentColor?: string;
  /** Optional apron / vest overlay color */
  vestColor?: string;
  hairStyle?: RigHairStyle;
  hairColor?: string;
  glasses?: boolean;
  wearingMask?: boolean;
  /** 12fps talking mouth toggle */
  talking?: boolean;
  /** 12fps articulated walking stride toggle */
  walking?: boolean;
  /** Pupil tracking offset (-6..+6) */
  eyeX?: number;
  eyeY?: number;
  /** Scene-local frames where character pops cleanly for 3 frames */
  beatFrames?: number[];
  /** Environment bounce tint on shadow side (10%–15% opacity) */
  bounceColor?: string;
  bounceOpacity?: number;
  /** Scene lighting tint on cream-white head */
  tint?: "normal" | "sunset" | "night" | "smog";
  /** Optional crisp hero prop rendered in the character's right (or active) hand */
  handProp?: React.ReactNode;
  /** Optional second hero prop rendered in the character's left hand */
  leftHandProp?: React.ReactNode;
  /** SVG filter ID for 12fps Ink Boil (e.g. "inkBoil") */
  filterId?: string;
}

/** 3-frame cartoon snap pop on deliberate expression/pose beats (Pose Hold otherwise) */
function computeSnapPop(localFrame: number, beatFrames: number[]): { sx: number; sy: number } {
  let sx = 1;
  let sy = 1;
  for (const bf of beatFrames) {
    if (localFrame >= bf && localFrame < bf + 10) {
      const t = localFrame - bf;
      const p = interpolate(t, [0, 3, 6, 10], [0, 1, -0.35, 0], { extrapolateRight: "clamp" });
      sy += p * 0.065;
      sx -= p * 0.04;
    }
  }
  return { sx, sy };
}

interface ArmPoints {
  lElbow: [number, number];
  lWrist: [number, number];
  rElbow: [number, number];
  rWrist: [number, number];
}

function getArticulatedArms(pose: RigPose, walkSwing: number): ArmPoints {
  switch (pose) {
    case "pointUp":
      return { lElbow: [-54, -152], lWrist: [-40, -122], rElbow: [62, -200], rWrist: [74, -244] };
    case "pointAccuse":
      return { lElbow: [-56, -152], lWrist: [-42, -124], rElbow: [64, -172], rWrist: [96, -170] };
    case "reachRight":
    case "holdPropRight":
      return { lElbow: [-52, -150], lWrist: [-42, -118], rElbow: [60, -162], rWrist: [86, -160] };
    case "reachLeft":
    case "holdPropLeft":
      return { lElbow: [-60, -162], lWrist: [-86, -160], rElbow: [52, -150], rWrist: [42, -118] };
    case "bothHandsUp":
      return { lElbow: [-66, -202], lWrist: [-74, -244], rElbow: [66, -202], rWrist: [74, -244] };
    case "shockedJump":
      return { lElbow: [-72, -196], lWrist: [-82, -236], rElbow: [72, -196], rWrist: [82, -236] };
    case "handsOnHips":
      return { lElbow: [-62, -154], lWrist: [-40, -126], rElbow: [62, -154], rWrist: [40, -126] };
    case "crossArms":
      return { lElbow: [-54, -148], lWrist: [18, -146], rElbow: [54, -148], rWrist: [-18, -140] };
    case "begHands":
      return { lElbow: [-46, -146], lWrist: [-6, -162], rElbow: [46, -146], rWrist: [6, -162] };
    case "shrug":
      return { lElbow: [-62, -156], lWrist: [-76, -182], rElbow: [62, -156], rWrist: [76, -182] };
    default:
      return {
        lElbow: [-50 - walkSwing * 6, -150],
        lWrist: [-44 - walkSwing * 14, -116],
        rElbow: [50 + walkSwing * 6, -150],
        rWrist: [44 + walkSwing * 14, -116],
      };
  }
}

/**
 * Canonical 2.5D Hybrid Stickman-Cartoon Rig v2.5 (2-segment articulated limbs + dynamic hand props).
 */
export const CartoonRig: React.FC<CartoonRigProps> = ({
  localFrame,
  x,
  y,
  scale = 2.15,
  flipX = false,
  mood = "neutral",
  pose = "idle",
  headTilt = 0,
  outfitColor = "#654B9E",
  accentColor = "#FFD426",
  vestColor,
  hairStyle = "shortMessy",
  hairColor = "#2B2A29",
  glasses = false,
  wearingMask = false,
  talking = false,
  walking = false,
  eyeX = 0,
  eyeY = 0,
  beatFrames = [],
  bounceColor = "#E8A25C",
  bounceOpacity = 0.13,
  tint = "normal",
  handProp,
  leftHandProp,
  filterId = "inkBoil",
}) => {
  // STRICT 12 FPS CHARACTER CADENCE (60 / 5 = 12 fps)
  const step12 = Math.floor(Math.max(0, localFrame) / 5);
  const blinking = step12 % 36 === 34;
  const talkOpen = talking && step12 % 3 === 1;
  const stride = walking ? Math.sin(step12 * 1.2) : 0;
  const walkBob = walking ? -Math.abs(Math.cos(step12 * 1.2)) * 8 : 0;
  const jumpOffsetY = pose === "shockedJump" ? -26 : 0;
  const { sx, sy } = computeSnapPop(localFrame, beatFrames);

  const headFill =
    tint === "night"
      ? "#D4DAEB"
      : tint === "sunset"
      ? "#FFF4E0"
      : tint === "smog"
      ? "#F6F2E4"
      : "#FBFBF2";

  const clampedBounce = Math.max(0.1, Math.min(0.15, bounceOpacity));
  const bowDeg = pose === "bow" ? 18 : pose === "begHands" ? 7 : 0;
  const autoHeadTilt =
    headTilt !== 0
      ? headTilt
      : pose === "shrug"
      ? 7
      : pose === "begHands"
      ? -6
      : mood === "cheekyGrin"
      ? 4
      : 0;

  // 2-Segment Articulated Legs (Hip -> Knee -> Ankle)
  const lFootX = pose === "shockedJump" ? -26 : -16 - stride * 20;
  const lFootY = pose === "shockedJump" ? -14 : -4 - Math.max(0, -stride) * 10;
  const lKneeX = (-16 + lFootX) * 0.5 + (walking ? Math.max(0, -stride) * 10 : pose === "shockedJump" ? -12 : 0);
  const lKneeY = (-92 + lFootY) * 0.5;

  const rFootX = pose === "shockedJump" ? 26 : 16 + stride * 20;
  const rFootY = pose === "shockedJump" ? -14 : -4 - Math.max(0, stride) * 10;
  const rKneeX = (16 + rFootX) * 0.5 + (walking ? Math.max(0, stride) * 10 : pose === "shockedJump" ? 12 : 0);
  const rKneeY = (-92 + rFootY) * 0.5;

  const arms = getArticulatedArms(pose, stride);
  const rightPropAnchor =
    pose === "reachLeft" || pose === "holdPropLeft"
      ? { px: arms.lWrist[0], py: arms.lWrist[1] }
      : { px: arms.rWrist[0], py: arms.rWrist[1] };

  return (
    <g
      transform={`translate(${x}, ${y + walkBob + jumpOffsetY}) scale(${(flipX ? -scale : scale) * sx}, ${scale * sy})`}
      filter={filterId ? `url(#${filterId})` : undefined}
    >
      {/* 2-SEGMENT ARTICULATED STICKMAN LEGS (Hip -> Knee -> Ankle -> Foot) */}
      <g stroke={INK} strokeWidth={7.5} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={`M -16 -92 L ${lKneeX.toFixed(1)} ${lKneeY.toFixed(1)} L ${lFootX.toFixed(1)} ${lFootY.toFixed(1)}`} />
        <path d={`M 16 -92 L ${rKneeX.toFixed(1)} ${rKneeY.toFixed(1)} L ${rFootX.toFixed(1)} ${rFootY.toFixed(1)}`} />
        {/* Crisp flat cartoon feet */}
        <line x1={lFootX - 9} y1={lFootY + 1} x2={lFootX + 9} y2={lFootY + 1} strokeWidth={8.5} />
        <line x1={rFootX - 9} y1={rFootY + 1} x2={rFootX + 9} y2={rFootY + 1} strokeWidth={8.5} />
      </g>

      {/* UPPER BODY (Pose Hold — pivots cleanly on bow/beg pose) */}
      <g transform={`rotate(${bowDeg}, 0, -92)`}>
        {/* GEOMETRIC FLAT-COLOR TORSO / OUTFIT */}
        <g>
          <path
            d="M -36 -196 Q 0 -204 36 -196 L 44 -90 L -44 -90 Z"
            fill={outfitColor}
            stroke={INK}
            strokeWidth={6.5}
            strokeLinejoin="round"
          />
          {vestColor && (
            <path
              d="M -26 -194 L -32 -90 L 32 -90 L 26 -194 Q 0 -184 -26 -194 Z"
              fill={vestColor}
              stroke={INK}
              strokeWidth={5.2}
              strokeLinejoin="round"
            />
          )}
          {/* Environment color-bounce shadow strip on dark right edge (10–15%) */}
          <path
            d="M 12 -196 L 36 -196 L 42 -92 L 12 -92 Z"
            fill={bounceColor}
            opacity={clampedBounce}
          />
          {/* Clean collar & button accents */}
          <path d="M -16 -198 L 0 -180 L 16 -198" fill="none" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          <circle cx={0} cy={-162} r={3.8} fill={accentColor} stroke={INK} strokeWidth={2.4} />
          <circle cx={0} cy={-136} r={3.8} fill={accentColor} stroke={INK} strokeWidth={2.4} />
          <rect x={-30} y={-124} width={18} height={16} rx={3} fill={accentColor} opacity={0.9} stroke={INK} strokeWidth={3.2} />
        </g>

        {/* 2-SEGMENT ARTICULATED STICKMAN ARMS (Shoulder -> Elbow -> Wrist) */}
        <g stroke={INK} strokeWidth={7.5} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d={`M -38 -182 L ${arms.lElbow[0]} ${arms.lElbow[1]} L ${arms.lWrist[0]} ${arms.lWrist[1]}`} />
          <path d={`M 38 -182 L ${arms.rElbow[0]} ${arms.rElbow[1]} L ${arms.rWrist[0]} ${arms.rWrist[1]}`} />
          {/* Subtle pointing finger / open palm cue on expressive poses */}
          {pose === "shrug" && (
            <>
              <line x1={arms.lWrist[0] - 8} y1={arms.lWrist[1]} x2={arms.lWrist[0] + 6} y2={arms.lWrist[1] - 4} strokeWidth={6} />
              <line x1={arms.rWrist[0] - 6} y1={arms.rWrist[1] - 4} x2={arms.rWrist[0] + 8} y2={arms.rWrist[1]} strokeWidth={6} />
            </>
          )}
        </g>

        {/* OPTIONAL CRISP HERO PROPS GLUED DIRECTLY TO WRIST ANCHORS */}
        {handProp && (
          <g transform={`translate(${rightPropAnchor.px}, ${rightPropAnchor.py})`}>{handProp}</g>
        )}
        {leftHandProp && (
          <g transform={`translate(${arms.lWrist[0]}, ${arms.lWrist[1]})`}>{leftHandProp}</g>
        )}

        {/* HEAD GROUP: SIGNATURE CREAM-WHITE OVAL (#FBFBF2) */}
        <g transform={`translate(0, -252) rotate(${autoHeadTilt})`}>
          {hairStyle === "bun" && (
            <circle cx={0} cy={-66} r={22} fill={hairColor} stroke={INK} strokeWidth={6} />
          )}

          {/* Cream-White Head Base */}
          <ellipse cx={0} cy={0} rx={57} ry={55} fill={headFill} stroke={INK} strokeWidth={6.8} />

          {/* Environment Bounce Tint on Shadow Side (10–15%) */}
          <path
            d="M 12 -52 A 57 55 0 0 1 12 52 Q 32 24 28 0 Q 32 -24 12 -52 Z"
            fill={bounceColor}
            opacity={clampedBounce}
          />

          {/* Subtle Warm Cheek Blush on Happy / Hopeful / Cheeky Moods */}
          {(mood === "happy" || mood === "bigSmile" || mood === "hopeful" || mood === "cheekyGrin") && !wearingMask && (
            <g opacity={0.28}>
              <ellipse cx={-32} cy={12} rx={9} ry={5} fill="#FF7A8A" />
              <ellipse cx={32} cy={12} rx={9} ry={5} fill="#FF7A8A" />
            </g>
          )}

          {/* Hair / Hat Top Layer */}
          {hairStyle === "shortMessy" && (
            <path
              d="M -56 -12 Q -54 -56 0 -58 Q 54 -56 56 -12 Q 34 -34 10 -28 L 0 -42 L -14 -28 Q -38 -34 -56 -12 Z"
              fill={hairColor}
              stroke={INK}
              strokeWidth={5.5}
              strokeLinejoin="round"
            />
          )}
          {hairStyle === "bun" && (
            <path
              d="M -54 -14 Q -48 -55 0 -56 Q 48 -55 54 -14 Q 28 -36 0 -36 Q -28 -36 -54 -14 Z"
              fill={hairColor}
              stroke={INK}
              strokeWidth={5.5}
              strokeLinejoin="round"
            />
          )}
          {hairStyle === "bob" && (
            <path
              d="M -58 8 Q -62 -56 0 -58 Q 62 -56 58 8 Q 46 -26 0 -30 Q -46 -26 -58 8 Z"
              fill={hairColor}
              stroke={INK}
              strokeWidth={5.5}
              strokeLinejoin="round"
            />
          )}
          {hairStyle === "spiky" && (
            <path
              d="M -54 -14 L -46 -50 L -22 -42 L -6 -68 L 14 -44 L 38 -56 L 54 -14 Q 26 -34 0 -34 Q -26 -34 -54 -14 Z"
              fill={hairColor}
              stroke={INK}
              strokeWidth={5.5}
              strokeLinejoin="round"
            />
          )}
          {hairStyle === "cap" && (
            <g>
              <path
                d="M -56 -18 Q -52 -66 0 -66 Q 52 -66 56 -18 Z"
                fill={outfitColor}
                stroke={INK}
                strokeWidth={5.8}
              />
              <ellipse cx={0} cy={-18} rx={64} ry={10} fill={outfitColor} stroke={INK} strokeWidth={5.5} />
              <circle cx={0} cy={-42} r={8} fill={accentColor} stroke={INK} strokeWidth={3} />
            </g>
          )}

          {/* EXPRESSIVE MINIMALIST FACE (Catalog Signature) */}
          <g>
            {/* Eyebrows */}
            {mood === "sad" ? (
              <>
                <path d="M -32 -22 Q -18 -29 -8 -18" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
                <path d="M 32 -22 Q 18 -29 8 -18" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
              </>
            ) : mood === "angry" ? (
              <>
                <line x1={-34} y1={-24} x2={-8} y2={-15} stroke={INK} strokeWidth={5.2} strokeLinecap="round" />
                <line x1={34} y1={-24} x2={8} y2={-15} stroke={INK} strokeWidth={5.2} strokeLinecap="round" />
              </>
            ) : mood === "surprised" || mood === "shocked" ? (
              <>
                <path d="M -30 -30 Q -18 -39 -6 -30" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
                <path d="M 6 -30 Q 18 -39 30 -30" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
              </>
            ) : (
              <>
                <path d="M -29 -24 Q -18 -29 -8 -24" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
                <path d="M 8 -24 Q 18 -29 29 -24" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
              </>
            )}

            {/* Eyes */}
            {blinking ? (
              <>
                <line x1={-27} y1={-6} x2={-9} y2={-6} stroke={INK} strokeWidth={5} strokeLinecap="round" />
                <line x1={9} y1={-6} x2={27} y2={-6} stroke={INK} strokeWidth={5} strokeLinecap="round" />
              </>
            ) : mood === "halfLid" || mood === "smugSmile" ? (
              <>
                <line x1={-29} y1={-10} x2={-7} y2={-10} stroke={INK} strokeWidth={5} strokeLinecap="round" />
                <circle cx={-18 + eyeX} cy={-4 + eyeY} r={4.6} fill={INK} />
                <line x1={7} y1={-10} x2={29} y2={-10} stroke={INK} strokeWidth={5} strokeLinecap="round" />
                <circle cx={18 + eyeX} cy={-4 + eyeY} r={4.6} fill={INK} />
              </>
            ) : mood === "happy" || mood === "bigSmile" ? (
              <>
                <path d="M -27 -4 Q -18 -16 -9 -4" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
                <path d="M 9 -4 Q 18 -16 27 -4" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
              </>
            ) : mood === "shocked" ? (
              <>
                <circle cx={-18} cy={-6} r={13} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
                <circle cx={-18 + eyeX * 0.5} cy={-6 + eyeY * 0.5} r={4.4} fill={INK} />
                <circle cx={18} cy={-6} r={13} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
                <circle cx={18 + eyeX * 0.5} cy={-6 + eyeY * 0.5} r={4.4} fill={INK} />
              </>
            ) : mood === "hopeful" ? (
              <>
                <circle cx={-18 + eyeX} cy={-6 + eyeY} r={10} fill={INK} />
                <circle cx={-14 + eyeX} cy={-10 + eyeY} r={3.8} fill="#FFFFFF" />
                <circle cx={18 + eyeX} cy={-6 + eyeY} r={10} fill={INK} />
                <circle cx={22 + eyeX} cy={-10 + eyeY} r={3.8} fill="#FFFFFF" />
              </>
            ) : (
              <>
                <circle cx={-18 + eyeX} cy={-6 + eyeY} r={5.6} fill={INK} />
                <circle cx={18 + eyeX} cy={-6 + eyeY} r={5.6} fill={INK} />
              </>
            )}

            {/* Optional Round Glasses */}
            {glasses && (
              <g fill="none" stroke={INK} strokeWidth={4.4}>
                <circle cx={-18} cy={-6} r={16.5} fill="rgba(255,255,255,0.22)" />
                <circle cx={18} cy={-6} r={16.5} fill="rgba(255,255,255,0.22)" />
                <line x1={-1.5} y1={-6} x2={1.5} y2={-6} />
                <line x1={-55} y1={-9} x2={-34.5} y2={-6} />
                <line x1={34.5} y1={-6} x2={55} y2={-9} />
              </g>
            )}

            {/* Mouth or N95 Mask */}
            {wearingMask ? (
              <g>
                <path d="M -52 2 L -28 14 M 52 2 L 28 14" stroke="#CFD6DF" strokeWidth={4} />
                <path
                  d="M -30 12 Q 0 0 30 12 Q 32 38 0 46 Q -32 38 -30 12 Z"
                  fill="#FFFFFF"
                  stroke={INK}
                  strokeWidth={4.5}
                  strokeLinejoin="round"
                />
                <line x1={0} y1={10} x2={0} y2={44} stroke="#D5DCE4" strokeWidth={2.5} />
              </g>
            ) : talkOpen ? (
              <ellipse cx={0} cy={22} rx={11.5} ry={10.5} fill="#5C2828" stroke={INK} strokeWidth={4.5} />
            ) : mood === "cheekyGrin" ? (
              <g>
                <path d="M -26 14 Q 0 42 26 14 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4.8} strokeLinejoin="round" />
                <line x1={-19} y1={23} x2={19} y2={23} stroke={INK} strokeWidth={2.6} />
                <line x1={-8} y1={16} x2={-8} y2={30} stroke={INK} strokeWidth={2.4} />
                <line x1={8} y1={16} x2={8} y2={30} stroke={INK} strokeWidth={2.4} />
              </g>
            ) : mood === "bigSmile" ? (
              <path d="M -22 15 Q 0 39 22 15 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4.8} strokeLinejoin="round" />
            ) : mood === "happy" || mood === "smugSmile" || mood === "hopeful" ? (
              <path d="M -16 17 Q 0 29 16 17" fill="none" stroke={INK} strokeWidth={4.8} strokeLinecap="round" />
            ) : mood === "sad" || mood === "angry" ? (
              <path d="M -16 28 Q 0 14 16 28" fill="none" stroke={INK} strokeWidth={4.8} strokeLinecap="round" />
            ) : mood === "surprised" || mood === "shocked" ? (
              <ellipse cx={0} cy={22} rx={10.5} ry={14} fill="#3A2828" stroke={INK} strokeWidth={4.5} />
            ) : (
              <line x1={-14} y1={20} x2={14} y2={20} stroke={INK} strokeWidth={4.8} strokeLinecap="round" />
            )}
          </g>
        </g>
      </g>
    </g>
  );
};
