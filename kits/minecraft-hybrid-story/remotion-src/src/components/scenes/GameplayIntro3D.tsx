import React, { useEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { interpolate } from "remotion";
import { getUltraTextures, tilePBR } from "../../textures/ultraTextures";
import {
  UltraBloomComposer,
  UltraMinecraftLantern,
  UltraSkyAndAtmosphere,
} from "../UltraShaderPipeline";
import { LushGrassClump, VoxelFlower } from "../vfx/MinecraftVFX";
import {
  BeaconPyramid3D,
  LumibonHero3D,
  MinecraftCraftingTable3D,
} from "./HybridProps3D";

// Simple Voxel Oak Tree for atmospheric Overworld framing
const VoxelOakTree: React.FC<{ position: [number, number, number]; scale?: number }> = ({
  position,
  scale = 1,
}) => {
  const tex = getUltraTextures();
  const logMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: tex.oakLog.map,
        bumpMap: tex.oakLog.bumpMap,
        bumpScale: 0.03,
        roughness: 0.85,
      }),
    [tex]
  );
  const leafMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#4D8E46", roughness: 0.86 }),
    [tex]
  );
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 2.0, 0]} material={logMat} castShadow receiveShadow>
        <boxGeometry args={[0.95, 4.0, 0.95]} />
      </mesh>
      <mesh position={[0, 4.4, 0]} material={leafMat} castShadow receiveShadow>
        <boxGeometry args={[3.6, 1.8, 3.6]} />
      </mesh>
      <mesh position={[0, 5.7, 0]} material={leafMat} castShadow receiveShadow>
        <boxGeometry args={[2.2, 1.2, 2.2]} />
      </mesh>
    </group>
  );
};

