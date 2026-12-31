import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { INK, Sandwich } from "./Props";

export type GrandmaMood =
  | "neutral"
  | "happy"
  | "smugSmile"
  | "cheekyGrin"
  | "bigSmile"
  | "sad"
  | "hopeful"
  | "surprised"
  | "halfLid"
  | "eating";

export type GrandmaOutfit = "purpleVest" | "raincoat" | "prison";

export type GrandmaPose =
  | "idle"
  | "behindBack"
  | "reachLeft"
  | "holdHigh"
  | "hold1"
  | "hold2"
  | "hold3"
  | "waveHi"
  | "offer"
  | "wai"
  | "eating";

// Authentic 2D animation timing: characters HOLD cleanly on poses (zero bobblehead rocking!)
// with snappy 3-frame micro-pop ONLY on deliberate expression/pose snaps, plus natural blinks!
const useSnapPop = (beatFrames: number[] = []) => {
  const frame = useCurrentFrame();
  let sy = 1;
  let sx = 1;
  for (const bf of beatFrames) {
    if (frame >= bf && frame < bf + 10) {
      const local = frame - bf;
      // Crisp 3-frame cartoon pop (1.0 -> 1.045 -> 0.985 -> 1.0) then COMPLETELY STILL!
      const p = interpolate(local, [0, 3, 6, 10], [0, 1, -0.35, 0], { extrapolateRight: "clamp" });
      sy += p * 0.045;
      sx -= p * 0.03;
    }
  }
  return { sx, sy };
};

const useBlink = (offset = 0, period = 180) => {
  const frame = useCurrentFrame();
  const phase = (frame + offset) % period;
  return phase >= period - 6 && phase <= period - 1;
};

