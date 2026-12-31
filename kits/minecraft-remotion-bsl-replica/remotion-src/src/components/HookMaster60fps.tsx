import React, { useEffect, useMemo } from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { getUltraTextures, tilePBR } from "../textures/ultraTextures";
import { UltraBloomComposer, UltraMinecraftLantern, UltraSkyAndAtmosphere } from "./UltraShaderPipeline";
import {
  AdultZombie,
  ArticulatedChickenJockey,
  ArticulatedSteve,
} from "./characters/ArticulatedRigs";
import { FloatingItem, NightMob } from "./characters/MinecraftCharacters";
import { MinecraftCabin, WoodenDockSet } from "./sets/MinecraftSets";
import { DustPuffTrail, LushGrassClump, VoxelFlower } from "./vfx/MinecraftVFX";

const HookCamera: React.FC<{
  pos: [number, number, number];
  lookAt: [number, number, number];
  fov: number;
}> = ({ pos, lookAt, fov }) => {
  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(pos[0], pos[1], pos[2]);
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
  }, [camera, pos[0], pos[1], pos[2], lookAt[0], lookAt[1], lookAt[2], fov]);
  return null;
};

// Reusable Lush Meadow Ridge for H1A & H1B (Moon + Poppies + Sunflower + Grass Blades!)
const HookMeadowRidgeSet: React.FC<{ silhouette: boolean }> = ({ silhouette }) => {
  const tex = getUltraTextures();
  const grassPBR = tilePBR(tex.grassTop, 18, 8, "h_meadow_g");
  return (
    <group>
      {/* Giant Pixelated Square Moon */}
      <mesh position={[0, 3.35, -8.5]}>
        <planeGeometry args={[8.5, 8.5]} />
        <meshStandardMaterial
          map={tex.moon}
          emissive="#C4D0E4"
          emissiveMap={tex.moon}
          emissiveIntensity={0.62}
        />
      </mesh>
      {[
        [-6.6, 5.0, -9],
        [6.8, 1.15, -9],
        [5.6, 4.7, -9],
      ].map(([sx, sy, sz], i) => (
        <mesh key={i} position={[sx, sy, sz]}>
          <boxGeometry args={[0.1, 0.1, 0.05]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={2.0} toneMapped={false} />
        </mesh>
      ))}
      {/* Ground Strip */}
      <mesh position={[0, -0.95, 0]} receiveShadow={!silhouette}>
        <boxGeometry args={[32, 1.9, 9]} />
        {silhouette ? (
          <meshBasicMaterial color="#111A10" />
        ) : (
          <meshStandardMaterial map={grassPBR.map} bumpMap={grassPBR.bumpMap} bumpScale={0.05} roughness={0.85} />
        )}
      </mesh>
      {/* Translucent Lush Grass & Poppies along the ridge */}
      {!silhouette && (
        <>
          {[-4.8, -3.5, -2.1, -0.8, 0.6, 2.0, 3.1, 4.6].map((gx, i) => (
            <LushGrassClump
              key={i}
              position={[gx, 0, 1.3 + (i % 2) * 0.4]}
              scale={0.78}
              height={0.65}
              rotationY={i * 0.7}
              tint="#7CC276"
            />
          ))}
          {[-3.2, -1.4, 1.2, 2.6].map((px, i) => (
            <VoxelFlower key={i} type="poppy" position={[px, 0, 1.55]} scale={0.78} rotationY={i * 0.6} />
          ))}
          {/* Iconic Yellow Sunflower on Right (exact match to t=02.50s) */}
          <VoxelFlower type="sunflower" position={[4.1, 0, 0.4]} scale={1.08} />
        </>
      )}
    </group>
  );
};

// Reusable Upgraded Cabin Path Set with AUTHENTIC Alpha-Cutout Lush Tall Grass (fixes solid-block grass!)
const HookCabinPathSet: React.FC<{ brightRoof?: boolean }> = ({ brightRoof = true }) => {
  const tex = getUltraTextures();
  const grassPBR = tilePBR(tex.grassTop, 28, 30, "h_path_g");
  const dirtPBR = tilePBR(tex.dirtPath, 4, 18, "h_path_d");
  const dockPBR = tilePBR(tex.oakPlanks, 3, 4, "h_path_dk");
  const shrinePBR = tilePBR(tex.mossyStoneBrick, 2, 3, "h_path_sh");

  const grassPositions = useMemo(() => {
    const arr: [number, number, number, number, number][] = [];
    for (let gz = -5.5; gz <= 10.5; gz += 0.95) {
      for (const side of [-1, 1]) {
        for (let row = 0; row < 3; row++) {
          const x = side * (2.35 + row * 0.75 + Math.sin(gz * 3.1 + row) * 0.2);
          const h = 1.05 + ((Math.abs(Math.floor(gz * 5)) + row) % 3) * 0.25;
          arr.push([x, 0, gz + row * 0.25, h, (gz + row) * 0.9]);
        }
      }
    }
    return arr;
  }, []);

  return (
    <group>
      <mesh position={[0, -0.5, 0]} receiveShadow>
        <boxGeometry args={[42, 1, 46]} />
        <meshStandardMaterial map={grassPBR.map} bumpMap={grassPBR.bumpMap} bumpScale={0.05} roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.02, 2]} receiveShadow>
        <boxGeometry args={[4.2, 0.08, 22]} />
        <meshStandardMaterial map={dirtPBR.map} bumpMap={dirtPBR.bumpMap} bumpScale={0.045} roughness={0.9} />
      </mesh>
      <MinecraftCabin position={[-5.9, 0, 2.5]} rotation={[0, 0.22, 0]} />
      {brightRoof && <pointLight position={[-4.5, 5.5, 6.0]} color="#94BAEE" intensity={8} distance={16} />}
      {/* Mossy Shrine on Right */}
      <group position={[4.5, 0, -5.5]}>
        <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.6, 3.0, 2.6]} />
          <meshStandardMaterial map={shrinePBR.map} bumpMap={shrinePBR.bumpMap} bumpScale={0.06} roughness={0.8} />
        </mesh>
        <mesh position={[0, 3.4, -0.2]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 0.8, 2.2]} />
          <meshStandardMaterial map={shrinePBR.map} bumpMap={shrinePBR.bumpMap} bumpScale={0.06} roughness={0.8} />
        </mesh>
      </group>
      {/* Dense Authentic Alpha-Cutout Minecraft Tall Grass Clumps! */}
      {grassPositions.map(([x, y, z, h, rot], i) => (
        <LushGrassClump key={i} position={[x, y, z]} scale={1.1} height={h} rotationY={rot} tint="#7EB894" />
      ))}
      {/* Wildflowers along path edges */}
      {[
        [-2.3, 6.5, "poppy"],
        [2.3, 5.8, "daisy"],
        [-2.4, 2.0, "daisy"],
        [2.5, 3.2, "poppy"],
      ].map(([fx, fz, t], i) => (
        <VoxelFlower key={i} type={t as "poppy" | "daisy"} position={[fx as number, 0, fz as number]} scale={0.85} />
      ))}
      {/* Reflective BSL Lake + Wooden Dock */}
      <mesh position={[0, 0.05, -13.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[36, 13]} />
        <meshPhysicalMaterial
          color="#285F96"
          roughness={0.08}
          metalness={0.22}
          clearcoat={1.0}
          normalMap={tex.waterNormal}
          normalScale={new THREE.Vector2(0.45, 0.45)}
          transparent
          opacity={0.88}
        />
      </mesh>
      <mesh position={[0, 0.16, -9.2]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 0.24, 4.2]} />
        <meshStandardMaterial map={dockPBR.map} bumpMap={dockPBR.bumpMap} bumpScale={0.05} roughness={0.8} />
      </mesh>
      <mesh position={[-1.4, 1.4, -10.5]} castShadow>
        <boxGeometry args={[0.24, 2.6, 0.24]} />
        <meshStandardMaterial map={tex.oakLog.map} roughness={0.85} />
      </mesh>
      <UltraMinecraftLantern position={[-1.0, 2.1, -10.5]} scale={0.8} lightIntensity={10} />
      {[-9, -6, 7, 10, 13].map((tx, i) => (
        <group key={i} position={[tx, 0, -17 - (i % 2) * 3]}>
          <mesh position={[0, 2, 0]} castShadow>
            <boxGeometry args={[0.9, 4, 0.9]} />
            <meshStandardMaterial map={tex.oakLog.map} roughness={0.88} />
          </mesh>
          <mesh position={[0, 4.8, 0]} castShadow>
            <boxGeometry args={[3.2, 3.6, 3.2]} />
            <meshStandardMaterial color="#345B4C" roughness={0.85} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// Dedicated Fence Corner Set for H7 (t=09.95–12.00s: Oak Fence Pen overlooking Wooden Dock + Steve!)
const HookFenceCornerSet: React.FC = () => {
  const tex = getUltraTextures();
  const grassPBR = tilePBR(tex.grassTop, 18, 18, "h_fen_g");
  const dockPBR = tilePBR(tex.oakPlanks, 5, 4, "h_fen_dk");
  return (
    <group>
      <mesh position={[0, -0.5, 2]} receiveShadow>
        <boxGeometry args={[28, 1, 14]} />
        <meshStandardMaterial map={grassPBR.map} bumpMap={grassPBR.bumpMap} bumpScale={0.05} roughness={0.86} />
      </mesh>
      {/* Lake & Wooden Dock right behind the oak fence! */}
      <mesh position={[0, -0.1, -8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[32, 16]} />
        <meshPhysicalMaterial
          color="#285F96"
          roughness={0.08}
          metalness={0.22}
          clearcoat={1.0}
          normalMap={tex.waterNormal}
          normalScale={new THREE.Vector2(0.45, 0.45)}
        />
      </mesh>
      <mesh position={[2.2, 0.08, -3.2]} castShadow receiveShadow>
        <boxGeometry args={[4.4, 0.25, 6.2]} />
        <meshStandardMaterial map={dockPBR.map} bumpMap={dockPBR.bumpMap} bumpScale={0.05} roughness={0.8} />
      </mesh>
      {/* Chunky Tall Oak Fence Posts & Rails spanning midground (exact match to t=11.00s) */}
      {[-3.2, -1.6, 0.0, 1.6, 3.2].map((fx, i) => (
        <mesh key={i} position={[fx, 1.25, -0.55]} castShadow receiveShadow>
          <boxGeometry args={[0.36, 2.5, 0.36]} />
          <meshStandardMaterial map={tex.oakPlanks.map} bumpMap={tex.oakPlanks.bumpMap} bumpScale={0.05} roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, 2.05, -0.55]} castShadow>
        <boxGeometry args={[7.4, 0.24, 0.18]} />
        <meshStandardMaterial map={tex.oakPlanks.map} roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.28, -0.55]} castShadow>
        <boxGeometry args={[7.4, 0.24, 0.18]} />
        <meshStandardMaterial map={tex.oakPlanks.map} roughness={0.8} />
      </mesh>
      {/* Foreground Grass & Scattered Green Seeds */}
      <LushGrassClump position={[-2.2, 0, 1.1]} scale={0.95} height={0.9} tint="#78B884" />
      <LushGrassClump position={[2.1, 0, 1.0]} scale={0.95} height={0.85} tint="#78B884" />
      <FloatingItem type="seeds" position={[-0.25, 0.08, 1.05]} scale={1.35} />
    </group>
  );
};

// ============================================================================
// MAIN 60FPS HOOK SCENE CHOREOGRAPHER (00:00.00 – 00:12.00 = 720 FRAMES!)
// ============================================================================
const HookScene60fps: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps; // Exact seconds (0.00 .. 12.00 at 60fps!)
  const runPhase = t * 13.5;

  // Determine exact micro-shot from hook_forensics_24f.jpg:
  // H1A: 0.00 - 2.15  | H1B: 2.15 - 3.95 | H2: 3.95 - 4.95 | H3: 4.95 - 6.45
  // H4:  6.45 - 7.45  | H5_OTS: 7.45 - 8.95 | H6_TOSS: 8.95 - 9.95 | H7_FENCE: 9.95 - 12.00
  const isH1A = t < 2.15;
  const isH1B = t >= 2.15 && t < 3.95;
  const isH2 = t >= 3.95 && t < 4.95;
  const isH3 = t >= 4.95 && t < 6.45;
  const isH4 = t >= 6.45 && t < 7.45;
  const isH5 = t >= 7.45 && t < 8.95;
  const isH6 = t >= 8.95 && t < 9.95;
  const isH7 = t >= 9.95;

  const skyMode = isH1A || isH1B ? "night_moon" : "night_blue";

  // Shot-specific Camera & Actor Choreography
  let camPos: [number, number, number] = [0, 1.8, 9.2];
  let camLook: [number, number, number] = [0, 2.0, 0];
  let fov = 38;

  if (isH1A) {
    const pullBack = interpolate(t, [1.5, 2.15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    camPos = [0, 1.75, interpolate(pullBack, [0, 1], [8.8, 10.6])];
    camLook = [0, 2.05, 0];
    fov = 38;
  } else if (isH1B) {
    const zoomIn = interpolate(t, [2.15, 3.95], [0, 1], { easing: Easing.out(Easing.cubic) });
    camPos = [interpolate(zoomIn, [0, 1], [0.2, -0.3]), 1.65, interpolate(zoomIn, [0, 1], [11.2, 8.6])];
    camLook = [interpolate(zoomIn, [0, 1], [-0.4, 0.2]), 1.65, 0];
    fov = 40;
  } else if (isH2) {
    const bobY = Math.sin(t * 24) * 0.06;
    camPos = [0, 1.58 + bobY, 5.95];
    camLook = [0, 1.32, 0];
    fov = 42;
  } else if (isH3) {
    const p = interpolate(t, [4.95, 6.45], [0, 1], { easing: Easing.inOut(Easing.cubic) });
    camPos = [0, interpolate(p, [0, 1], [7.2, 2.8]), interpolate(p, [0, 1], [12.5, 1.8])];
    camLook = [0, interpolate(p, [0, 1], [1.0, 1.1]), interpolate(p, [0, 1], [-5.0, -10.0])];
    fov = 45;
  } else if (isH4) {
    camPos = [0.2, 1.85, 6.5];
    camLook = [0.2, 1.35, 0];
    fov = 40;
  } else if (isH5) {
    // Steve Over-the-Shoulder POV looking back down dock toward Chicken Jockey & Cabin!
    camPos = [0.35, 1.75, 4.45];
    camLook = [0.05, 1.25, -1.0];
    fov = 42;
  } else if (isH6) {
    camPos = [0.1, 1.9, 6.8];
    camLook = [0.1, 1.45, 0];
    fov = 41;
  } else if (isH7) {
    camPos = [0.25, 1.82, 4.85];
    camLook = [0.05, 1.15, -0.5];
    fov = 42;
  }

  // Dynamic Actor Builders per Micro-Shot
  const renderShotContent = () => {
    // --- H1A (00:00.00 - 00:02.15): Iconic Bent-Knee Silhouette + Spin Reveal ---
    if (isH1A) {
      const swordRaise = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 14, stiffness: 120 } });
      const spinT = interpolate(t, [1.55, 2.15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const rotY = interpolate(spinT, [0, 1], [Math.PI / 2 - 0.12, 0.35]);
      return (
        <>
          <HookMeadowRidgeSet silhouette />
          <ArticulatedChickenJockey
            position={[0.1, 0.26, 0.55]}
            rotation={[0, rotY, 0]}
            scale={1.98}
            silhouette
            runPhase={runPhase}
            bodyPitch={interpolate(spinT, [0, 1], [-0.42, -0.1])}
            neckPitch={0.32}
            wingSpread={0.35}
            wingSweepBack={0.82}
            zombieTorsoPitch={0.28}
            rightArmRot={[interpolate(swordRaise, [0, 1], [0.75, 1.45]), 0, -0.22]}
            rightElbowBend={-0.35}
            swordRot={[-2.25, 0, 0]}
            heldItem="sword"
          />
          {t > 1.7 && (
            <NightMob
              type="skeleton"
              position={[interpolate(t, [1.7, 2.15], [-5.8, -4.5]), 0, -0.4]}
              rotation={[0, 1.15, 0]}
              scale={1.0}
              silhouette
              phase={runPhase}
            />
          )}
        </>
      );
    }

    // --- H1B (00:02.15 - 00:03.95): Full-Color Reveal + Whole Mob Squad Push-Off! ---
    if (isH1B) {
      const pushT = interpolate(t, [2.7, 3.85], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
      const jockeyX = interpolate(pushT, [0, 1], [0.85, 2.35]);
      const swordThrust = spring({ frame: Math.max(0, Math.round((t - 3.15) * fps)), fps, config: { damping: 12, stiffness: 150 } });
      return (
        <>
          <HookMeadowRidgeSet silhouette={false} />
          {/* Proper Proportioned Full Mob Squad lined up behind Chicken Jockey leaning & pushing! */}
          <AdultZombie
            position={[-3.7 + pushT * 0.45, 0, 0.2]}
            rotation={[0, 1.35, 0]}
            scale={0.95}
            lean={0.22 + pushT * 0.25}
            runPhase={runPhase}
          />
          <NightMob type="enderman" position={[-2.8 + pushT * 0.4, 0, -0.25]} rotation={[0, 1.25, 0]} scale={0.88} phase={runPhase} />
          <NightMob type="spider" position={[-1.9 + pushT * 0.35, 0, 0.55]} rotation={[0, 1.4, 0]} scale={0.82} phase={runPhase} />
          <NightMob type="creeper" position={[-1.1 + pushT * 0.35, 0, 0.2]} rotation={[0, 1.35, 0]} scale={0.95} phase={runPhase} />
          <NightMob type="skeleton" position={[-0.3 + pushT * 0.35, 0, 0.3]} rotation={[0, 1.35, 0]} scale={0.95} phase={runPhase} />
          <ArticulatedChickenJockey
            position={[jockeyX, 0, 0.35]}
            rotation={[0, Math.PI / 2, 0]}
            scale={1.12}
            runPhase={runPhase * 1.15}
            bodyPitch={-0.15}
            wingSpread={0.45}
            rightArmRot={[interpolate(swordThrust, [0, 1], [-2.5, -1.52]), 0, 0]}
            swordRot={[interpolate(swordThrust, [0, 1], [1.65, 2.35]), 0, 0]}
            heldItem="sword"
          />
        </>
      );
    }

    // --- H2 (00:03.95 - 00:04.95): Dynamic Front-Tracking Sprint Through Wildflower Tall Grass! ---
    if (isH2) {
      const localT = t - 3.95;
      const scrollZ = (localT * 6.5) % 4;
      return (
        <>
          <group position={[0, 0, scrollZ]}>
            <HookCabinPathSet />
          </group>
          <ArticulatedChickenJockey
            position={[0, 0.05, 1.55]}
            rotation={[0, 0.05, Math.sin(runPhase) * 0.06]}
            scale={1.22}
            runPhase={runPhase * 1.35}
            bounceAmp={0.14}
            bodyPitch={-0.12}
            wingSpread={0.62}
            zombieHeadRoll={-0.1}
            rightArmRot={[-1.45, 0, 0.95]}
            rightElbowBend={-0.15}
            leftArmRot={[-1.0, 0, -0.35]}
            swordRot={[1.95, 0, -1.15]}
            heldItem="sword"
          />
          {/* Running dust & flower kick particles behind Chicken's feet! */}
          <DustPuffTrail origin={[0, 0, 0.9]} direction={[0, 0.35, -1]} count={10} phase={runPhase * 0.3} spread={1.8} />
        </>
      );
    }

    // --- H3 (00:04.95 - 00:06.45): High Rear Tracking Down Cabin Path Toward Steve on Dock! ---
    if (isH3) {
      const p = interpolate(t, [4.95, 6.45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const jockeyZ = interpolate(p, [0, 1], [7.8, -4.8]);
      return (
        <>
          <HookCabinPathSet brightRoof />
          <ArticulatedChickenJockey
            position={[0, 0, jockeyZ]}
            rotation={[0, Math.PI, 0]}
            scale={0.98}
            runPhase={runPhase * 1.3}
            wingSpread={0.4}
            heldItem="sword"
          />
          <DustPuffTrail origin={[0, 0, jockeyZ + 0.6]} direction={[0, 0.25, 1]} count={6} phase={runPhase * 0.25} spread={1.4} />
          <ArticulatedSteve
            position={[0, 0.3, -9.8]}
            rotation={[0, Math.PI, 0]}
            scale={0.85}
            sitting
            heldItem="rod_bobber"
            runPhase={runPhase * 0.3}
          />
        </>
      );
    }

    // --- H4 (00:06.45 - 00:07.45): Dock Side Charge with Horizontal Sword Thrust + Dust Trail! ---
    if (isH4) {
      const localT = t - 6.45;
      const chargeP = interpolate(localT, [0, 0.72], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
      const jx = interpolate(chargeP, [0, 1], [-4.3, -0.75]);
      const armOut = spring({ frame: Math.max(0, Math.round((localT - 0.15) * fps)), fps, config: { damping: 14, stiffness: 120 } });
      return (
        <>
          <WoodenDockSet />
          <ArticulatedChickenJockey
            position={[jx, 0.04, 0.55]}
            rotation={[0, Math.PI / 2, 0]}
            scale={1.24}
            runPhase={runPhase * 1.35}
            bodyPitch={-0.18}
            wingSpread={0.55}
            zombieTorsoPitch={0.22}
            rightArmRot={[-1.55, 0, 0]}
            rightElbowBend={-0.1}
            swordRot={[2.35, 0, 0]}
            heldItem="sword"
          />
          <DustPuffTrail origin={[jx - 0.45, 0.02, 0.55]} direction={[-1, 0.22, 0]} count={9} phase={runPhase * 0.35} spread={1.6} />
          <ArticulatedSteve
            position={[2.45, 0.08, 0.55]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={1.12}
            sitting
            torsoYaw={interpolate(armOut, [0, 1], [-0.4, 0.0])}
            rightArmRot={[interpolate(armOut, [0, 1], [-0.5, -1.52]), 0, 0]}
            rightElbowBend={-0.1}
            heldItem="seeds"
            runPhase={runPhase * 0.3}
          />
        </>
      );
    }

    // --- H5_OTS (00:07.45 - 00:08.95): Steve Over-the-Shoulder POV Waving Seeds Left <-> Right! ---
    if (isH5) {
      const localT = t - 7.45;
      // 0.0-0.35: center, 0.35-0.85: swing LEFT, 0.85-1.50: swing RIGHT!
      const seedX = interpolate(localT, [0, 0.3, 0.65, 1.15, 1.5], [0.05, 0.05, -1.05, 1.05, 0.95], {
        easing: Easing.inOut(Easing.cubic),
      });
      const headYaw = interpolate(seedX, [-1.05, 1.05], [-0.68, 0.68]);
      const zombieRoll = interpolate(seedX, [-1.05, 1.05], [-0.28, 0.28]);
      return (
        <>
          <HookCabinPathSet brightRoof />
          {/* Foreground OTS Steve cyan shoulder & brown arm waving bright green seeds clearly visible bottom-left! */}
          <group position={[-0.75, 0.85, 2.95]} rotation={[0.2, 0.35, 0]}>
            <mesh position={[-0.38, -0.1, 0]}>
              <boxGeometry args={[0.85, 0.55, 0.45]} />
              <meshStandardMaterial color="#01C7DA" roughness={0.68} />
            </mesh>
          </group>
          <group position={[seedX * 0.78, 1.02, 2.55]}>
            <mesh position={[-0.18, -0.06, 0.42]} rotation={[0, -seedX * 0.35, 0]}>
              <boxGeometry args={[0.26, 0.24, 0.88]} />
              <meshStandardMaterial color="#CE9C7E" roughness={0.72} />
            </mesh>
            <FloatingItem type="seeds" position={[0.02, 0.16, -0.02]} scale={1.65} bobPhase={runPhase} />
          </group>
          {/* Chicken Jockey hypnotized by seeds left/right while Baby Zombie swings sword angrily! */}
          <ArticulatedChickenJockey
            position={[0.05, 0.02, 0.15]}
            rotation={[0, headYaw * 0.35, 0]}
            scale={1.28}
            runPhase={runPhase * 0.7}
            bounceAmp={0.04}
            headYaw={headYaw}
            neckPitch={0.18}
            wingSpread={0.4}
            zombieHeadYaw={headYaw * 0.5}
            zombieHeadRoll={zombieRoll}
            rightArmRot={[-1.5, headYaw * 0.7, 0.75 + zombieRoll * 1.1]}
            swordRot={[2.1, 0, -0.95]}
            heldItem="sword"
          />
        </>
      );
    }

    // --- H6_TOSS (00:08.95 - 00:09.95): Steve Tosses Seeds High Left -> Chicken Flips Back with Dust! ---
    if (isH6) {
      const localT = t - 8.95;
      const tossP = interpolate(localT, [0.22, 0.95], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const seedX = interpolate(tossP, [0, 1], [1.45, -2.9]);
      const seedY = 1.15 + Math.sin(tossP * Math.PI * 0.82) * 2.35;
      const flipP = spring({ frame: Math.max(0, Math.round((localT - 0.28) * fps)), fps, config: { damping: 12, stiffness: 130 } });
      const jockeyX = interpolate(flipP, [0, 1], [-0.15, -1.65]);
      return (
        <>
          <WoodenDockSet />
          {/* Airborne tossed bright-green wheat seeds! */}
          {localT >= 0.22 && (
            <FloatingItem type="seeds" position={[seedX, seedY, 0.55]} rotation={[0, runPhase, tossP * 3]} scale={1.45} />
          )}
          <ArticulatedChickenJockey
            position={[jockeyX, 0.05 + Math.sin(flipP * Math.PI) * 0.28, 0.55]}
            rotation={[0, interpolate(flipP, [0, 1], [Math.PI / 2, -Math.PI / 2 + 0.15]), 0]}
            scale={1.24}
            runPhase={runPhase * 1.5}
            bodyPitch={interpolate(flipP, [0, 1], [0, -0.48])}
            neckPitch={interpolate(flipP, [0, 1], [0, -0.45])}
            wingSpread={0.85}
            zombieTorsoPitch={interpolate(flipP, [0, 1], [0.1, -0.35])}
            rightArmRot={[interpolate(flipP, [0, 1], [-2.2, -1.45]), 0, 0]}
            swordRot={[2.25, 0, 0]}
            heldItem="sword"
          />
          {flipP > 0.1 && (
            <DustPuffTrail origin={[jockeyX + 0.65, 0.04, 0.55]} direction={[1, 0.15, 0]} count={12} phase={runPhase * 0.4} spread={2.4} />
          )}
          <ArticulatedSteve
            position={[2.45, 0.08, 0.55]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={1.12}
            sitting
            rightArmRot={[interpolate(tossP, [0, 0.4, 1], [-1.5, -2.55, -1.65]), 0, 0]}
            heldItem={localT < 0.22 ? "seeds" : "none"}
            runPhase={runPhase * 0.3}
          />
        </>
      );
    }

    // --- H7_FENCE (00:09.95 - 00:12.00): Oak Fence Pen — Chicken Pecks Seeds, Baby Zombie Struggles! ---
    const localT = t - 9.95;
    const peckCurve = interpolate(localT, [0, 0.45, 1.15, 1.55, 2.05], [0, 1, 1, 0.1, 0.1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    return (
      <>
        <HookFenceCornerSet />
        {/* Steve fishing calmly in upper-right background right behind the tall oak fence! */}
        <ArticulatedSteve
          position={[1.45, 0.72, -1.85]}
          rotation={[0, Math.PI - 0.15, 0]}
          scale={1.08}
          sitting
          heldItem="rod_bobber"
          runPhase={runPhase * 0.25}
        />
        <ArticulatedChickenJockey
          position={[-0.25, 0.02, 0.72]}
          rotation={[0, 0.35, 0]}
          scale={1.22}
          runPhase={runPhase * 0.5}
          bounceAmp={0.02}
          bodyPitch={peckCurve * 0.25}
          neckPitch={peckCurve * 1.15}
          wingSpread={0.35 + peckCurve * 0.45}
          zombieSlideForward={peckCurve * 0.78}
          zombieTorsoPitch={0.14 + peckCurve * 0.38}
          zombieHeadPitch={-0.36 * peckCurve}
          zombieHeadRoll={-0.16 * peckCurve}
          rightArmRot={[-1.48, 0.35, 0.25]}
          swordRot={[2.15, 0.65, -0.85]}
          heldItem="sword"
        />
      </>
    );
  };

  return (
    <>
      <HookCamera pos={camPos} lookAt={camLook} fov={fov} />
      <UltraSkyAndAtmosphere
        skyMode={skyMode}
        phase={runPhase * 0.25}
        showFireflies={!isH1A}
        showGodrays={false}
      />
      <hemisphereLight args={["#7CB8FA", "#1F3B26", isH1A ? 0.85 : 0.95]} />
      <directionalLight
        position={[7, 13, 9]}
        intensity={isH1A ? 1.8 : 2.35}
        color="#C8DEFF"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={45}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
      />
      <directionalLight position={[-8, 6, -10]} intensity={1.2} color="#8CC8FF" />
      {renderShotContent()}
      <UltraBloomComposer skyMode={skyMode} />
    </>
  );
};

export const TinyZombieHook60fps: React.FC = () => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Audio src={staticFile("audio.m4a")} endAt={720} />
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        gl={{ antialias: true, powerPreference: "high-performance" }}
        style={{ position: "absolute", inset: 0 }}
      >
        <HookScene60fps />
      </ThreeCanvas>
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background: "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 64%, rgba(0,0,0,0.20) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
