import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { STORY_SPEC } from "../../data/storySpec";
import {
  CraftItemSprite,
  MinecraftCursor,
} from "./MinecraftPixelIcons";
import { BossDeathTooltip } from "./BossDeathTooltip";

// Exact staggered drop-in schedule for the 3x3 Beacon recipe:
// 5x Glass (top row + mid sides) -> 3x Obsidian (bottom row) -> 1x Nether Star (center hero drop!) -> Output Beacon!
const SLOT_ENTER_OFFSETS: number[][] = [
  [30, 38, 46], // Row 0: Glass, Glass, Glass
  [54, 148, 62], // Row 1: Glass, [NETHER STAR HERO DROP!], Glass
  [84, 94, 104], // Row 2: Obsidian, Obsidian, Obsidian
];

export const CraftingGridUI: React.FC<{
  baseFrame: number;
  tooltipStartFrame: number;
}> = ({ baseFrame, tooltipStartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localF = Math.max(0, frame - baseFrame);
  const tooltipLocal = frame - tooltipStartFrame;

  // Panel pops cleanly on the white paper canvas
  const panelPop = spring({
    frame: Math.max(0, localF - 8),
    fps,
    config: { damping: 18, stiffness: 170, mass: 0.9 },
  });

  // When Tooltip opens, smoothly glide Crafting panel to the left so Panel + Tooltip sit balanced side-by-side!
  const shiftLeftSpring = spring({
    frame: Math.max(0, tooltipLocal + 16),
    fps,
    config: { damping: 20, stiffness: 135, mass: 1.0 },
  });
  const panelShiftX = interpolate(shiftLeftSpring, [0, 1], [0, -218]);

  // Output Beacon pops shortly after Nether Star lands (offset 148 + 38 = 186)
  const outputEnterOffset = 186;
  const outputSpring = spring({
    frame: Math.max(0, localF - outputEnterOffset),
    fps,
    config: { damping: 13, stiffness: 180, mass: 0.8 },
  });
  const arrowFill = interpolate(
    localF,
    [158, outputEnterOffset],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Pixel Cursor glides from bottom-right onto center [1,1] Nether Star right before Tooltip opens!
  const cursorEnterFrame = tooltipStartFrame - 34;
  const cursorGlide = spring({
    frame: Math.max(0, frame - cursorEnterFrame),
    fps,
    config: { damping: 20, stiffness: 120, mass: 1.0 },
  });
  const cursorVisible = frame >= cursorEnterFrame;
  const isHoveringStar = frame >= tooltipStartFrame - 8;

  // Coordinates of center slot [1,1] inside the Crafting panel (relative to panel top-left)
  const starSlotX = 166;
  const starSlotY = 182;
  const cursorX = interpolate(cursorGlide, [0, 1], [470, starSlotX]);
  const cursorY = interpolate(cursorGlide, [0, 1], [310, starSlotY]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 56, // room for clean Thai captions below
      }}
    >
      {/* Wrapper that holds Crafting Panel (left/center) + Animated Boss Tooltip (right) */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* AUTHENTIC MINECRAFT 3x3 CRAFTING GUI PANEL */}
        <div
          style={{
            position: "relative",
            transform: `translate3d(${panelShiftX}px, ${interpolate(
              panelPop,
              [0, 1],
              [28, 0]
            )}px, 0) scale(${interpolate(panelPop, [0, 1], [0.92, 1])})`,
            opacity: Math.min(1, panelPop * 1.25),
            backgroundColor: "#C6C6C6",
            border: "4px solid #1E1E1E",
            borderRadius: 6,
            padding: "24px 30px 28px",
            boxShadow:
              "inset 5px 5px 0 #FFFFFF, inset -5px -5px 0 #555555, 0 28px 60px rgba(15, 23, 42, 0.16)",
          }}
        >
          {/* Header Row: English "Crafting" Title + Output Badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <div
              style={{
                fontFamily: "ui-monospace, 'Cascadia Mono', Consolas, monospace",
                fontSize: 28,
                fontWeight: 800,
                color: "#3F3F3F",
                letterSpacing: "0.02em",
              }}
            >
              {STORY_SPEC.crafting.title}
            </div>
            <div
              style={{
                fontFamily: "ui-monospace, Consolas, monospace",
                fontSize: 13,
                fontWeight: 700,
                color: "#0369A1",
                backgroundColor: "rgba(14, 165, 233, 0.14)",
                border: "1.5px solid rgba(14, 165, 233, 0.35)",
                borderRadius: 6,
                padding: "3px 10px",
              }}
            >
              3×3 · {STORY_SPEC.crafting.outputLabel}
            </div>
          </div>

          {/* Main Grid + Arrow + Output Row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
            }}
          >
            {/* 3x3 Crafting Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 84px)",
                gridTemplateRows: "repeat(3, 84px)",
                gap: 6,
              }}
            >
              {STORY_SPEC.crafting.grid.map((row, r) =>
                row.map((itemId, c) => {
                  const enterAt = SLOT_ENTER_OFFSETS[r][c];
                  const itemSpring = spring({
                    frame: Math.max(0, localF - enterAt),
                    fps,
                    config:
                      itemId === "nether_star"
                        ? { damping: 12, stiffness: 190, mass: 0.85 }
                        : { damping: 15, stiffness: 220, mass: 0.7 },
                  });
                  const itemVisible = localF >= enterAt;
                  const isFocusSlot =
                    r === STORY_SPEC.crafting.focusSlot[0] &&
                    c === STORY_SPEC.crafting.focusSlot[1];
                  const starGlow =
                    isFocusSlot && itemVisible && (isHoveringStar || localF < enterAt + 28);

                  return (
                    <div
                      key={`${r}-${c}`}
                      style={{
                        position: "relative",
                        width: 84,
                        height: 84,
                        backgroundColor:
                          isFocusSlot && isHoveringStar
                            ? "#AFAFAF"
                            : "#8B8B8B",
                        boxShadow:
                          isFocusSlot && isHoveringStar
                            ? "inset 4px 4px 0 #373737, inset -4px -4px 0 #FFFFFF, 0 0 0 3px #5000FF, 0 0 22px rgba(80, 0, 255, 0.55)"
                            : "inset 4px 4px 0 #373737, inset -4px -4px 0 #FFFFFF",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {/* Golden radial pulse when Nether Star drops or is hovered */}
                      {starGlow && (
                        <div
                          style={{
                            position: "absolute",
                            inset: 4,
                            background:
                              "radial-gradient(circle, rgba(165,243,252,0.55) 0%, rgba(255,255,255,0) 74%)",
                          }}
                        />
                      )}

                      {itemVisible && (
                        <div
                          style={{
                            transform: `scale(${
                              interpolate(itemSpring, [0, 1], [0.15, 1]) *
                              (isFocusSlot && isHoveringStar ? 1.12 : 1)
                            })`,
                            opacity: Math.min(1, itemSpring * 1.3),
                          }}
                        >
                          <CraftItemSprite
                            id={itemId}
                            size={58}
                            glintPhase={localF / 16}
                          />
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Pixel Crafting Progress Arrow */}
            <div style={{ position: "relative", width: 64, height: 42 }}>
              <svg
                width={64}
                height={42}
                viewBox="0 0 24 16"
                shapeRendering="crispEdges"
              >
                {/* Base recessed arrow */}
                <path
                  d="M0 5 H14 V1 H16 V3 H18 V5 H20 V7 H22 V9 H20 V11 H18 V13 H16 V15 H14 V11 H0 Z"
                  fill="#8B8B8B"
                />
                {/* Animated luminous fill */}
                <clipPath id="arrow-fill-clip">
                  <rect x="0" y="0" width={24 * arrowFill} height="16" />
                </clipPath>
                <path
                  d="M0 5 H14 V1 H16 V3 H18 V5 H20 V7 H22 V9 H20 V11 H18 V13 H16 V15 H14 V11 H0 Z"
                  fill="#0EA5E9"
                  clipPath="url(#arrow-fill-clip)"
                />
              </svg>
            </div>

            {/* Enlarged Output Slot: BEACON */}
            <div
              style={{
                position: "relative",
                width: 108,
                height: 108,
                backgroundColor: "#8B8B8B",
                boxShadow:
                  localF >= outputEnterOffset
                    ? "inset 4px 4px 0 #373737, inset -4px -4px 0 #FFFFFF, 0 0 28px rgba(56, 189, 248, 0.55)"
                    : "inset 4px 4px 0 #373737, inset -4px -4px 0 #FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {localF >= outputEnterOffset && (
                <div
                  style={{
                    transform: `scale(${interpolate(
                      outputSpring,
                      [0, 1],
                      [0.2, 1.04]
                    )})`,
                    opacity: Math.min(1, outputSpring * 1.4),
                  }}
                >
                  <CraftItemSprite
                    id={STORY_SPEC.crafting.output}
                    size={74}
                    glintPhase={localF / 14}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Clean Material Legend Row underneath */}
          <div
            style={{
              marginTop: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
              fontFamily: "ui-monospace, Consolas, monospace",
              fontSize: 13,
              fontWeight: 700,
              color: "#3F3F3F",
            }}
          >
            <span
              style={{
                background: "rgba(255,255,255,0.55)",
                padding: "4px 10px",
                borderRadius: 4,
              }}
            >
              Glass ×5
            </span>
            <span
              style={{
                background: "rgba(255,255,255,0.55)",
                padding: "4px 10px",
                borderRadius: 4,
              }}
            >
              Obsidian ×3
            </span>
            <span
              style={{
                background: isHoveringStar
                  ? "#5000FF"
                  : "rgba(14, 165, 233, 0.18)",
                color: isHoveringStar ? "#FFFFFF" : "#0369A1",
                padding: "4px 10px",
                borderRadius: 4,
              }}
            >
              Nether Star ×1
            </span>
          </div>

          {/* Pixel Cursor Hovering Nether Star */}
          {cursorVisible && (
            <div
              style={{
                position: "absolute",
                left: cursorX,
                top: cursorY,
                zIndex: 25,
                pointerEvents: "none",
              }}
            >
              <MinecraftCursor size={34} />
            </div>
          )}
        </div>

        {/* ANIMATED BOSS-DEATH TOOLTIP DOCKED ON THE RIGHT */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            marginLeft: 96,
            zIndex: 30,
          }}
        >
          <BossDeathTooltip startFrame={tooltipStartFrame} />
        </div>
      </div>
    </div>
  );
};