export const Grandma: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: GrandmaMood;
  outfit?: GrandmaOutfit;
  pose?: GrandmaPose;
  bowDeg?: number;
  headTilt?: number;
  eyeX?: number;
  eyeY?: number;
  armDropPx?: number;
  beatFrames?: number[];
  flipX?: boolean;
  sitting?: boolean;
  walking?: boolean;
  talking?: boolean;
  tint?: "normal" | "night" | "sunset";
}> = ({
  x,
  y,
  scale = 1,
  mood = "neutral",
  outfit = "purpleVest",
  pose = "idle",
  bowDeg = 0,
  headTilt = 0,
  eyeX = 0,
  eyeY = 0,
  armDropPx = 0,
  beatFrames = [],
  flipX = false,
  sitting = false,
  walking = false,
  talking = false,
  tint = "normal",
}) => {
  const frame = useCurrentFrame();
  const stepF = Math.floor(frame / 3) * 3; // 20fps cartoon step for walks/talking
  const blinking = useBlink(22, 180);
  const { sx, sy } = useSnapPop(beatFrames);

  const stride = walking ? Math.sin(stepF * 0.36) : 0;
  const walkBounce = walking ? Math.abs(Math.cos(stepF * 0.36)) * -7 : 0;
  const talkOpen = talking ? (Math.floor(frame / 5) % 2 === 0 ? 1 : 0.25) : 0;

  const headFill = tint === "night" ? "#D6DAE8" : tint === "sunset" ? "#FFF7E6" : "#FBFBF2";
  const headShade = tint === "night" ? "#B0B6CC" : tint === "sunset" ? "#EED7B4" : "#E7E2CE";

  const renderFace = () => {
    const eyes = blinking ? (
      <>
        <line x1={-26} y1={-9} x2={-10} y2={-9} stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
        <line x1={10} y1={-9} x2={26} y2={-9} stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      </>
    ) : mood === "halfLid" || mood === "smugSmile" ? (
      // Exact original 2.50s–3.15s smug half-lidded eyes from closeup_20f_chiller.jpg!
      <>
        <line x1={-28} y1={-12} x2={-8} y2={-12} stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
        <circle cx={-18 + eyeX} cy={-7 + eyeY} r={4.2} fill={INK} />
        <line x1={8} y1={-12} x2={28} y2={-12} stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
        <circle cx={18 + eyeX} cy={-7 + eyeY} r={4.2} fill={INK} />
      </>
    ) : mood === "bigSmile" || mood === "happy" ? (
      <>
        <path d="M -26 -8 Q -18 -19 -10 -8" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
        <path d="M 10 -8 Q 18 -19 26 -8" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      </>
    ) : mood === "hopeful" ? (
      <>
        <circle cx={-18 + eyeX} cy={-9 + eyeY} r={10} fill={INK} />
        <circle cx={-14 + eyeX} cy={-13 + eyeY} r={3.8} fill="#FFFFFF" />
        <circle cx={-21 + eyeX} cy={-6 + eyeY} r={2} fill="#FFFFFF" />
        <circle cx={18 + eyeX} cy={-9 + eyeY} r={10} fill={INK} />
        <circle cx={22 + eyeX} cy={-13 + eyeY} r={3.8} fill="#FFFFFF" />
        <circle cx={15 + eyeX} cy={-6 + eyeY} r={2} fill="#FFFFFF" />
      </>
    ) : (
      <>
        <circle cx={-18 + eyeX} cy={-9 + eyeY} r={5.2} fill={INK} />
        <circle cx={18 + eyeX} cy={-9 + eyeY} r={5.2} fill={INK} />
      </>
    );

    const brows =
      mood === "sad" ? (
        <>
          <path d="M -32 -25 Q -18 -31 -8 -20" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <path d="M 32 -25 Q 18 -31 8 -20" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        </>
      ) : mood === "surprised" ? (
        <>
          <path d="M -30 -34 Q -18 -43 -6 -34" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <path d="M 6 -34 Q 18 -43 30 -34" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M -29 -28 Q -18 -33 -8 -28" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
          <path d="M 8 -28 Q 18 -33 29 -28" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
        </>
      );

    const chew = mood === "eating" ? (Math.floor(frame / 8) % 2 === 0 ? 3 : -1) : 0;
    const mouth =
      talking && talkOpen > 0.5 ? (
        <ellipse cx={0} cy={20} rx={11} ry={10} fill="#5C2828" stroke={INK} strokeWidth={4} />
      ) : mood === "cheekyGrin" ? (
        <g>
          <path d="M -26 12 Q 0 40 26 12 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          <line x1={-19} y1={21} x2={19} y2={21} stroke={INK} strokeWidth={2.5} />
          <line x1={-8} y1={14} x2={-8} y2={28} stroke={INK} strokeWidth={2.2} />
          <line x1={8} y1={14} x2={8} y2={28} stroke={INK} strokeWidth={2.2} />
        </g>
      ) : mood === "bigSmile" ? (
        <path d="M -22 14 Q 0 38 22 14 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      ) : mood === "happy" || mood === "smugSmile" || mood === "hopeful" ? (
        <path d="M -16 15 Q 0 28 16 15" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      ) : mood === "sad" ? (
        <path d="M -16 26 Q 0 12 16 26" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      ) : mood === "surprised" ? (
        <ellipse cx={0} cy={20} rx={9} ry={12} fill="#3A2828" stroke={INK} strokeWidth={4} />
      ) : mood === "eating" ? (
        <g>
          <path d={`M -14 ${17 + chew * 0.4} Q 0 ${26 + chew} 14 ${17 + chew * 0.4}`} fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
          <circle cx={-28} cy={12} r={8.5} fill="#F8A0A0" opacity={0.62} />
          <circle cx={28} cy={12} r={8.5} fill="#F8A0A0" opacity={0.62} />
        </g>
      ) : (
        <path d="M -12 18 Q 0 21 12 18" fill="none" stroke={INK} strokeWidth={4.2} strokeLinecap="round" />
      );

    return (
      <g>
        {brows}
        <circle cx={-18} cy={-8} r={16.5} fill="rgba(255,255,255,0.28)" stroke={INK} strokeWidth={4.2} />
        <circle cx={18} cy={-8} r={16.5} fill="rgba(255,255,255,0.28)" stroke={INK} strokeWidth={4.2} />
        <line x1={-1.5} y1={-8} x2={1.5} y2={-8} stroke={INK} strokeWidth={4.2} />
        <line x1={-34.5} y1={-8} x2={-48} y2={-11} stroke={INK} strokeWidth={3.5} />
        <line x1={34.5} y1={-8} x2={48} y2={-11} stroke={INK} strokeWidth={3.5} />
        {eyes}
        {mouth}
      </g>
    );
  };

  const renderTorso = () => {
    if (outfit === "raincoat") {
      return (
        <g>
          <path d="M -38 56 Q -48 110 -52 162 L 52 162 Q 48 110 38 56 Z" fill="#F6C832" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M 18 58 L 36 58 Q 44 110 48 158 L 18 158 Z" fill="#D9A81E" opacity={0.45} />
          <line x1={0} y1={56} x2={0} y2={162} stroke={INK} strokeWidth={4.5} />
          <circle cx={-10} cy={88} r={4} fill={INK} />
          <circle cx={-10} cy={118} r={4} fill={INK} />
          <rect x={-36} y={122} width={22} height={18} rx={4} fill="#E0B020" stroke={INK} strokeWidth={3.5} />
          <rect x={14} y={122} width={22} height={18} rx={4} fill="#E0B020" stroke={INK} strokeWidth={3.5} />
        </g>
      );
    }
    if (outfit === "prison") {
      return (
        <g>
          <path d="M -36 58 Q -42 108 -42 158 L 42 158 Q 42 108 36 58 Z" fill="#A6CEB8" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M 16 60 L 34 60 Q 40 108 38 154 L 16 154 Z" fill="#82AE96" opacity={0.42} />
          <path d="M -16 58 L 0 78 L 16 58" fill="#FFFDF6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <line x1={0} y1={78} x2={0} y2={158} stroke={INK} strokeWidth={4} />
          <circle cx={-9} cy={96} r={3.5} fill={INK} />
          <circle cx={-9} cy={120} r={3.5} fill={INK} />
          <rect x={-30} y={84} width={24} height={22} rx={3} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
          <text x={-18} y={100} textAnchor="middle" fontSize={14} fontWeight={800} fill={INK} fontFamily="sans-serif">
            50
          </text>
        </g>
      );
    }
    const vestMain = tint === "night" ? "#5B4287" : "#7353A4";
    const vestDark = tint === "night" ? "#412D63" : "#583B82";
    return (
      <g>
        <path d="M -36 58 C -42 96, -42 130, -38 158 L 38 158 C 42 130, 42 96, 36 58 Z" fill={vestMain} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M 18 60 L 35 60 C 39 98, 39 130, 35 154 L 18 154 Z" fill={vestDark} opacity={0.48} />
        <polygon points="-18,58 0,92 18,58" fill={headFill} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
        <line x1={0} y1={92} x2={0} y2={158} stroke={INK} strokeWidth={4.5} />
        <circle cx={-9} cy={108} r={3.8} fill="#E7D8FA" stroke={INK} strokeWidth={2} />
        <circle cx={-9} cy={130} r={3.8} fill="#E7D8FA" stroke={INK} strokeWidth={2} />
        <circle cx={-9} cy={149} r={3.8} fill="#E7D8FA" stroke={INK} strokeWidth={2} />
        <rect x={-31} y={120} width={18} height={18} rx={4} fill={vestDark} stroke={INK} strokeWidth={3.5} />
        <rect x={13} y={120} width={18} height={18} rx={4} fill={vestDark} stroke={INK} strokeWidth={3.5} />
      </g>
    );
  };

  const renderArms = () => {
    const swing = walking ? stride * 18 : 0;
    if (pose === "behindBack") {
      return (
        <g>
          <path d="M -34 74 Q -56 114 -30 140" fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
          <path d="M 34 74 Q 56 114 30 140" fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
        </g>
      );
    }
    if (pose === "waveHi") {
      const waveRot = Math.sin(stepF * 0.45) * 18;
      return (
        <g>
          <g transform={`translate(-34, 74) rotate(${waveRot}) translate(34, -74)`}>
            <path d="M -34 74 Q -78 40 -72 -12" fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
          </g>
          <path d="M 34 74 Q 54 114 38 148" fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
        </g>
      );
    }
    if (pose === "reachLeft") {
      return (
        <g>
          <path d="M -34 74 Q -78 58 -106 28" fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
          <path d="M 34 74 Q 56 108 42 146" fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
          <Sandwich x={-106} y={20} scale={0.74} rotation={-18} />
        </g>
      );
    }
    if (pose === "holdHigh" || pose === "hold1") {
      const dy = pose === "holdHigh" ? -28 + armDropPx : armDropPx;
      return (
        <g>
          <path d="M -34 74 Q -52 114 -36 146" fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
          <path d={`M 34 74 Q 68 ${96 + dy * 0.4} 72 ${74 + dy}`} fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
          <Sandwich x={78} y={62 + dy} scale={0.8} rotation={10} />
        </g>
      );
    }
    if (pose === "hold2") {
      return (
        <g>
          <path d="M -34 74 Q -76 84 -86 54" fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
          <path d="M 34 74 Q 76 84 86 54" fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
          <Sandwich x={-92} y={40} scale={0.78} rotation={-16} />
          <Sandwich x={92} y={40} scale={0.78} rotation={16} />
        </g>
      );
    }
    if (pose === "hold3") {
      return (
        <g>
          <path d="M -34 74 Q -78 66 -88 28" fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
          <path d="M 34 74 Q 78 66 88 28" fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
          <Sandwich x={-94} y={14} scale={0.76} rotation={-18} />
          <Sandwich x={94} y={14} scale={0.76} rotation={18} />
          <Sandwich x={0} y={-96} scale={0.82} rotation={4} />
        </g>
      );
    }
    if (pose === "offer") {
      return (
        <g>
          <path d="M -34 74 Q -62 96 -52 124" fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
          <Sandwich x={-58} y={118} scale={0.74} rotation={-14} />
          <path d="M 34 74 Q 82 72 118 56" fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
          <Sandwich x={132} y={42} scale={0.82} rotation={10} />
        </g>
      );
    }
    if (pose === "wai") {
      return (
        <g>
          <path d="M -34 76 Q -32 106 -5 92" fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
          <path d="M 34 76 Q 32 106 5 92" fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
          <path d="M 0 64 L -8 94 L 8 94 Z" fill={headFill} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
        </g>
      );
    }
    if (pose === "eating") {
      const biteY = Math.floor(frame / 14) % 2 === 0 ? -4 : 3;
      return (
        <g>
          <path d={`M -34 76 Q -44 108 -22 ${82 + biteY}`} fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
          <path d={`M 34 76 Q 44 108 22 ${82 + biteY}`} fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
          <Sandwich x={0} y={66 + biteY} scale={0.78} />
        </g>
      );
    }
    return (
      <g>
        <path d={`M -34 74 Q ${-52 - swing * 0.4} 116 ${-40 - swing} 152`} fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
        <path d={`M 34 74 Q ${52 + swing * 0.4} 116 ${40 + swing} 152`} fill="none" stroke={INK} strokeWidth={7.5} strokeLinecap="round" />
      </g>
    );
  };

  // Rock-solid planted character (ZERO artificial bobblehead wobble!) with authentic 12fps inkBoil filter!
  return (
    <g
      filter="url(#inkBoil)"
      transform={`translate(${x}, ${y + walkBounce}) scale(${flipX ? -scale : scale}, ${scale})`}
    >
      <g transform={`translate(0, 248) scale(${sx}, ${sy}) translate(0, -248)`}>
        {!sitting ? (
          <g>
            <path d={`M -16 156 Q ${-20 + stride * 12} 202 ${-18 + stride * 24} 248`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <path d={`M 16 156 Q ${20 - stride * 12} 202 ${18 - stride * 24} 248`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <path d={`M ${-30 + stride * 24} 248 L ${-10 + stride * 24} 248`} stroke={INK} strokeWidth={9.5} strokeLinecap="round" />
            <path d={`M ${10 - stride * 24} 248 L ${30 - stride * 24} 248`} stroke={INK} strokeWidth={9.5} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <path d="M -16 156 Q -22 192 -18 228" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <path d="M 16 156 Q 22 192 18 228" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          </g>
        )}

        <g transform={`translate(0, 156) rotate(${bowDeg}) translate(0, -156)`}>
          {renderTorso()}
          {renderArms()}

          <g transform={`translate(0, 48) rotate(${headTilt}) translate(0, -48)`}>
            {outfit !== "raincoat" && (
              <g>
                <circle cx={0} cy={-68} r={24} fill={tint === "night" ? "#9BA0B5" : "#C7C9D1"} stroke={INK} strokeWidth={6.5} />
                <path d="M -12 -74 Q 0 -84 12 -72" fill="none" stroke="#8C909C" strokeWidth={3.5} strokeLinecap="round" />
                <rect x={-18} y={-52} width={36} height={8} rx={4} fill="#7353A4" stroke={INK} strokeWidth={3} />
              </g>
            )}
            {outfit === "raincoat" && (
              <circle cx={0} cy={-4} r={68} fill="#F6C832" stroke={INK} strokeWidth={7} />
            )}

            <ellipse cx={0} cy={0} rx={56} ry={54} fill={headFill} stroke={INK} strokeWidth={7.5} />
            <path d="M 28 -42 A 54 52 0 0 1 20 48 A 50 48 0 0 0 28 -42 Z" fill={headShade} />
            <path
              d="M -54 -14 C -48 -52, 48 -52, 54 -14 C 34 -34, 10 -30, 0 -42 C -10 -30, -34 -34, -54 -14 Z"
              fill={tint === "night" ? "#9BA0B5" : "#C7C9D1"}
              stroke={INK}
              strokeWidth={5.5}
              strokeLinejoin="round"
            />
            {renderFace()}
          </g>
        </g>
      </g>
    </g>
  );
};

export type GuardMood =
  | "neutral"
  | "shocked"
  | "suspicious"
  | "confused"
  | "worried"
  | "tired"
  | "angry"
  | "wipingEye"
  | "crying"
  | "smiling"
  | "eating";

export type GuardPose =
  | "idle"
  | "startledHands"
  | "handsOnHips"
  | "callPhone"
  | "payCash"
  | "wave"
  | "pointAngry"
  | "tissues"
  | "wipeEye"
  | "holdTissue"
  | "eating";

export const Guard: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: GuardMood;
  pose?: GuardPose;
  headTilt?: number;
  eyeX?: number;
  eyeY?: number;
  wipeProgress?: number;
  beatFrames?: number[];
  mustache?: boolean;
  sweatDrop?: boolean;
  angerVein?: boolean;
  sitting?: boolean;
  walking?: boolean;
  shouting?: boolean;
  flipX?: boolean;
  tint?: "normal" | "sunset";
}> = ({
  x,
  y,
  scale = 1,
  mood = "shocked",
  pose = "idle",
  headTilt = 0,
  eyeX = 0,
  eyeY = 0,
  wipeProgress = 1,
  beatFrames = [],
  mustache = false,
  sweatDrop = false,
  angerVein = false,
  sitting = false,
  walking = false,
  shouting = false,
  flipX = false,
  tint = "normal",
}) => {
  const frame = useCurrentFrame();
  const stepF = Math.floor(frame / 3) * 3;
  const blinking = useBlink(85, 200);
  const { sx, sy } = useSnapPop(beatFrames);

  const stride = walking ? Math.sin(stepF * 0.36) : 0;
  const walkBounce = walking ? Math.abs(Math.cos(stepF * 0.36)) * -7 : 0;
  const waveAngle = pose === "wave" ? Math.sin(stepF * 0.42) * 18 : 0;
  const shoutOpen = shouting ? (Math.floor(frame / 5) % 2 === 0 ? 1 : 0.3) : 0;

  const headFill = tint === "sunset" ? "#FFF7E6" : "#FBFBF2";
  const headShade = tint === "sunset" ? "#EED7B4" : "#E7E2CE";

  const renderFace = () => {
    const eyes =
      blinking && mood !== "shocked" && mood !== "wipingEye" ? (
        <>
          <line x1={-30} y1={-6} x2={-10} y2={-6} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <line x1={10} y1={-6} x2={30} y2={-6} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        </>
      ) : mood === "shocked" ? (
        <>
          <circle cx={-20} cy={-6} r={14.5} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
          <circle cx={-20 + eyeX} cy={-6 + eyeY} r={4.5} fill={INK} />
          <circle cx={20} cy={-6} r={14.5} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
          <circle cx={20 + eyeX} cy={-6 + eyeY} r={4.5} fill={INK} />
        </>
      ) : mood === "wipingEye" ? (
        // Exact original 45.65s–45.75s: dabbing tissue right onto his left eye!
        <>
          <circle cx={-20} cy={-6} r={13} fill="#FFFFFF" stroke={INK} strokeWidth={4.2} />
          <circle cx={-20} cy={-6} r={4} fill={INK} />
          <circle cx={20} cy={-6} r={13.5} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
          <circle cx={20 + eyeX} cy={-6 + eyeY} r={4.5} fill={INK} />
        </>
      ) : mood === "suspicious" ? (
        <>
          <line x1={-34} y1={-12} x2={-8} y2={-12} stroke={INK} strokeWidth={5.5} strokeLinecap="round" />
          <circle cx={-20 + eyeX} cy={-6} r={5} fill={INK} />
          <line x1={8} y1={-12} x2={34} y2={-12} stroke={INK} strokeWidth={5.5} strokeLinecap="round" />
          <circle cx={20 + eyeX} cy={-6} r={5} fill={INK} />
        </>
      ) : mood === "tired" ? (
        <>
          <line x1={-30} y1={-8} x2={-10} y2={-8} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <circle cx={-20 + eyeX} cy={-2} r={4} fill={INK} />
          <line x1={10} y1={-8} x2={30} y2={-8} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <circle cx={20 + eyeX} cy={-2} r={4} fill={INK} />
        </>
      ) : mood === "crying" ? (
        <>
          <path d="M -30 -8 Q -20 -16 -10 -8" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <path d="M 10 -8 Q 20 -16 30 -8" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={-20 + eyeX} cy={-6 + eyeY} r={6.2} fill={INK} />
          <circle cx={20 + eyeX} cy={-6 + eyeY} r={6.2} fill={INK} />
        </>
      );

    const brows =
      mood === "angry" ? (
        <>
          <line x1={-34} y1={-28} x2={-6} y2={-14} stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <line x1={34} y1={-28} x2={6} y2={-14} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        </>
      ) : mood === "suspicious" ? (
        <>
          <line x1={-34} y1={-24} x2={-8} y2={-18} stroke={INK} strokeWidth={5.5} strokeLinecap="round" />
          <line x1={34} y1={-24} x2={8} y2={-18} stroke={INK} strokeWidth={5.5} strokeLinecap="round" />
        </>
      ) : mood === "confused" ? (
        <>
          <path d="M -34 -22 Q -20 -32 -8 -24" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
          <line x1={8} y1={-18} x2={34} y2={-22} stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
        </>
      ) : mood === "worried" || mood === "crying" || mood === "wipingEye" ? (
        <>
          <path d="M -34 -18 Q -20 -28 -8 -22" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
          <path d="M 34 -18 Q 20 -28 8 -22" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
        </>
      ) : null;

    const mouth =
      mood === "shocked" ? (
        <ellipse cx={0} cy={22} rx={11} ry={14} fill="#362424" stroke={INK} strokeWidth={4.5} />
      ) : mood === "angry" ? (
        <path
          d={`M -24 ${26 + shoutOpen * 4} Q 0 ${6 - shoutOpen * 6} 24 ${26 + shoutOpen * 4} Z`}
          fill="#6E2020"
          stroke={INK}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
      ) : mood === "confused" || mood === "wipingEye" ? (
        <path d="M -16 22 Q -8 15 0 22 Q 8 29 16 22" fill="none" stroke={INK} strokeWidth={4.2} strokeLinecap="round" />
      ) : mood === "suspicious" || mood === "worried" || mood === "crying" ? (
        <path d="M -18 28 Q 0 12 18 28" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      ) : mood === "tired" || mood === "neutral" ? (
        <line x1={-16} y1={22} x2={16} y2={22} stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      ) : (
        <path d="M -18 18 Q 0 32 18 18" fill="none" stroke={INK} strokeWidth={4.8} strokeLinecap="round" />
      );

    return (
      <g>
        {brows}
        {eyes}
        {mustache && (
          <path
            d="M -28 16 C -24 2, -6 4, 0 12 C 6 4, 24 2, 28 16 C 18 20, 6 18, 0 14 C -6 18, -18 20, -28 16 Z"
            fill="#2B2421"
            stroke={INK}
            strokeWidth={3}
          />
        )}
        {mouth}
        {sweatDrop && (
          <path d="M 46 -22 Q 56 -2 46 6 Q 36 -2 46 -22 Z" fill="#66CCFF" stroke={INK} strokeWidth={3.5} />
        )}
        {angerVein && (
          <g transform="translate(-44, -28) scale(0.85)">
            <path d="M -12 -6 L -4 -4 L -6 -14" fill="none" stroke="#E6392E" strokeWidth={5} strokeLinecap="round" />
            <path d="M 12 -6 L 4 -4 L 6 -14" fill="none" stroke="#E6392E" strokeWidth={5} strokeLinecap="round" />
            <path d="M -12 8 L -4 4 L -6 14" fill="none" stroke="#E6392E" strokeWidth={5} strokeLinecap="round" />
            <path d="M 12 8 L 4 4 L 6 14" fill="none" stroke="#E6392E" strokeWidth={5} strokeLinecap="round" />
          </g>
        )}
      </g>
    );
  };

  // Exact tissue-to-eye gesture interpolation matching tiles_1s_court_2.jpg (45.55s -> 45.75s)!
  const wipeHandX = interpolate(wipeProgress, [0, 0.45, 1], [-28, -56, -26], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });
  const wipeHandY = interpolate(wipeProgress, [0, 0.45, 1], [116, 46, 2], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  return (
    <g
      filter="url(#inkBoil)"
      transform={`translate(${x}, ${y + walkBounce}) scale(${flipX ? -scale : scale}, ${scale})`}
    >
      <g transform={`translate(0, 284) scale(${sx}, ${sy}) translate(0, -284)`}>
        {!sitting ? (
          <g>
            <path d={`M -18 174 Q ${-22 + stride * 12} 228 ${-20 + stride * 24} 284`} fill="none" stroke={INK} strokeWidth={8.5} strokeLinecap="round" />
            <path d={`M 18 174 Q ${22 - stride * 12} 228 ${20 - stride * 24} 284`} fill="none" stroke={INK} strokeWidth={8.5} strokeLinecap="round" />
            <path d={`M ${-32 + stride * 24} 284 L ${-12 + stride * 24} 284`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
            <path d={`M ${12 - stride * 24} 284 L ${32 - stride * 24} 284`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <path d="M -18 174 Q -22 212 -20 252" fill="none" stroke={INK} strokeWidth={8.5} strokeLinecap="round" />
            <path d="M 18 174 Q 22 212 20 252" fill="none" stroke={INK} strokeWidth={8.5} strokeLinecap="round" />
          </g>
        )}

        <path d="M -42 62 Q -46 118 -46 174 L 46 174 Q 46 118 42 62 Z" fill="#659EE8" stroke={INK} strokeWidth={7.5} strokeLinejoin="round" />
        <path d="M 22 65 L 40 65 L 43 170 L 22 170 Z" fill="#4A82CC" opacity={0.45} />
        <polygon points="-24,62 -8,82 0,62" fill="#FFFFFF" stroke={INK} strokeWidth={4} />
        <polygon points="24,62 8,82 0,62" fill="#FFFFFF" stroke={INK} strokeWidth={4} />
        <polygon points="-6,72 6,72 9,144 0,156 -9,144" fill="#1D2F5E" stroke={INK} strokeWidth={3.5} />
        <rect x={-34} y={96} width={22} height={22} rx={3} fill="#5089D6" stroke={INK} strokeWidth={3.5} />
        <rect x={12} y={96} width={22} height={22} rx={3} fill="#5089D6" stroke={INK} strokeWidth={3.5} />
        <polygon points="-23,82 -20,89 -13,89 -18,93 -16,99 -23,95 -30,99 -28,93 -33,89 -26,89" fill="#FFD426" stroke={INK} strokeWidth={2} />
        <rect x={-46} y={154} width={92} height={18} fill="#1E2538" stroke={INK} strokeWidth={4} />
        <rect x={-10} y={155} width={20} height={16} rx={2} fill="#F7C531" stroke={INK} strokeWidth={3} />

        {/* Back arms */}
        {pose === "startledHands" ? (
          <g>
            {/* Exact original 2.75s–3.15s subtle startled outward arm lift! */}
            <path d="M -40 78 Q -74 96 -78 122" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <path d="M 40 78 Q 62 120 48 158" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          </g>
        ) : pose === "handsOnHips" ? (
          <g>
            <path d="M -40 78 Q -74 114 -44 148" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <path d="M 40 78 Q 74 114 44 148" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          </g>
        ) : pose === "callPhone" ? (
          <g>
            <path d="M -40 78 Q -60 120 -46 158" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <path d="M 40 78 Q 84 68 58 18" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <rect x={48} y={-4} width={22} height={42} rx={5} fill="#2A3142" stroke={INK} strokeWidth={4} transform="rotate(-12 58 18)" />
          </g>
        ) : pose === "pointAngry" ? (
          <g>
            <path d="M -40 80 L -136 68" fill="none" stroke={INK} strokeWidth={8.5} strokeLinecap="round" />
            <path d="M 40 80 Q 64 114 48 152" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          </g>
        ) : pose === "payCash" ? (
          <g>
            <path d="M -40 82 Q -78 106 -98 92" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <rect x={-124} y={72} width={44} height={24} rx={4} fill="#FBF2BE" stroke={INK} strokeWidth={3.5} transform="rotate(-12 -102 84)" />
            <path d="M 40 82 Q 62 122 48 156" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          </g>
        ) : pose === "wave" ? (
          <g>
            <path d="M -40 80 Q -62 120 -46 156" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <g transform={`translate(40, 80) rotate(${waveAngle}) translate(-40, -80)`}>
              <path d="M 40 80 Q 82 40 72 -6" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            </g>
          </g>
        ) : pose === "holdTissue" ? (
          <g>
            <path d="M -40 86 Q -78 96 -92 78" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <circle cx={-96} cy={72} r={17} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
            <path d="M 40 86 Q 52 134 22 140" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <rect x={-36} y={118} width={72} height={46} rx={6} fill="#72B6E8" stroke={INK} strokeWidth={5} />
            <path d="M -14 118 Q 0 82 14 118 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} />
          </g>
        ) : pose === "tissues" || pose === "wipeEye" ? (
          <g>
            {pose === "tissues" && (
              <path d="M -40 86 Q -52 134 -22 140" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            )}
            <path d="M 40 86 Q 52 134 22 140" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <rect x={-36} y={118} width={72} height={46} rx={6} fill="#72B6E8" stroke={INK} strokeWidth={5} />
            <path d="M -14 118 Q 0 82 14 118 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} />
          </g>
        ) : pose === "eating" ? (
          <g>
            <path d="M -40 82 Q -52 114 -24 86" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <path d="M 40 82 Q 52 114 24 86" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <Sandwich x={0} y={68} scale={0.82} />
          </g>
        ) : (
          <g>
            <path d="M -40 80 Q -62 122 -46 162" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <path d="M 40 80 Q 62 122 46 162" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          </g>
        )}

        {/* Steady Head & Cap */}
        <g transform={`translate(0, 52) rotate(${headTilt}) translate(0, -52)`}>
          <ellipse cx={0} cy={0} rx={60} ry={58} fill={headFill} stroke={INK} strokeWidth={7.5} />
          <path d="M 30 -44 A 58 56 0 0 1 22 50 A 52 50 0 0 0 30 -44 Z" fill={headShade} />
          {renderFace()}

          <path d="M -60 -28 C -56 -78, 56 -78, 60 -28 Z" fill="#2858B8" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <rect x={-58} y={-34} width={116} height={14} rx={4} fill="#183678" stroke={INK} strokeWidth={5} />
          <path d="M -66 -24 Q 0 -10 66 -24" fill="none" stroke="#12285C" strokeWidth={10} strokeLinecap="round" />
          <polygon
            points="0,-64 5,-54 16,-54 7,-47 10,-37 0,-43 -10,-37 -7,-47 -16,-54 -5,-54"
            fill="#FFD426"
            stroke={INK}
            strokeWidth={2.5}
          />
        </g>

        {/* Foreground Tissue-Wiping Arm drawn OVER face exactly like tiles_1s_court_2.jpg 45.65s! */}
        {pose === "wipeEye" && (
          <g>
            <path
              d={`M -40 86 Q -72 68 ${wipeHandX} ${wipeHandY}`}
              fill="none"
              stroke={INK}
              strokeWidth={8}
              strokeLinecap="round"
            />
            <path
              d={`M ${wipeHandX - 16} ${wipeHandY - 4} Q ${wipeHandX} ${wipeHandY - 22} ${wipeHandX + 16} ${wipeHandY - 2} Q ${wipeHandX} ${wipeHandY + 14} ${wipeHandX - 16} ${wipeHandY - 4} Z`}
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth={3.8}
            />
          </g>
        )}
      </g>
    </g>
  );
};

export const PoliceOfficer: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: "stern" | "softSmile" | "shocked";
  beatFrames?: number[];
}> = ({ x, y, scale = 1, mood = "stern", beatFrames = [] }) => {
  const { sx, sy } = useSnapPop(beatFrames);

  return (
    <g filter="url(#inkBoil)" transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g transform={`translate(0, 316) scale(${sx}, ${sy}) translate(0, -316)`}>
        <path d="M -20 188 Q -24 252 -22 316" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <path d="M 20 188 Q 24 252 22 316" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <path d="M -36 316 L -12 316" stroke={INK} strokeWidth={11} strokeLinecap="round" />
        <path d="M 12 316 L 36 316" stroke={INK} strokeWidth={11} strokeLinecap="round" />

        <path d="M -48 64 L 48 64 L 52 188 L -52 188 Z" fill="#1F3061" stroke={INK} strokeWidth={7.5} strokeLinejoin="round" />
        <text x={0} y={132} textAnchor="middle" fontSize={24} fontWeight={800} fill="#FFFFFF" fontFamily="sans-serif" letterSpacing={1.5}>
          POLICE
        </text>
        <rect x={-52} y={162} width={104} height={20} fill="#141B30" stroke={INK} strokeWidth={4} />
        <rect x={-12} y={163} width={24} height={18} rx={2} fill="#FFD426" stroke={INK} strokeWidth={3} />
        <path d="M -48 84 Q -72 132 -52 172" fill="none" stroke={INK} strokeWidth={8.5} strokeLinecap="round" />
        <path d="M 48 84 Q 72 132 52 172" fill="none" stroke={INK} strokeWidth={8.5} strokeLinecap="round" />

        <ellipse cx={0} cy={0} rx={64} ry={60} fill="#FBFBF2" stroke={INK} strokeWidth={7.5} />
        <path d="M 32 -46 A 62 58 0 0 1 24 52 A 54 52 0 0 0 32 -46 Z" fill="#E7E2CE" />
        {mood === "shocked" ? (
          <>
            <circle cx={-22} cy={-8} r={14} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
            <circle cx={-22} cy={-8} r={4.5} fill={INK} />
            <circle cx={22} cy={-8} r={14} fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
            <circle cx={22} cy={-8} r={4.5} fill={INK} />
          </>
        ) : mood === "softSmile" ? (
          <>
            <path d="M -32 -8 Q -22 -20 -12 -8" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <path d="M 12 -8 Q 22 -20 32 -8" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx={-22} cy={-8} r={7} fill={INK} />
            <circle cx={22} cy={-8} r={7} fill={INK} />
            <line x1={-36} y1={-24} x2={-10} y2={-18} stroke={INK} strokeWidth={5.5} strokeLinecap="round" />
            <line x1={36} y1={-24} x2={10} y2={-18} stroke={INK} strokeWidth={5.5} strokeLinecap="round" />
          </>
        )}
        <path d="M -42 18 C -36 -2, -10 2, 0 12 C 10 2, 36 -2, 42 18 C 28 28, 10 22, 0 16 C -10 22, -28 28, -42 18 Z" fill="#1A1817" />
        {mood === "softSmile" && <path d="M -14 28 Q 0 38 14 28" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />}
        {mood === "shocked" && <ellipse cx={0} cy={32} rx={10} ry={12} fill="#362424" stroke={INK} strokeWidth={4} />}

        <path d="M -66 -28 L -74 -76 Q 0 -96 74 -76 L 66 -28 Z" fill="#1F3061" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <rect x={-64} y={-36} width={128} height={14} fill="#FFD426" stroke={INK} strokeWidth={4.5} />
        <polygon points="0,-72 6,-60 19,-60 8,-52 12,-40 0,-47 -12,-40 -8,-52 -19,-60 -6,-60" fill="#FFD426" stroke={INK} strokeWidth={2.5} />
      </g>
    </g>
  );
};

export const Judge: React.FC<{
  x: number;
  y: number;
  scale?: number;
  gavelAngle?: number;
  shouting?: boolean;
}> = ({ x, y, scale = 1, gavelAngle = -35, shouting = false }) => {
  const frame = useCurrentFrame();
  const shoutOpen = shouting ? (Math.floor(frame / 6) % 2 === 0 ? 1 : 0.35) : 0;

  return (
    <g filter="url(#inkBoil)" transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path d="M -64 56 L 64 56 L 84 210 L -84 210 Z" fill="#23252E" stroke={INK} strokeWidth={7.5} strokeLinejoin="round" />
      <polygon points="-24,56 24,56 14,126 0,136 -14,126" fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />

      <g transform={`translate(56, 98) rotate(${gavelAngle})`}>
        <path d="M 0 0 L 54 -14" stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <g transform="translate(58, -18) rotate(12)">
          <rect x={-6} y={-52} width={12} height={76} rx={4} fill="#9C5726" stroke={INK} strokeWidth={4.5} />
          <rect x={-32} y={-68} width={64} height={28} rx={7} fill="#B86B30" stroke={INK} strokeWidth={5} />
          <rect x={-20} y={-68} width={40} height={28} fill="#D48442" stroke={INK} strokeWidth={3} />
        </g>
      </g>
      <path
        d={shouting ? "M -56 96 Q -94 42 -106 -16" : "M -56 96 Q -94 84 -106 44"}
        fill="none"
        stroke={INK}
        strokeWidth={9}
        strokeLinecap="round"
      />

      <circle cx={-58} cy={-10} r={24} fill="#E6E8EE" stroke={INK} strokeWidth={6} />
      <circle cx={58} cy={-10} r={24} fill="#E6E8EE" stroke={INK} strokeWidth={6} />
      <ellipse cx={0} cy={-44} rx={52} ry={22} fill="#E6E8EE" stroke={INK} strokeWidth={6} />
      <ellipse cx={0} cy={0} rx={58} ry={55} fill="#FBFBF2" stroke={INK} strokeWidth={7.5} />
      <circle cx={-20} cy={-6} r={16} fill="rgba(255,255,255,0.3)" stroke={INK} strokeWidth={4.5} />
      <circle cx={20} cy={-6} r={16} fill="rgba(255,255,255,0.3)" stroke={INK} strokeWidth={4.5} />
      <line x1={-4} y1={-6} x2={4} y2={-6} stroke={INK} strokeWidth={4.5} />
      <circle cx={-20} cy={-6} r={5} fill={INK} />
      <circle cx={20} cy={-6} r={5} fill={INK} />
      <line x1={-36} y1={-24} x2={-8} y2={-16} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <line x1={36} y1={-24} x2={8} y2={-16} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      {shouting && <ellipse cx={0} cy={28} rx={16} ry={8 + shoutOpen * 10} fill="#5C2020" stroke={INK} strokeWidth={4} />}
      <path d="M -30 22 C -26 6, -6 8, 0 16 C 6 8, 26 6, 30 22 C 18 28, 6 24, 0 20 C -6 24, -18 28, -30 22 Z" fill="#E6E8EE" stroke={INK} strokeWidth={4} />
    </g>
  );
};

export const Nurse: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g filter="url(#inkBoil)" transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path d="M -42 56 L 42 56 L 50 180 L -50 180 Z" fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <path d="M -24 58 C -26 112, 26 112, 24 58" fill="none" stroke="#364254" strokeWidth={6} />
    <circle cx={0} cy={112} r={10} fill="#B8C4D4" stroke={INK} strokeWidth={4} />
    <path d="M -56 -24 C -68 22, -62 66, -42 74 L 42 74 C 62 66, 68 22, 56 -24 Z" fill="#5A372B" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={0} rx={54} ry={52} fill="#FBFBF2" stroke={INK} strokeWidth={7} />
    <path d="M -52 -16 C -32 -48, 32 -48, 52 -16 C 28 -32, -28 -32, -52 -16 Z" fill="#5A372B" stroke={INK} strokeWidth={4.5} />
    <circle cx={-18} cy={-6} r={5.5} fill={INK} />
    <circle cx={18} cy={-6} r={5.5} fill={INK} />
    <path d="M -22 14 Q 0 38 22 14 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
    <path d="M -46 -44 L -36 -86 L 36 -86 L 46 -44 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-14} y={-72} width={28} height={10} rx={2} fill="#E03A2E" />
    <rect x={-5} y={-81} width={10} height={28} rx={2} fill="#E03A2E" />
  </g>
);

export const PrisonGrandma: React.FC<{
  x: number;
  y: number;
  scale?: number;
  variant: "bandana" | "curly" | "bun";
  badge: string;
  waving?: boolean;
}> = ({ x, y, scale = 1, variant, badge, waving = false }) => {
  const frame = useCurrentFrame();
  const stepF = Math.floor(frame / 4) * 4;
  const seed = Number(badge) || 3;
  const waveRot = waving ? Math.sin(stepF * 0.35 + seed) * 16 : 0;

  return (
    <g filter="url(#inkBoil)" transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path d="M -38 56 L 38 56 L 44 166 L -44 166 Z" fill="#A6CEB8" stroke={INK} strokeWidth={7} />
      <rect x={-30} y={84} width={24} height={22} rx={3} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
      <text x={-18} y={100} textAnchor="middle" fontSize={14} fontWeight={800} fill={INK} fontFamily="sans-serif">
        {badge}
      </text>
      {waving && (
        <g transform={`translate(-38, 76) rotate(${waveRot}) translate(38, -76)`}>
          <path d="M -38 76 Q -84 44 -72 -6" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        </g>
      )}
      {variant === "curly" && (
        <g fill="#B6BAC4" stroke={INK} strokeWidth={6}>
          <circle cx={-48} cy={-26} r={22} />
          <circle cx={48} cy={-26} r={22} />
          <circle cx={-28} cy={-50} r={24} />
          <circle cx={28} cy={-50} r={24} />
          <circle cx={0} cy={-58} r={24} />
        </g>
      )}
      {variant === "bun" && <circle cx={0} cy={-64} r={22} fill="#C7C9D1" stroke={INK} strokeWidth={6} />}
      <ellipse cx={0} cy={0} rx={54} ry={52} fill="#FBFBF2" stroke={INK} strokeWidth={7} />
      {variant === "bandana" && (
        <g>
          <path d="M -56 -12 C -50 -64, 50 -64, 56 -12 C 26 -30, -26 -30, -56 -12 Z" fill="#E65C8A" stroke={INK} strokeWidth={6} />
          <circle cx={-24} cy={-38} r={5} fill="#FFFFFF" />
          <circle cx={0} cy={-44} r={5} fill="#FFFFFF" />
          <circle cx={24} cy={-38} r={5} fill="#FFFFFF" />
        </g>
      )}
      {variant === "curly" && (
        <>
          <circle cx={-18} cy={-8} r={14} fill="none" stroke={INK} strokeWidth={4} />
          <circle cx={18} cy={-8} r={14} fill="none" stroke={INK} strokeWidth={4} />
          <line x1={-4} y1={-8} x2={4} y2={-8} stroke={INK} strokeWidth={4} />
        </>
      )}
      <path d="M -26 -8 Q -18 -18 -10 -8" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M 10 -8 Q 18 -18 26 -8" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M -20 14 Q 0 36 20 14 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4.5} />
    </g>
  );
};
