import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { STORY_SPEC } from "../../data/storySpec";
import { DiamondSwordIcon, NetherStarIcon } from "./MinecraftPixelIcons";

// Pixel-crisp Wither Boss SVG (3 skeletal dark heads, glowing cyan-white eyes, dark ribcage & spine)
const WitherBossSvg: React.FC<{ hitFlash: boolean }> = ({ hitFlash }) => {
  const cDark = hitFlash ? "#FF6B6B" : "#1C1B22";
  const cMid = hitFlash ? "#FF4747" : "#2D2B38";
  const cLight = hitFlash ? "#FF9E9E" : "#444154";
  const cEye = hitFlash ? "#FFFFFF" : "#C4F1FF";

  return (
    <svg
      width={156}
      height={132}
      viewBox="0 0 39 33"
      shapeRendering="crispEdges"
      style={{ display: "block" }}
    >
      {/* Shoulder Bar */}
      <rect x="6" y="11" width="27" height="3" fill={cMid} />
      <rect x="7" y="11" width="25" height="1" fill={cLight} />

      {/* Spine & 3 Rib Pairs */}
      <rect x="18" y="14" width="3" height="15" fill={cMid} />
      <rect x="19" y="14" width="1" height="15" fill={cLight} />
      {/* Ribs */}
      <rect x="13" y="16" width="13" height="2" fill={cDark} />
      <rect x="14" y="16" width="11" height="1" fill={cLight} />
      <rect x="14" y="20" width="11" height="2" fill={cDark} />
      <rect x="15" y="20" width="9" height="1" fill={cLight} />
      <rect x="15" y="24" width="9" height="2" fill={cDark} />
      <rect x="16" y="24" width="7" height="1" fill={cLight} />
      {/* Lower tail curl */}
      <rect x="17" y="29" width="4" height="2" fill={cDark} />
      <rect x="16" y="30" width="3" height="2" fill={cMid} />

      {/* Left Side Head */}
      <rect x="3" y="4" width="8" height="8" fill={cDark} />
      <rect x="4" y="5" width="6" height="6" fill={cMid} />
      <rect x="4" y="4" width="6" height="1" fill={cLight} />
      <rect x="5" y="7" width="2" height="1" fill={cEye} />
      <rect x="8" y="7" width="2" height="1" fill={cEye} />
      <rect x="5" y="9" width="4" height="1" fill={cDark} />

      {/* Right Side Head */}
      <rect x="28" y="4" width="8" height="8" fill={cDark} />
      <rect x="29" y="5" width="6" height="6" fill={cMid} />
      <rect x="29" y="4" width="6" height="1" fill={cLight} />
      <rect x="29" y="7" width="2" height="1" fill={cEye} />
      <rect x="32" y="7" width="2" height="1" fill={cEye} />
      <rect x="30" y="9" width="4" height="1" fill={cDark} />

      {/* Center Boss Main Head (Larger) */}
      <rect x="14" y="1" width="11" height="10" fill={cDark} />
      <rect x="15" y="2" width="9" height="8" fill={cMid} />
      <rect x="15" y="1" width="9" height="1" fill={cLight} />
      {/* Glowing Wither Eyes */}
      <rect x="16" y="5" width="2" height="2" fill={cEye} />
      <rect x="21" y="5" width="2" height="2" fill={cEye} />
      {/* Grimace Mouth */}
      <rect x="17" y="8" width="5" height="2" fill={cDark} />
      <rect x="18" y="8" width="1" height="1" fill={cLight} />
      <rect x="20" y="8" width="1" height="1" fill={cLight} />
    </svg>
  );
};

// Billowing Pure-White Minecraft Death Smoke Puff Specs (16 deterministic puffs)
const SMOKE_PUFFS = [
  { dx: -68, dy: -36, size: 42, delay: 0, rise: 34 },
  { dx: -42, dy: -52, size: 48, delay: 2, rise: 42 },
  { dx: -12, dy: -58, size: 54, delay: 1, rise: 46 },
  { dx: 22, dy: -50, size: 46, delay: 3, rise: 40 },
  { dx: 54, dy: -34, size: 44, delay: 1, rise: 36 },
  { dx: -74, dy: -4, size: 46, delay: 4, rise: 32 },
  { dx: -34, dy: -14, size: 56, delay: 0, rise: 38 },
  { dx: 4, dy: -18, size: 60, delay: 2, rise: 44 },
  { dx: 42, dy: -8, size: 52, delay: 1, rise: 36 },
  { dx: 74, dy: 4, size: 40, delay: 4, rise: 28 },
  { dx: -52, dy: 24, size: 44, delay: 3, rise: 30 },
  { dx: -16, dy: 28, size: 50, delay: 2, rise: 34 },
  { dx: 24, dy: 26, size: 48, delay: 4, rise: 32 },
  { dx: 56, dy: 22, size: 38, delay: 5, rise: 26 },
  { dx: 0, dy: -34, size: 64, delay: 0, rise: 48 },
  { dx: -22, dy: 4, size: 52, delay: 3, rise: 36 },
];