// Beat 1: Atmospheric Minecraft Overworld Intro (BSL Shader + Unlit Iron Pyramid + Hero at Crafting Table)
export const GameplayIntro3D: React.FC<{ localFrame: number }> = ({
  localFrame,
}) => {
  const { camera } = useThree();
  const tex = getUltraTextures();
  const phase = localFrame / 60;

  const grassGround = useMemo(() => tilePBR(tex.grassTop, 28, 28, "hgrass"), [tex]);
  const pathTile = useMemo(() => tilePBR(tex.cobblestone, 2, 12, "hpath"), [tex]);

  // Smooth cinematic camera push-in: establishing world -> focusing onto Hero & Crafting Table!
  const t = interpolate(localFrame, [0, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ease = 1 - Math.pow(1 - t, 2.4);

  useEffect(() => {
    const camX = interpolate(ease, [0, 1], [4.4, 1.65]);
    const camY = interpolate(ease, [0, 1], [3.35, 1.82]);
    const camZ = interpolate(ease, [0, 1], [8.8, 3.75]);
    const lookX = interpolate(ease, [0, 1], [0.2, 0.45]);
    const lookY = interpolate(ease, [0, 1], [1.6, 1.02]);
    const lookZ = interpolate(ease, [0, 1], [-2.5, 0.15]);

    camera.position.set(camX, camY, camZ);
    camera.lookAt(lookX, lookY, lookZ);
    if ("fov" in camera) {
      (camera as THREE.PerspectiveCamera).fov = interpolate(ease, [0, 1], [48, 38]);
      (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
    }
  }, [camera, ease]);

  const walkAmt = interpolate(localFrame, [0, 110], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heroZ = interpolate(localFrame, [0, 110], [2.6, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <UltraSkyAndAtmosphere
        skyMode="sunrise_gold"
        phase={phase}
        showFireflies
        showGodrays
      />

      {/* BSL Golden Twilight Lighting */}
      <hemisphereLight args={["#B8D4FF", "#4E3826", 0.82]} />
      <directionalLight
        position={[12, 16, -10]}
        intensity={1.95}
        color="#FFD699"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
      />
      <directionalLight position={[-10, 6, 8]} intensity={0.65} color="#7CB8FF" />

      {/* Ground Terrain */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[56, 56]} />
        <meshStandardMaterial
          map={grassGround.map}
          bumpMap={grassGround.bumpMap}
          bumpScale={0.04}
          roughness={0.88}
        />
      </mesh>

      {/* Cobblestone Path leading toward Iron Pyramid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, -2.5]} receiveShadow>
        <planeGeometry args={[2.6, 15]} />
        <meshStandardMaterial
          map={pathTile.map}
          bumpMap={pathTile.bumpMap}
          bumpScale={0.04}
          roughness={0.82}
        />
      </mesh>

      {/* Reflective Pond on Left */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-6.4, 0.03, -1.8]} receiveShadow>
        <planeGeometry args={[6.4, 8.2]} />
        <meshPhysicalMaterial
          color="#2B6E8C"
          normalMap={tex.waterNormal}
          roughness={0.09}
          metalness={0.12}
          clearcoat={1.0}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* Unlit Iron Pyramid Altar waiting for the Beacon in Background */}
      <BeaconPyramid3D
        position={[0, 0, -6.5]}
        beamPower={0}
        phase={phase}
        showBeaconBlock={false}
      />

      {/* Crafting Table right beside Hero */}
      <MinecraftCraftingTable3D position={[0.75, 0, 0.1]} rotationY={-0.18} />

      {/* Hero Walking Up & Inspecting the Crafting Table */}
      <LumibonHero3D
        position={[-0.45, 0, heroZ]}
        rotation={[0, 2.55, 0]}
        walkPhase={walkAmt > 0.02 ? phase * 7.5 * walkAmt : 0}
        headPitch={0.22 + Math.sin(phase * 2.2) * 0.04}
        headYaw={-0.25}
        rightArmRot={[-0.78, 0.18, 0.12]}
        rightElbowBend={-0.35}
        leftArmRot={[-0.18, 0, -0.1]}
        capeWave={phase * 2.6}
      />

      {/* Warm Amber HDR Lanterns flanking the path (calibrated intensity to prevent whiteout) */}
      <UltraMinecraftLantern position={[-3.2, 0, -3.2]} lightIntensity={4.2} />
      <UltraMinecraftLantern position={[3.2, 0, -3.2]} lightIntensity={4.2} />
      <UltraMinecraftLantern position={[2.8, 0, 1.4]} lightIntensity={3.6} />

      {/* Oak Trees framing the clearing */}
      <VoxelOakTree position={[-7.8, 0, -7.2]} scale={1.15} />
      <VoxelOakTree position={[7.4, 0, -6.4]} scale={1.05} />
      <VoxelOakTree position={[-4.5, 0, -11.5]} scale={1.25} />
      <VoxelOakTree position={[5.2, 0, -12.0]} scale={1.15} />

      {/* Alpha-Cutout Minecraft Foliage & Flowers */}
      {[
        [-2.4, 0, 1.8],
        [-1.9, 0, 0.6],
        [2.6, 0, 1.4],
        [3.1, 0, -0.8],
        [-3.2, 0, -4.4],
        [3.4, 0, -4.2],
        [1.8, 0, 2.5],
        [-2.8, 0, 2.9],
      ].map(([gx, gy, gz], i) => (
        <LushGrassClump
          key={`g-${i}`}
          position={[gx, gy, gz]}
          scale={0.95 + (i % 3) * 0.14}
          rotationY={i * 0.7}
        />
      ))}
      <VoxelFlower type="poppy" position={[-1.7, 0, 1.6]} />
      <VoxelFlower type="daisy" position={[2.3, 0, 0.2]} />
      <VoxelFlower type="poppy" position={[3.0, 0, -2.1]} />
      <VoxelFlower type="sunflower" position={[-3.6, 0, -5.8]} rotationY={0.4} />

      <UltraBloomComposer skyMode="sunset_silhouette" />
    </>
  );
};
