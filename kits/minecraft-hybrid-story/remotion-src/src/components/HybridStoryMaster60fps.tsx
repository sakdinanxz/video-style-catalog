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
import { GameplayIntro3D } from "./scenes/GameplayIntro3D";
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

  const showGameplay3D = frame < b.gameplayIntro.end;
  const showLumibon3D = frame >= b.lumibonCutIn.start && frame < b.lumibonCutIn.end;
  const showOutro = frame >= b.outroCard.start;

  // White flash bloom pulse right at Beacon ignition inside Beat 4 (828 + 78 = frame 906)
  const igniteFrame = b.lumibonCutIn.start + 78;
  const igniteFlash =
    frame >= igniteFrame && frame <= igniteFrame + 22
      ? interpolate(frame, [igniteFrame, igniteFrame + 4, igniteFrame + 22], [0, 0.42, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Clean Minimal White-Paper Outro Card Slide-Up (frames 1092..1200)
  const outroSpring = spring({
    frame: Math.max(0, frame - b.outroCard.start),
    fps,
    config: { damping: 20, stiffness: 155, mass: 0.9 },
  });
  const outroY = interpolate(outroSpring, [0, 1], [740, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0E17", overflow: "hidden" }}>
      {/* Bundled LINE Seed Sans TH Bold Font (identical on Windows & macOS!) */}
      <style>{`
        @font-face {
          font-family: 'LINESeedTH';
          src: url('${staticFile("fonts/LINESeedSansTH_A_Bd.otf")}') format('opentype');
          font-weight: 700;
          font-style: normal;
        }
      `}</style>

      {withAudio && <Audio src={staticFile("audio.m4a")} />}

      {/* BEAT 1: BSL Ultra-Shader Minecraft Gameplay / World Intro (0.00s - 4.50s) */}
      {showGameplay3D && (
        <AbsoluteFill>
          <ThreeCanvas
            width={width}
            height={height}
            shadows
            gl={{ antialias: true, powerPreference: "high-performance" }}
          >
            <GameplayIntro3D localFrame={frame} />
          </ThreeCanvas>
          {/* Subtle cinema edge vignette */}
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 58%, rgba(8, 10, 18, 0.44) 100%)",
              pointerEvents: "none",
            }}
          />
        </AbsoluteFill>
      )}

      {/* BEAT 4: High-HDR 3D Character Cut-In (@lumibon Style, 13.80s - 18.50s) */}
      {showLumibon3D && (
        <AbsoluteFill>
          <ThreeCanvas
            width={width}
            height={height}
            shadows
            gl={{ antialias: true, powerPreference: "high-performance" }}
          >
            <LumibonCutIn3D localFrame={frame - b.lumibonCutIn.start} />
          </ThreeCanvas>

          {/* Subtle warm-violet cinematic bloom vignette */}
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(ellipse at 50% 45%, transparent 52%, rgba(18, 8, 28, 0.48) 100%)",
              pointerEvents: "none",
            }}
          />

          {/* Soft cyan-white HDR flash pulse on Beacon ignition */}
          {igniteFlash > 0 && (
            <AbsoluteFill
              style={{
                background:
                  "radial-gradient(circle at 46% 52%, rgba(224,255,255,0.95) 0%, rgba(103,232,249,0.35) 55%, transparent 100%)",
                opacity: igniteFlash,
                pointerEvents: "none",
              }}
            />
          )}

          {/* Minimal Top-Left @lumibon HDR Style Tag */}
          <div
            style={{
              position: "absolute",
              top: 26,
              left: 36,
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(15, 10, 26, 0.52)",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              backdropFilter: "blur(8px)",
              padding: "5px 13px",
              borderRadius: 999,
              fontFamily: "ui-monospace, Consolas, monospace",
              fontSize: 12,
              fontWeight: 700,
              color: "#FFE39C",
              letterSpacing: "0.08em",
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: "#5CECE6",
                boxShadow: "0 0 8px #5CECE6",
              }}
            />
            HDR 3D CUT-IN · BEACON ACTIVE
          </div>
        </AbsoluteFill>
      )}

      {/* BEAT 2 + BEAT 3: White-Canvas Paper Slide + 3x3 Crafting Grid + Animated Boss-Death Tooltip */}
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

      {/* BEAT 5: Crisp Minimal Paper Outro Card (18.20s - 20.00s) */}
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
            gap: 18,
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
            <BeaconIcon size={80} glow={1.2} />
          </div>
          <div
            style={{
              fontFamily: "ui-monospace, 'Cascadia Mono', Consolas, monospace",
              fontSize: 30,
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
              fontSize: 20,
              fontWeight: 700,
              color: "#4B5563",
              lineHeight: 1.5,
            }}
          >
            Crafting 3×3 · Tooltip บอสตายควันขาว · HDR 3D Cut-In (60fps)
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