const XP_ORBS = [
  { x: -64, y: 18, phase: 0.4, size: 11 },
  { x: -34, y: 34, phase: 1.5, size: 9 },
  { x: 42, y: 26, phase: 2.3, size: 11 },
  { x: 66, y: 12, phase: 3.1, size: 8 },
];

export const BossDeathTooltip: React.FC<{ startFrame: number }> = ({
  startFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame) return null;

  const localF = frame - startFrame;

  // Card pop-in spring
  const cardSpring = spring({
    frame: localF,
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.8 },
  });

  // Timeline inside the Boss Death Mini-Stage (relative to localF, total ~280 frames = 4.6s):
  // 0..50: Wither hovers menacingly (HP bar at 18%)
  // 50..64: Diamond Sword crit slash strikes Wither! (HP drops to 0%, red damage flash!)
  // 64..112: Classic Minecraft 90-degree death tilt onto its side while flashing red!
  // 112..195: BOOM! Wither disappears into 16 billowing pure-white Minecraft death-smoke puffs (ควันขาว)!
  // 122..end: Glowing Nether Star pops out of the white smoke & bobs with XP Orbs!

  const hoverY = Math.sin(localF * 0.14) * 5;
  const hitFrame = 52;
  const poofFrame = 110;

  // HP Bar drop
  const hpPercent =
    localF < hitFrame
      ? 18
      : interpolate(localF, [hitFrame, hitFrame + 16], [18, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // Sword slash animation
  const slashVisible = localF >= hitFrame - 10 && localF <= hitFrame + 18;
  const slashProgress = interpolate(
    localF,
    [hitFrame - 10, hitFrame + 6],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const slashFade = interpolate(
    localF,
    [hitFrame + 4, hitFrame + 18],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Wither Death Tilt (0 deg -> 90 deg sideways fall just like real Minecraft!)
  const deathTiltDeg = interpolate(
    localF,
    [hitFrame, poofFrame - 8],
    [0, 90],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const deathDropY = interpolate(
    localF,
    [hitFrame, poofFrame - 8],
    [0, 26],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const isRedFlash =
    localF >= hitFrame &&
    localF < poofFrame &&
    (localF - hitFrame < 14 || Math.floor((localF - hitFrame) / 8) % 2 === 0);
  const witherVisible = localF < poofFrame;

  // Screen impact shake on crit hit
  const shakeX =
    localF >= hitFrame && localF < hitFrame + 12
      ? Math.sin(localF * 2.8) * (12 - (localF - hitFrame)) * 0.7
      : 0;

  // Nether Star loot pop out of white smoke!
  const starPop = spring({
    frame: Math.max(0, localF - (poofFrame + 10)),
    fps,
    config: { damping: 12, stiffness: 170, mass: 0.75 },
  });
  const starVisible = localF >= poofFrame + 10;
  const starBob = Math.sin((localF - poofFrame) * 0.12) * 6;

  return (
    <div
      style={{
        width: 446,
        opacity: Math.min(1, cardSpring * 1.2),
        transform: `translate3d(${interpolate(cardSpring, [0, 1], [36, 0])}px, 0, 0) scale(${interpolate(cardSpring, [0, 1], [0.92, 1])})`,
        transformOrigin: "left center",
        // Authentic Minecraft Double-Pixel Purple Border Tooltip
        background: "#100010",
        padding: 4,
        borderRadius: 6,
        boxShadow:
          "0 24px 56px rgba(16, 0, 28, 0.42), 0 0 0 3px #100010, 0 0 28px rgba(80, 0, 255, 0.28)",
      }}
    >
      <div
        style={{
          border: "3px solid #5000FF",
          borderBottomColor: "#28007F",
          borderRightColor: "#28007F",
          background:
            "linear-gradient(180deg, rgba(22, 4, 34, 0.98) 0%, rgba(14, 0, 18, 0.98) 100%)",
          padding: "16px 18px 18px",
          borderRadius: 3,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {/* Header: English Minecraft Item Name + Rarity Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <NetherStarIcon size={28} glintPhase={localF / 20} />
            <span
              style={{
                fontFamily: "ui-monospace, 'Cascadia Mono', Consolas, monospace",
                fontSize: 22,
                fontWeight: 800,
                color: "#55FFFF",
                letterSpacing: "0.02em",
                textShadow: "2px 2px 0px #153F3F",
              }}
            >
              {STORY_SPEC.tooltip.itemName}
            </span>
          </div>
          <span
            style={{
              fontFamily: "ui-monospace, Consolas, monospace",
              fontSize: 12,
              fontWeight: 700,
              color: "#FFD84D",
              background: "rgba(255, 170, 0, 0.16)",
              border: "1px solid rgba(255, 216, 77, 0.45)",
              padding: "3px 9px",
              borderRadius: 4,
              letterSpacing: "0.04em",
            }}
          >
            {STORY_SPEC.tooltip.rarityTag}
          </span>
        </div>

        {/* Live Animated Boss-Death Mini-Stage (Wither -> Crit -> 90° Tilt -> ควันขาว -> Nether Star!) */}
        <div
          style={{
            position: "relative",
            height: 178,
            borderRadius: 5,
            overflow: "hidden",
            background:
              "radial-gradient(circle at 50% 45%, #2D193C 0%, #160A21 75%, #0D0514 100%)",
            border: "2px solid rgba(139, 92, 246, 0.35)",
            transform: `translateX(${shakeX}px)`,
          }}
        >
          {/* Subtle Nether floor perspective grid */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 44,
              background:
                "linear-gradient(180deg, rgba(58, 28, 72, 0.32) 0%, rgba(30, 12, 38, 0.92) 100%)",
              borderTop: "1px solid rgba(167, 139, 250, 0.18)",
            }}
          />

          {/* Authentic Minecraft Boss HP Bar at Top */}
          <div
            style={{
              position: "absolute",
              top: 10,
              left: 22,
              right: 22,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              zIndex: 8,
            }}
          >
            <div
              style={{
                fontFamily: "ui-monospace, Consolas, monospace",
                fontSize: 12,
                fontWeight: 700,
                color: hpPercent <= 0 ? "#F87171" : "#F3E8FF",
                textShadow: "1px 1px 0 #000",
                letterSpacing: "0.06em",
              }}
            >
              {hpPercent <= 0 ? "Wither · DEFEATED!" : STORY_SPEC.tooltip.bossName}
            </div>
            <div
              style={{
                width: "100%",
                height: 7,
                background: "#261233",
                border: "1.5px solid #09030D",
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${hpPercent}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, #C026D3 0%, #E879F9 100%)",
                }}
              />
            </div>
          </div>

          {/* Wither Boss Sprite (hovers -> red flash -> 90° Minecraft death tilt -> vanishes on poofFrame) */}
          {witherVisible && (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "56%",
                transform: `translate(-50%, -50%) translateY(${
                  (localF < hitFrame ? hoverY : deathDropY)
                }px) rotate(${deathTiltDeg}deg)`,
                transformOrigin: "50% 62%",
                zIndex: 4,
              }}
            >
              <WitherBossSvg hitFlash={isRedFlash} />
            </div>
          )}

          {/* Diamond Sword Crit Slash VFX */}
          {slashVisible && (
            <div
              style={{
                position: "absolute",
                left: "52%",
                top: "52%",
                opacity: slashFade,
                transform: `translate(-50%, -50%) translate(${interpolate(
                  slashProgress,
                  [0, 1],
                  [48, -18]
                )}px, ${interpolate(slashProgress, [0, 1], [-36, 18])}px) rotate(${interpolate(
                  slashProgress,
                  [0, 1],
                  [-35, -135]
                )}deg)`,
                zIndex: 7,
              }}
            >
              <DiamondSwordIcon size={58} />
            </div>
          )}

          {/* Bright White Crit Flash Arc on Hit */}
          {localF >= hitFrame && localF <= hitFrame + 10 && (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "54%",
                width: 140,
                height: 6,
                background:
                  "linear-gradient(90deg, transparent 0%, #FFFFFF 50%, transparent 100%)",
                boxShadow: "0 0 18px #FFFFFF, 0 0 28px #67E8F9",
                transform: "translate(-50%, -50%) rotate(-32deg)",
                opacity: interpolate(
                  localF,
                  [hitFrame, hitFrame + 10],
                  [1, 0],
                  { extrapolateRight: "clamp" }
                ),
                zIndex: 8,
              }}
            />
          )}

          {/* ICONIC WHITE DEATH SMOKE PUFFS (ควันขาวบอสตายแบบ Minecraft แท้!) */}
          {localF >= poofFrame && (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "58%",
                zIndex: 6,
                pointerEvents: "none",
              }}
            >
              {SMOKE_PUFFS.map((p, idx) => {
                const age = localF - poofFrame - p.delay;
                if (age < 0 || age > 72) return null;
                const t = age / 72;
                const scale =
                  t < 0.22
                    ? interpolate(t, [0, 0.22], [0.25, 1.18])
                    : interpolate(t, [0.22, 1], [1.18, 0.35]);
                const opacity =
                  t < 0.18
                    ? interpolate(t, [0, 0.18], [0, 0.96])
                    : interpolate(t, [0.18, 1], [0.96, 0]);
                const spread = 0.55 + t * 0.72;
                const riseY = -t * p.rise;
                return (
                  <div
                    key={idx}
                    style={{
                      position: "absolute",
                      left: p.dx * spread - p.size / 2,
                      top: p.dy * spread + riseY - p.size / 2,
                      width: p.size,
                      height: p.size,
                      background:
                        idx % 3 === 0
                          ? "#FFFFFF"
                          : idx % 3 === 1
                          ? "#F1F5F9"
                          : "#E2E8F0",
                      border: "2px solid rgba(255,255,255,0.9)",
                      boxShadow: "0 0 12px rgba(255,255,255,0.65)",
                      borderRadius: 4, // slightly crisp pixel-cloud look!
                      transform: `scale(${scale})`,
                      opacity,
                    }}
                  />
                );
              })}
            </div>
          )}

          {/* Dropped Glowing Nether Star + XP Orbs rising out of the White Smoke */}
          {starVisible && (
            <>
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "58%",
                  transform: `translate(-50%, -50%) translateY(${
                    interpolate(starPop, [0, 1], [18, 0]) + starBob
                  }px) scale(${interpolate(starPop, [0, 1], [0.2, 1.18])})`,
                  zIndex: 5,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: -26,
                    borderRadius: "50%",
                    background:
                      "radial-gradient(circle, rgba(165,243,252,0.52) 0%, rgba(165,243,252,0) 70%)",
                  }}
                />
                <NetherStarIcon size={64} glintPhase={localF / 12} />
              </div>

              {XP_ORBS.map((orb, i) => {
                const orbT = Math.min(1, (localF - (poofFrame + 14)) / 24);
                if (orbT <= 0) return null;
                const oy = Math.sin(localF * 0.16 + orb.phase) * 5;
                return (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      left: `calc(50% + ${orb.x * orbT}px)`,
                      top: `calc(58% + ${orb.y + oy}px)`,
                      width: orb.size,
                      height: orb.size,
                      borderRadius: "50%",
                      background:
                        "radial-gradient(circle, #FEF08A 0%, #84CC16 65%, #3F6212 100%)",
                      boxShadow: "0 0 10px rgba(163, 230, 53, 0.9)",
                      opacity: orbT,
                      zIndex: 5,
                    }}
                  />
                );
              })}

              {/* Small "+1 Nether Star" loot tag */}
              <div
                style={{
                  position: "absolute",
                  right: 12,
                  bottom: 10,
                  fontFamily: "ui-monospace, Consolas, monospace",
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#A5F3FC",
                  background: "rgba(15, 23, 42, 0.78)",
                  border: "1px solid rgba(103, 232, 249, 0.45)",
                  padding: "3px 8px",
                  borderRadius: 4,
                  opacity: Math.min(1, starPop),
                  zIndex: 8,
                }}
              >
                +1 Nether Star
              </div>
            </>
          )}
        </div>

        {/* Thai Description Lines (LINESeedTH — generous line-height, zero clipping!) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 4,
            fontFamily: "'LINESeedTH', 'Noto Sans Thai', sans-serif",
            fontSize: 18,
            fontWeight: 700,
            lineHeight: 1.55,
            color: "#E2E8F0",
          }}
        >
          {STORY_SPEC.tooltip.thaiLines.map((line, i) => (
            <div
              key={i}
              style={{
                color: i === 0 ? "#F8FAFC" : "#C4B5FD",
              }}
            >
              {line}
            </div>
          ))}
        </div>

        {/* Divider + Stat Row */}
        <div
          style={{
            borderTop: "1px solid rgba(139, 92, 246, 0.28)",
            paddingTop: 10,
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "'LINESeedTH', 'Noto Sans Thai', sans-serif",
            fontSize: 14,
            fontWeight: 700,
            lineHeight: 1.45,
          }}
        >
          {STORY_SPEC.tooltip.metaStats.map((st, idx) => (
            <div key={idx} style={{ display: "flex", gap: 6 }}>
              <span style={{ color: "#94A3B8" }}>{st.label}:</span>
              <span style={{ color: idx === 0 ? "#FDE047" : "#67E8F9" }}>
                {st.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
