import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { STORY_SPEC } from "../data/storySpec";
import { VillageRaidIntro3D } from "./scenes/VillageRaidIntro3D";
import { CabinStaging3D } from "./scenes/CabinStaging3D";
import { LumibonCutIn3D } from "./scenes/LumibonCutIn3D";
import { PaperSlideCanvas } from "./ui/PaperSlideTransition";
import { CraftingGridUI } from "./ui/CraftingGridUI";
import { StoryCaptions } from "./ui/StoryCaptions";
import { BeaconIcon } from "./ui/MinecraftPixelIcons";

export const HybridStoryMaster60fps: React.FC<{ withAudio?: boolean }> = ({
  withAudio = true,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const b = STORY_SPEC.beats;

  const showVillageIntro = frame < b.villageIntro.end;
  const showCabinStaging =
    frame >= b.cabinStaging.start && frame < b.cabinStaging.end;
  const showCherryCutIn =
    frame >= b.cherryCutIn.start && frame < b.cherryCutIn.end;
  const showOutro = frame >= b.outroCard.start;

  // Soft cyan-white HDR flash pulse on Beacon ignition inside Beat 5 (1104 + 76 = frame 1180)
  const igniteFrame = b.cherryCutIn.start + 76;
  const igniteFlash =
    frame >= igniteFrame && frame <= igniteFrame + 22
      ? interpolate(
          frame,
          [igniteFrame, igniteFrame + 4, igniteFrame + 22],
          [0, 0.36, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        )
      : 0;

  // Minimal White-Paper Outro Card Slide-Up (frames 1452..1560)
  const outroSpring = spring({
    frame: Math.max(0, frame - b.outroCard.start),
    fps,
    config: { damping: 20, stiffness: 155, mass: 0.9 },
  });
  const outroY = interpolate(outroSpring, [0, 1], [740, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0E17", overflow: "hidden" }}>
      <style>{`
        @font-face {
          font-family: 'LINESeedTH';
          src: url('${staticFile("fonts/LINESeedSansTH_A_Bd.otf")}') format('opentype');
          font-weight: 700;
          font-style: normal;
        }
      `}</style>

      {withAudio && <Audio src={staticFile("audio.m4a")} />}

      {/* BEAT 1: Bare-Bones Sunlit Village -> Villager ECU Bokeh DOF (11.41) */}
      {showVillageIntro && (
        <AbsoluteFill>
          <ThreeCanvas
            width={width}
            height={height}
            shadows
            gl={{ antialias: true, powerPreference: "high-performance" }}
          >
            <VillageRaidIntro3D localFrame={frame} />
          </ThreeCanvas>
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 64%, rgba(8, 12, 22, 0.32) 100%)",
              pointerEvents: "none",
            }}
          />
        </AbsoluteFill>
      )}

      {/* BEAT 4: Dramatic Red-Underlit Reveal -> Deadpan Flat Two-Lantern Cabin Staging (11.40) */}
      {showCabinStaging && (
        <AbsoluteFill>
          <ThreeCanvas
            width={width}
            height={height}
            shadows
            gl={{ antialias: true, powerPreference: "high-performance" }}
          >
            <CabinStaging3D localFrame={frame - b.cabinStaging.start} />
          </ThreeCanvas>
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 60%, rgba(6, 8, 16, 0.36) 100%)",
              pointerEvents: "none",
            }}
          />
        </AbsoluteFill>
      )}

      {/* BEAT 5: Cherry Blossom Starry Night + Zoomify Shallow-DOF Beacon Ignition + Chicken Head-Hop (11.39 + 11.41) */}
      {showCherryCutIn && (
        <AbsoluteFill>
          <ThreeCanvas
            width={width}
            height={height}
            shadows
            gl={{ antialias: true, powerPreference: "high-performance" }}
          >
            <LumibonCutIn3D localFrame={frame - b.cherryCutIn.start} />
          </ThreeCanvas>

          <AbsoluteFill
            style={{
              background:
                "radial-gradient(ellipse at 50% 45%, transparent 56%, rgba(12, 10, 24, 0.4) 100%)",
              pointerEvents: "none",
            }}
          />

          {igniteFlash > 0 && (
            <AbsoluteFill
              style={{
                background:
                  "radial-gradient(circle at 42% 52%, rgba(224,255,255,0.92) 0%, rgba(103,232,249,0.32) 55%, transparent 100%)",
                opacity: igniteFlash,
                pointerEvents: "none",
              }}
            />
          )}
        </AbsoluteFill>
      )}

      {/* BEAT 2 + BEAT 3: White-Canvas Paper Slide + 3x3 Crafting Grid + Animated Wither White-Smoke Tooltip */}
      <PaperSlideCanvas
        slideInFrame={b.paperSlideIn.start}
        wipeOutFrame={b.paperWipeOut.start}
      >
        <CraftingGridUI
          baseFrame={b.craftingUi.start}
          tooltipStartFrame={b.bossTooltip.start}
        />
      </PaperSlideCanvas>

      {/* ADAPTIVE THAI + EN STORY CAPTIONS */}
      <StoryCaptions cues={STORY_SPEC.captions} />

      {/* BEAT 6: Minimal Paper Outro Card */}
      {showOutro && (
        <AbsoluteFill
          style={{
            transform: `translate3d(0, ${outroY}px, 0)`,
            backgroundColor: "#F6F5F0",
            backgroundImage:
              "radial-gradient(rgba(30, 36, 48, 0.08) 1.25px, transparent 1.25px)",
            backgroundSize: "28px 28px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            boxShadow: "0 -24px 56px rgba(10, 14, 24, 0.35)",
            zIndex: 50,
          }}
        >
          <div
            style={{
              padding: 18,
              borderRadius: 18,
              backgroundColor: "#FFFFFF",
              border: "2px solid rgba(15, 23, 42, 0.08)",
              boxShadow: "0 16px 38px rgba(14, 165, 233, 0.16)",
            }}
          >
            <BeaconIcon size={78} glow={1.2} />
          </div>
          <div
            style={{
              fontFamily: "ui-monospace, 'Cascadia Mono', Consolas, monospace",
              fontSize: 28,
              fontWeight: 800,
              color: "#111827",
              letterSpacing: "0.04em",
            }}
          >
            MINECRAFT HYBRID STORY
          </div>
          <div
            style={{
              fontFamily: "'LINESeedTH', 'Noto Sans Thai', sans-serif",
              fontSize: 19,
              fontWeight: 700,
              color: "#4B5563",
              lineHeight: 1.5,
            }}
          >
            3D Skin Layers · Iris &amp; Bokeh DOF · Crafting 3×3 · บอสควันขาว (60fps)
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
