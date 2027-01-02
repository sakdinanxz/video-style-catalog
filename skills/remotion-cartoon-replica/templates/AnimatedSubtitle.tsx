import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import captions from "../data/captions.json";

interface CaptionLine {
  start: number;
  end: number;
  text: string;
  highlight?: string;
}

const DEFAULT_HIGHLIGHTS = [
  "โจรบุกปล้นร้าน",
  "กล้วยหอม",
  "จำเสียงได้ทันที",
  "โกยขนม",
  "หน้าตาเฉย!",
  "สแกนบาร์โค้ด",
  "รองเท้าแตะ",
  "ที่บ้าน!",
  "สองถุง",
  "โทรฟ้องแม่",
  "ถอดหน้ากาก",
  "อย่าฟ้องแม่นะ!",
  "หลักฐานขนม",
  "กวาดบ้านหนึ่งเดือน!",
  "แอบขำ",
];

function renderHighlightedText(text: string, customHighlight?: string): React.ReactNode {
  const target = customHighlight || DEFAULT_HIGHLIGHTS.find((kw) => text.includes(kw));
  if (!target) return text;
  const idx = text.indexOf(target);
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <span style={{ color: "#FFD426" }}>{target}</span>
      {text.slice(idx + target.length)}
    </>
  );
}

/**
 * remotion-cartoon-replica v2.5 — Bold Mobile-First Animated Subtitles
 * 70px heavy stroke (18px #111318), vivid gold keyword highlight,
 * positioned at top 73% (clears faces/torsos & clears TikTok/Shorts bottom UI).
 */
export const AnimatedSubtitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const active = (captions as CaptionLine[]).find(
    (c) => currentSec >= c.start && currentSec < c.end
  );

  if (!active) return null;

  const localFrame = Math.max(0, Math.round((currentSec - active.start) * fps));
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 15, stiffness: 300, mass: 0.55 },
  });

  const scale = interpolate(enter, [0, 1], [0.84, 1.0]);
  const translateY = interpolate(enter, [0, 1], [14, 0]);
  const opacity = interpolate(localFrame, [0, 3], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: "73%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        paddingLeft: 44,
        paddingRight: 44,
        pointerEvents: "none",
        zIndex: 90,
      }}
    >
      <div
        style={{
          fontFamily: "'LINESeedSansTH', 'Noto Sans Thai', sans-serif",
          fontWeight: 800,
          fontSize: 70,
          lineHeight: 1.18,
          textAlign: "center",
          color: "#FFFFFF",
          WebkitTextStroke: "18px #111318",
          paintOrder: "stroke fill",
          textShadow: "0px 7px 16px rgba(0, 0, 0, 0.78)",
          transform: `translateY(${translateY}px) scale(${scale})`,
          opacity,
          letterSpacing: "-0.01em",
        }}
      >
        {renderHighlightedText(active.text, active.highlight)}
      </div>
    </div>
  );
};
