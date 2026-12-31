import React from "react";
import { CraftItemId } from "../../data/storySpec";

// Crisp 16x16 Authentic Minecraft Pixel Art Icons (shapeRendering="crispEdges")
// Scales cleanly to any resolution on Windows & macOS with zero blur.

export const GlassIcon: React.FC<{ size?: number }> = ({ size = 56 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    style={{ display: "block" }}
  >
    {/* Translucent sky-tinted interior */}
    <rect x="1" y="1" width="14" height="14" fill="rgba(186, 234, 255, 0.34)" />
    {/* Crisp outer Minecraft Glass border */}
    <rect x="0" y="0" width="16" height="1" fill="#88B6CE" />
    <rect x="0" y="15" width="16" height="1" fill="#6898B5" />
    <rect x="0" y="0" width="1" height="16" fill="#88B6CE" />
    <rect x="15" y="0" width="1" height="16" fill="#6898B5" />
    {/* Inner highlight rim */}
    <rect x="1" y="1" width="14" height="1" fill="#D4F2FF" />
    <rect x="1" y="1" width="1" height="14" fill="#D4F2FF" />
    <rect x="1" y="14" width="14" height="1" fill="#9BC8DF" />
    <rect x="14" y="1" width="1" height="14" fill="#9BC8DF" />
    {/* Classic diagonal pixel shine streaks */}
    <rect x="3" y="3" width="2" height="1" fill="#FFFFFF" />
    <rect x="2" y="4" width="2" height="1" fill="#FFFFFF" />
    <rect x="2" y="5" width="1" height="2" fill="#E8FAFF" />
    <rect x="5" y="2" width="1" height="1" fill="#FFFFFF" />
    <rect x="11" y="10" width="2" height="1" fill="#FFFFFF" />
    <rect x="10" y="11" width="2" height="1" fill="#E8FAFF" />
    <rect x="12" y="9" width="1" height="1" fill="#FFFFFF" />
    <rect x="7" y="7" width="1" height="1" fill="#E2F7FF" />
    <rect x="8" y="6" width="1" height="1" fill="#FFFFFF" />
  </svg>
);

export const ObsidianIcon: React.FC<{ size?: number }> = ({ size = 56 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    style={{ display: "block" }}
  >
    <rect x="0" y="0" width="16" height="16" fill="#140D24" />
    {/* Dark crystalline facets */}
    <rect x="1" y="1" width="4" height="3" fill="#23163B" />
    <rect x="6" y="0" width="5" height="4" fill="#1C1130" />
    <rect x="11" y="2" width="4" height="4" fill="#2B1C49" />
    <rect x="0" y="5" width="5" height="5" fill="#1D1233" />
    <rect x="5" y="5" width="6" height="5" fill="#2D1D4C" />
    <rect x="11" y="7" width="4" height="5" fill="#180F2B" />
    <rect x="1" y="10" width="5" height="5" fill="#2A1A47" />
    <rect x="6" y="11" width="5" height="4" fill="#1C1130" />
    <rect x="11" y="12" width="4" height="3" fill="#24173D" />
    {/* Iconic purple-violet specular flecks */}
    <rect x="2" y="2" width="2" height="1" fill="#5A398F" />
    <rect x="3" y="3" width="1" height="1" fill="#7D54BD" />
    <rect x="7" y="6" width="2" height="2" fill="#4B2F7A" />
    <rect x="8" y="6" width="1" height="1" fill="#8C62CC" />
    <rect x="12" y="3" width="2" height="1" fill="#623F9C" />
    <rect x="2" y="11" width="2" height="2" fill="#482C75" />
    <rect x="3" y="11" width="1" height="1" fill="#7E57BA" />
    <rect x="12" y="13" width="2" height="1" fill="#57378C" />
    <rect x="9" y="10" width="1" height="2" fill="#5D3B94" />
    {/* Dark cracks / AO */}
    <rect x="5" y="1" width="1" height="14" fill="#0B0614" />
    <rect x="10" y="4" width="1" height="10" fill="#0B0614" />
    <rect x="0" y="9" width="16" height="1" fill="#0D0718" />
    <rect x="0" y="0" width="16" height="1" fill="#2C1D4B" opacity="0.6" />
  </svg>
);

export const NetherStarIcon: React.FC<{
  size?: number;
  glintPhase?: number;
}> = ({ size = 56, glintPhase = 0 }) => {
  const pulse = 0.85 + Math.sin(glintPhase * 3.5) * 0.15;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      style={{
        display: "block",
        filter: `drop-shadow(0 0 ${4 * pulse}px rgba(178, 245, 255, 0.85))`,
      }}
    >
      {/* Outer lavender-slate star silhouette */}
      <rect x="7" y="0" width="2" height="16" fill="#9A8AC4" />
      <rect x="0" y="7" width="16" height="2" fill="#9A8AC4" />
      <rect x="6" y="2" width="4" height="12" fill="#C4BCE2" />
      <rect x="2" y="6" width="12" height="4" fill="#C4BCE2" />
      {/* Diagonal star rays */}
      <rect x="3" y="3" width="2" height="2" fill="#B5A8DB" />
      <rect x="11" y="3" width="2" height="2" fill="#B5A8DB" />
      <rect x="3" y="11" width="2" height="2" fill="#B5A8DB" />
      <rect x="11" y="11" width="2" height="2" fill="#B5A8DB" />
      <rect x="4" y="4" width="8" height="8" fill="#DCD8F4" />
      {/* Inner radiant warm-white + cyan-gold core */}
      <rect x="7" y="1" width="2" height="14" fill="#F2F0FF" />
      <rect x="1" y="7" width="14" height="2" fill="#F2F0FF" />
      <rect x="5" y="5" width="6" height="6" fill="#FFFDF2" />
      <rect x="6" y="6" width="4" height="4" fill="#FFFFFF" />
      {/* Subtle enchantment cyan-magenta glint pixels */}
      <rect x="7" y="7" width="2" height="2" fill="#FFF7C2" />
      <rect
        x="5"
        y="4"
        width="1"
        height="1"
        fill="#A5F3FC"
        opacity={pulse}
      />
      <rect
        x="10"
        y="11"
        width="1"
        height="1"
        fill="#E879F9"
        opacity={pulse}
      />
    </svg>
  );
};

export const BeaconIcon: React.FC<{ size?: number; glow?: number }> = ({
  size = 64,
  glow = 1,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    style={{
      display: "block",
      filter: `drop-shadow(0 0 ${8 * glow}px rgba(92, 236, 230, ${0.75 * glow}))`,
    }}
  >
    {/* Outer Glass Case */}
    <rect x="1" y="1" width="14" height="14" fill="rgba(165, 243, 252, 0.35)" />
    <rect x="0" y="0" width="16" height="1" fill="#8CD7E8" />
    <rect x="0" y="15" width="16" height="1" fill="#5D9DB0" />
    <rect x="0" y="0" width="1" height="16" fill="#8CD7E8" />
    <rect x="15" y="0" width="1" height="16" fill="#5D9DB0" />
    <rect x="1" y="1" width="14" height="1" fill="#DDF9FF" />
    <rect x="1" y="1" width="1" height="14" fill="#DDF9FF" />
    {/* Obsidian Base Slab inside */}
    <rect x="2" y="12" width="12" height="3" fill="#1C1130" />
    <rect x="3" y="13" width="3" height="1" fill="#4E3180" />
    <rect x="9" y="13" width="4" height="1" fill="#3B2463" />
    <rect x="2" y="11" width="12" height="1" fill="#2E1C4D" />
    {/* Luminous Cyan Nether Star Crystal Core */}
    <rect x="3" y="3" width="10" height="8" fill="#2DD4BF" />
    <rect x="4" y="4" width="8" height="6" fill="#67E8F9" />
    <rect x="5" y="5" width="6" height="4" fill="#CCFBF1" />
    <rect x="6" y="6" width="4" height="2" fill="#FFFFFF" />
    {/* Specular glass diagonal highlights */}
    <rect x="2" y="2" width="2" height="1" fill="#FFFFFF" />
    <rect x="2" y="3" width="1" height="2" fill="#FFFFFF" />
    <rect x="12" y="9" width="2" height="1" fill="#E0F9FF" />
  </svg>
);

export const DiamondSwordIcon: React.FC<{ size?: number }> = ({
  size = 44,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    style={{ display: "block" }}
  >
    {/* Blade */}
    <rect x="12" y="1" width="3" height="3" fill="#67E8F9" />
    <rect x="13" y="1" width="2" height="2" fill="#E0FFFF" />
    <rect x="10" y="3" width="3" height="3" fill="#22D3EE" />
    <rect x="11" y="3" width="2" height="2" fill="#A5F3FC" />
    <rect x="8" y="5" width="3" height="3" fill="#06B6D4" />
    <rect x="9" y="5" width="2" height="2" fill="#67E8F9" />
    <rect x="6" y="7" width="3" height="3" fill="#0891B2" />
    <rect x="7" y="7" width="2" height="2" fill="#22D3EE" />
    {/* Guard */}
    <rect x="3" y="8" width="2" height="2" fill="#0E7490" />
    <rect x="5" y="10" width="2" height="2" fill="#0E7490" />
    <rect x="4" y="9" width="2" height="2" fill="#155E75" />
    <rect x="6" y="11" width="2" height="2" fill="#155E75" />
    {/* Hilt & Pommel */}
    <rect x="3" y="11" width="2" height="2" fill="#78350F" />
    <rect x="2" y="12" width="2" height="2" fill="#92400E" />
    <rect x="1" y="13" width="2" height="2" fill="#0E7490" />
  </svg>
);

export const MinecraftCursor: React.FC<{ size?: number }> = ({ size = 34 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    style={{
      display: "block",
      filter: "drop-shadow(0 3px 4px rgba(0,0,0,0.35))",
    }}
  >
    <path
      d="M1 1 H2 V2 H3 V3 H4 V4 H5 V5 H6 V6 H7 V7 H8 V8 H9 V9 H10 V10 H7 V12 H8 V14 H6 V12 H5 V10 H3 V11 H1 Z"
      fill="#FFFFFF"
      stroke="#111111"
      strokeWidth="1.2"
    />
  </svg>
);

export const CraftItemSprite: React.FC<{
  id: CraftItemId;
  size?: number;
  glintPhase?: number;
}> = ({ id, size = 56, glintPhase = 0 }) => {
  if (!id) return null;
  switch (id) {
    case "glass":
      return <GlassIcon size={size} />;
    case "obsidian":
      return <ObsidianIcon size={size} />;
    case "nether_star":
      return <NetherStarIcon size={size} glintPhase={glintPhase} />;
    case "beacon":
      return <BeaconIcon size={size} glow={1} />;
    default:
      return null;
  }
};
