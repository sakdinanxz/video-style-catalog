import React, { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Easing, interpolate, spring } from "remotion";
import {
  BabyZombie,
  Chicken,
  ChickenJockey,
  FloatingItem,
  HappyGhast,
  Horse,
  NightMob,
  Pig,
  Steve,
} from "./characters/MinecraftCharacters";
import {
  AnimalPenSet,
  CabinInteriorSet,
  CabinPathSet,
  MoonSilhouetteSet,
  MossyShrineSet,
  SunriseFinaleSet,
  SunsetParadeSet,
  WoodenDockSet,
} from "./sets/MinecraftSets";
import { UltraBloomComposer, UltraSkyAndAtmosphere } from "./UltraShaderPipeline";

export interface ShotSpec {
  id: string;
  index: number;
  act: string;
  set: string;
  sky_mode: string;
  description: string;
  timing: {
    start_sec: number;
    end_sec: number;
    duration_sec: number;
    timecode: string;
    start_frame_30fps: number;
    end_frame_30fps: number;
  };
  motion: {
    camera_from: { x: number; y: number; z: number; fov: number };
    camera_to: { x: number; y: number; z: number; fov: number };
    duration_sec: number;
    easing: string;
  };
  actors: string[];
}

const CameraRig: React.FC<{
  shot: ShotSpec;
  progress: number;
  lookAt: [number, number, number];
}> = ({ shot, progress, lookAt }) => {
  const { camera } = useThree();
  const { camera_from: f, camera_to: t } = shot.motion;

  const cx = interpolate(progress, [0, 1], [f.x, t.x]);
  const cy = interpolate(progress, [0, 1], [f.y, t.y]);
  const cz = interpolate(progress, [0, 1], [f.z, t.z]);
  const fov = interpolate(progress, [0, 1], [f.fov, t.fov]);

  useEffect(() => {
    camera.position.set(cx, cy, cz);
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
  }, [camera, cx, cy, cz, fov, lookAt[0], lookAt[1], lookAt[2]]);

  return null;
};

// Composite: Baby Zombie + Chicken perched on Steve's shoulders chasing a Diamond Fishing Rod!
const SteveJockeyStack: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  silhouette?: boolean;
  runPhase: number;
  scale?: number;
}> = ({ position = [0, 0, 0], rotation = [0, 0, 0], silhouette = false, runPhase, scale = 1 }) => {
  const bounce = Math.abs(Math.sin(runPhase)) * 0.12;
  return (
    <group position={[position[0], position[1] + bounce, position[2]]} rotation={rotation} scale={scale}>
      <Steve silhouette={silhouette} runPhase={runPhase} armRaise={0.65} />
      <ChickenJockey
        position={[0, 2.28, -0.05]}
        scale={0.78}
        silhouette={silhouette}
        runPhase={runPhase * 1.2}
        wingFlap={0.35}
        heldItem="rod_diamond"
      />
    </group>
  );
};

export const SceneRenderer: React.FC<{
  shot: ShotSpec;
  localFrame: number;
  fps: number;
}> = ({ shot, localFrame, fps }) => {
  const durFrames = Math.max(1, shot.timing.end_frame_30fps - shot.timing.start_frame_30fps);
  const linearT = Math.min(1, Math.max(0, localFrame / durFrames));

  const easedT =
    shot.motion.easing === "spring"
      ? spring({
          frame: localFrame,
          fps,
          config: { damping: 16, stiffness: 90, mass: 0.9 },
          durationInFrames: Math.min(durFrames, 36),
        })
      : shot.motion.easing === "interpolate_easeInOut"
      ? interpolate(linearT, [0, 1], [0, 1], { easing: Easing.inOut(Easing.cubic) })
      : shot.motion.easing === "interpolate_easeOut"
      ? interpolate(linearT, [0, 1], [0, 1], { easing: Easing.out(Easing.quad) })
      : shot.motion.easing === "interpolate_easeIn"
      ? interpolate(linearT, [0, 1], [0, 1], { easing: Easing.in(Easing.quad) })
      : linearT;

  const runPhase = (localFrame / fps) * 10.5;
  const sid = shot.index;
  const isSilhouette =
    shot.sky_mode === "night_moon" && (sid === 1 || sid === 6 || sid === 10 || sid === 37);
  const isSunsetSilhouette = shot.sky_mode === "sunset_silhouette";

  // Target point for camera lookAt per shot category
  let lookAt: [number, number, number] = [0, 1.5, 0];
  if (shot.set === "cabin_path" && sid === 2) lookAt = [0, 0.8, -5.5];
  else if (shot.set === "cabin_interior") lookAt = [0, 1.85, -3.0];
  else if (shot.set === "mossy_shrine" && (sid === 33 || sid === 35)) lookAt = [0, 4.3, -0.4];
  else if (shot.set === "mossy_shrine" && sid === 34) lookAt = [0.4, 3.05, -0.4];
  else if (shot.set === "happy_ghast" && sid === 21) lookAt = [0, 4.6, 0];
  else if (shot.set === "happy_ghast" && sid === 23) lookAt = [0, 2.5, 0];
  else if (shot.set === "sunrise_finale" && sid === 75) lookAt = [0, 1.75, 0];
  else if (shot.set === "sunrise_finale" && (sid === 70 || sid === 74)) lookAt = [0, -2.5, 0];
  else if (shot.set === "moon_silhouette") lookAt = [0, 2.05, 0];
  else if (shot.set === "sunset_parade" && sid === 61) lookAt = [0, 2.15, 0];

  // Lighting tuned per environment
  const ambientIntensity =
    shot.set === "cabin_interior"
      ? 1.15
      : shot.set === "sunrise_finale" || shot.set === "sunset_parade"
      ? 1.05
      : 0.82;
  const dirLightColor =
    shot.set === "cabin_interior"
      ? "#FFBE6B"
      : shot.set === "sunrise_finale"
      ? "#FFB570"
      : shot.set === "sunset_parade"
      ? "#F0A0C8"
      : "#B8D4FF";

  const renderActors = () => {
    // --- ACT 1: HOOK ---
    if (sid === 1) {
      // Exact visual-diff match to 01_moon_silhouette.png: large Chicken Jockey silhouette, sword back, eyes glowing!
      const xPos = interpolate(linearT, [0, 1], [-0.9, 0.9]);
      return (
        <ChickenJockey
          position={[xPos, 0.02, 0.6]}
          rotation={[0, Math.PI / 2, 0]}
          scale={2.08}
          silhouette
          runPhase={runPhase}
          wingFlap={0.45}
          heldItem="sword"
          swordBack
        />
      );
    }

    if (sid === 2) {
      // Exact match to 02_cabin_path.png: High behind Chicken Jockey running down dirt path toward Steve on dock!
      const zPos = interpolate(linearT, [0, 1], [7.5, -2.5]);
      return (
        <>
          <ChickenJockey
            position={[0, 0, zPos]}
            rotation={[0, Math.PI, 0]}
            scale={0.95}
            runPhase={runPhase}
            heldItem="sword"
          />
          <Steve position={[0, 0.35, -9.8]} rotation={[0, Math.PI, 0]} scale={0.85} sitting heldItem="rod_bobber" />
        </>
      );
    }

    if (sid === 3) {
      const xPos = interpolate(linearT, [0, 1], [-2.2, 1.4]);
      return (
        <ChickenJockey
          position={[xPos, 0, 0.8]}
          rotation={[0, Math.PI / 2.2, 0]}
          scale={1.2}
          runPhase={runPhase * 1.2}
          heldItem="sword"
        />
      );
    }

    if (sid === 4) {
      // Exact visual-diff match to 03_dock_charge.png: Jockey left with sword thrust forward, Steve right sitting on dock!
      const jx = interpolate(easedT, [0, 1], [-2.5, -1.25]);
      return (
        <>
          <ChickenJockey
            position={[jx, 0.05, 0.5]}
            rotation={[0, Math.PI / 2, 0]}
            scale={1.26}
            runPhase={runPhase}
            wingFlap={0.5}
            heldItem="sword"
          />
          <Steve
            position={[2.35, 0.15, 0.5]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={1.12}
            sitting
            heldItem="seeds"
            runPhase={runPhase * 0.4}
          />
        </>
      );
    }

    if (sid === 5) {
      const jx = interpolate(linearT, [0, 1], [-1.5, 1.2]);
      return (
        <>
          <ChickenJockey
            position={[jx, 0, 1.5]}
            rotation={[0, Math.PI / 2, 0]}
            scale={1.1}
            runPhase={runPhase * 1.3}
            heldItem="sword"
          />
          <Steve position={[1.8, 0, -1.8]} rotation={[0, -0.4, 0]} scale={0.95} />
        </>
      );
    }

    // --- ACT 2: PIG, HORSE, HAPPY GHAST MOUNTS ---
    if (sid === 6) {
      const px = interpolate(linearT, [0, 1], [-1.4, 1.4]);
      return (
        <group position={[px, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={1.25}>
          <Pig silhouette runPhase={runPhase} />
          <BabyZombie position={[0, 0.85, 0.05]} scale={0.85} silhouette runPhase={runPhase} heldItem="sword" />
        </group>
      );
    }

    if (sid === 7) {
      const pz = interpolate(linearT, [0, 1], [-1.5, 1.2]);
      return (
        <>
          <group position={[0.2, 0, pz]} rotation={[0, 0.15, 0]} scale={1.15}>
            <Pig runPhase={runPhase} />
            <BabyZombie position={[0, 0.88, 0.05]} scale={0.85} runPhase={runPhase} heldItem="sword" />
          </group>
          <FloatingItem type="carrot" position={[-0.7, 1.1 + Math.sin(runPhase) * 0.15, pz + 1.5]} scale={1.3} />
        </>
      );
    }

    if (sid === 8) {
      const px = interpolate(linearT, [0, 1], [-2.5, 0.4]);
      return (
        <>
          <group position={[px, 0, 0.5]} rotation={[0, Math.PI / 2, 0]}>
            <Pig runPhase={runPhase} />
            <BabyZombie position={[0, 0.85, 0]} scale={0.85} runPhase={runPhase} heldItem="sword" />
          </group>
          <FloatingItem type="carrot" position={[0.2, 2.3 + Math.sin(linearT * Math.PI) * 1.1, 0.5]} scale={1.2} />
          <Steve position={[2.5, 0.1, 0.5]} rotation={[0, -Math.PI / 2, 0]} armRaise={0.7} />
        </>
      );
    }

    if (sid === 9) {
      const px = interpolate(linearT, [0, 1], [-1.6, 0.6]);
      return (
        <>
          <group position={[px, 0, 0.2]} rotation={[0, 0.8, 0]}>
            <Pig runPhase={runPhase} />
            <BabyZombie position={[0, 0.85, 0]} scale={0.85} runPhase={runPhase} heldItem="sword" />
          </group>
          <Chicken position={[-2.2, 0, 0.8]} rotation={[0, 1.2, 0]} runPhase={runPhase * 0.5} />
        </>
      );
    }

    if (sid === 10 || sid === 11) {
      const hx = interpolate(linearT, [0, 1], [-1.8, 1.5]);
      const hy = sid === 11 ? Math.sin(linearT * Math.PI) * 1.6 : 0;
      return (
        <>
          <group position={[hx, hy, 0]} rotation={[0, Math.PI / 2, 0]} scale={1.15}>
            <Horse silhouette={sid === 10} runPhase={runPhase} rearing={sid === 10 ? 0.85 : 0.25} />
            <BabyZombie position={[0, 1.55, 0.05]} scale={0.85} silhouette={sid === 10} runPhase={runPhase} heldItem="sword" />
          </group>
          {sid === 11 && <Chicken position={[-2.6, 0, 1.2]} rotation={[0, 0.9, 0]} />}
        </>
      );
    }

    if (sid === 12 || sid === 13) {
      const hx = interpolate(linearT, [0, 1], [-3.2, -0.3]);
      return (
        <>
          {sid === 13 && (
            <group position={[hx, 0, 0.6]} rotation={[0, Math.PI / 2, 0]}>
              <Horse runPhase={runPhase * 1.3} />
              <BabyZombie position={[0, 1.55, 0]} scale={0.85} runPhase={runPhase} heldItem="sword" />
            </group>
          )}
          <Steve
            position={[1.8, 0, 0.5]}
            rotation={[0, -Math.PI / 2, 0]}
            armRaise={0.85}
            heldItem="golden_apple"
            runPhase={runPhase * 0.3}
          />
        </>
      );
    }

    if (sid === 14) {
      const swingY = 1.1 + Math.sin(runPhase * 0.7) * 0.35;
      return (
        <>
          <Steve position={[-0.9, 0, 1.2]} rotation={[0, 2.5, 0]} heldItem="rod_bobber" runPhase={runPhase * 0.4} />
          <BabyZombie position={[1.1, swingY, -0.6]} rotation={[0, -0.8, 0.25]} runPhase={runPhase * 1.5} heldItem="sword" />
        </>
      );
    }

    if (sid === 15) {
      return (
        <>
          <BabyZombie position={[-2.0, 1.4, 1.0]} rotation={[0, 1.1, 0]} scale={1.1} runPhase={runPhase} />
          <HappyGhast position={[1.8, 2.4, -0.5]} rotation={[0, -0.4, 0]} phase={runPhase * 0.4} />
        </>
      );
    }

    if (sid === 16) {
      return <BabyZombie position={[0, 0, 0.4]} scale={0.75} runPhase={0} />;
    }

    if (sid === 17) {
      const gy = interpolate(easedT, [0, 1], [1.2, 3.0]);
      return (
        <group position={[0, gy, -0.5]}>
          <HappyGhast phase={runPhase * 0.4} gogglesDown />
          <BabyZombie position={[0, 1.75, 0.2]} scale={0.65} armRaise={0.8} />
        </group>
      );
    }

    if (sid === 18) {
      return (
        <>
          <Chicken position={[-2.2, 0, 1.0]} rotation={[0, 0.8, 0]} runPhase={runPhase * 0.4} />
          <Pig position={[0.2, 0, 0.4]} rotation={[0, -0.5, 0]} runPhase={runPhase * 0.3} />
          <Horse position={[2.2, 0, -1.0]} rotation={[0, -1.2, 0]} runPhase={runPhase * 0.2} />
        </>
      );
    }

    if (sid === 19) {
      return <Steve position={[0.8, 0, 0.5]} rotation={[0, Math.PI / 2, 0]} sitting heldItem="rod_bobber" />;
    }

    if (sid === 20 || sid === 22) {
      return (
        <>
          <HappyGhast position={[1.8, 3.0, -2.5]} rotation={[0, -0.4, 0]} scale={1.05} phase={runPhase * 0.4} gogglesDown={false} />
          <BabyZombie position={[1.8, 4.8, -2.5]} scale={0.65} />
          <Steve position={[-1.4, 0, 1.4]} rotation={[0, 2.4, 0]} heldItem="snowball" armRaise={0.7} />
        </>
      );
    }

    if (sid === 21) {
      return (
        <group position={[0, 2.4, 0]}>
          <HappyGhast phase={runPhase * 0.3} />
          <NightMob type="spider" position={[-1.0, 1.72, 0.6]} scale={0.7} />
          <NightMob type="enderman" position={[-0.4, 1.72, -0.5]} scale={0.75} />
          <NightMob type="creeper" position={[0.3, 1.72, -0.2]} scale={0.75} />
          <NightMob type="skeleton" position={[0.9, 1.72, 0.1]} scale={0.75} />
          <BabyZombie position={[0.2, 1.72, 0.9]} scale={0.72} />
        </group>
      );
    }

    if (sid === 23) {
      return (
        <group position={[0, 1.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <HappyGhast phase={runPhase * 0.3} gogglesDown={false} />
          <BabyZombie position={[0, 0.2, 1.9]} rotation={[Math.PI / 2, 0, 0]} scale={0.65} />
        </group>
      );
    }

    // --- ACT 3: DEFEAT & TEAMUP AT MOSSY SHRINE ---
    if (sid === 24) {
      return (
        <>
          <BabyZombie position={[-0.8, 0, 0.5]} rotation={[0, 0.2, 0]} sad />
          <Steve position={[1.2, 0, 0.5]} rotation={[0, -Math.PI / 2, 0]} sitting armRaise={0.4} />
        </>
      );
    }

    if (sid === 25) {
      return <BabyZombie position={[-0.5, 0, 1.4]} rotation={[0, 0.2, 0]} sad />;
    }

    if (sid === 26) {
      const cx = interpolate(linearT, [0, 1], [2.2, 1.0]);
      return (
        <>
          <BabyZombie position={[-0.7, 0, 1.4]} rotation={[0, 0.3, 0]} sad />
          <Chicken position={[cx, 0, 1.4]} rotation={[0, -Math.PI / 2, 0]} runPhase={runPhase * 0.6} />
        </>
      );
    }

    if (sid === 27 || sid === 28) {
      return (
        <>
          <BabyZombie position={[-0.6, 0, 1.5]} rotation={[0, 0.6, 0]} armRaise={0.5} heldItem="seeds" />
          <Chicken position={[0.7, 0, 1.5]} rotation={[0, -1.1, 0]} runPhase={runPhase * 0.8} wingFlap={0.35} />
        </>
      );
    }

    if (sid >= 29 && sid <= 32) {
      return (
        <>
          <BabyZombie position={[-0.8, 0, 1.7]} rotation={[0, 0.4, 0]} armRaise={0.8} heldItem="seeds" runPhase={runPhase} />
          <Chicken position={[1.0, 0, 1.7]} rotation={[0, -0.7, 0]} runPhase={runPhase} wingFlap={0.4} />
          {sid >= 30 && <NightMob type="creeper" position={[0.2, 3.75, -0.5]} scale={0.75} />}
          {sid >= 31 && (
            <>
              <NightMob type="enderman" position={[-0.9, 3.75, -0.6]} scale={0.72} />
              <NightMob type="skeleton" position={[1.0, 3.75, -0.5]} scale={0.72} />
              <NightMob type="spider" position={[-0.3, 3.75, -0.2]} scale={0.65} />
            </>
          )}
        </>
      );
    }

    if (sid >= 33 && sid <= 36) {
      // Exact visual-diff match to 05_shrine_top.png: Chicken Jockey perched atop overhanging Mossy Shrine!
      const leapX = sid === 36 ? interpolate(easedT, [0, 1], [0, 2.2]) : 0;
      const leapY = sid === 36 ? 4.05 + Math.sin(easedT * Math.PI) * 1.4 : 4.05;
      return (
        <ChickenJockey
          position={[leapX, leapY, 0.1]}
          rotation={[0, sid === 34 ? 0.55 : 0.15, 0]}
          scale={1.15}
          runPhase={runPhase}
          wingFlap={sid === 36 ? 0.85 : 0.65}
          armRaise={sid === 33 ? 0.95 : 0.45}
          heldItem="none"
        />
      );
    }

    if (sid === 37) {
      const jumpY = 0.6 + Math.sin(easedT * Math.PI) * 1.4;
      return (
        <>
          <ChickenJockey
            position={[0.2, jumpY, 0]}
            rotation={[0, Math.PI / 2, 0]}
            scale={1.35}
            silhouette
            runPhase={runPhase}
            wingFlap={0.9}
            armRaise={0.9}
            heldItem="none"
          />
          <NightMob type="enderman" position={[-4.2, 0, -0.4]} scale={0.95} silhouette />
          <NightMob type="skeleton" position={[-2.9, 0, -0.4]} scale={0.95} silhouette />
        </>
      );
    }

    if (sid >= 38 && sid <= 40) {
      const zPos = interpolate(linearT, [0, 1], [-1.5, 2.0]);
      return (
        <>
          <ChickenJockey position={[0, 0, zPos]} scale={1.08} runPhase={runPhase * 1.2} heldItem="none" />
          {sid >= 39 && (
            <FloatingItem type="seeds" position={[0, 0.9, zPos + 1.5]} scale={1.4} bobPhase={runPhase} />
          )}
        </>
      );
    }

    // --- ACT 4: DISCOVERING THE GLOWING DIAMOND ---
    if (sid === 41) {
      return <Steve position={[0.2, 0, 0.4]} rotation={[0, -0.4, 0]} heldItem="seeds" />;
    }

    if (sid === 42) {
      const zy = interpolate(easedT, [0, 1], [1.2, 2.8]);
      return (
        <>
          <BabyZombie position={[0.4, zy, 0]} rotation={[0, 0.2, -0.25]} scale={1.1} armRaise={1.0} runPhase={runPhase} />
          <Chicken position={[-1.4, 0.3, 0.5]} rotation={[0, 0.9, 0]} wingFlap={0.8} runPhase={runPhase} />
        </>
      );
    }

    if (sid === 43) {
      return (
        <>
          <Chicken position={[-1.4, 0, 0.6]} rotation={[0, 1.3, 0]} />
          <BabyZombie position={[-0.3, 0, 0.6]} rotation={[0, 1.2, 0]} />
          <Steve position={[1.4, 0, 0.6]} rotation={[0, -Math.PI / 2, 0]} armRaise={0.9} />
        </>
      );
    }

    if (sid === 44) {
      return (
        <>
          <BabyZombie position={[-0.4, 0, 1.5]} rotation={[0, 0.6, 0]} />
          <FloatingItem type="diamond" position={[1.6, 0.45, 1.8]} scale={1.25} bobPhase={runPhase} />
        </>
      );
    }

    if (sid === 45) {
      return <Steve position={[0, 0, 0.5]} heldItem="rod_bobber" />;
    }

    if (sid === 46) {
      // Exact match to 06_diamond_glow.png!
      return (
        <>
          <BabyZombie position={[0.2, 0, 1.4]} rotation={[0, -0.1, 0]} scale={1.08} armRaise={0.6} heldItem="diamond" runPhase={runPhase * 0.5} />
          <FloatingItem type="diamond" position={[0.65, 0.72, 2.2]} scale={1.35} bobPhase={runPhase} />
          <NightMob type="creeper" position={[-2.2, 0, -1.5]} scale={0.9} />
          <NightMob type="skeleton" position={[-1.3, 0, -1.8]} scale={0.9} />
          <NightMob type="spider" position={[-2.8, 0, -1.2]} scale={0.85} />
        </>
      );
    }

    if (sid === 47) {
      return (
        <>
          <Chicken position={[-2.1, 0, 0.6]} rotation={[0, 1.3, 0]} />
          <BabyZombie position={[-0.4, 0, 0.6]} rotation={[0, 1.3, 0]} armRaise={0.65} heldItem="diamond" />
          <Steve position={[1.7, 0, 0.6]} rotation={[0, -1.3, 0]} armRaise={0.4} />
        </>
      );
    }

    if (sid === 48) {
      return (
        <>
          <Steve position={[0, 0, 0.4]} scale={1.1} />
          <FloatingItem type="diamond" position={[0.8, 1.9, 1.3]} scale={1.4} bobPhase={runPhase} />
        </>
      );
    }

    if (sid === 49) {
      return (
        <>
          <BabyZombie position={[-0.5, 0, 1.2]} rotation={[0, 0.15, 0]} scale={1.1} heldItem="diamond" armRaise={0.5} />
          <Steve position={[0.7, 0, -0.2]} rotation={[0, -0.2, 0]} armRaise={0.6} />
          <Chicken position={[1.9, 0, 0.5]} rotation={[0, -0.6, 0]} />
        </>
      );
    }

    if (sid === 50) {
      return (
        <>
          <BabyZombie position={[-0.4, 1.35, 1.1]} rotation={[0, 1.4, 0]} scale={0.95} heldItem="rod_diamond" runPhase={runPhase * 0.6} />
          <Steve position={[2.2, 0, 1.1]} rotation={[0, -1.4, 0]} armRaise={0.8} />
        </>
      );
    }

    if (sid === 51 || sid === 52) {
      const sx = interpolate(linearT, [0, 1], [-0.4, 1.2]);
      return (
        <>
          <SteveJockeyStack position={[sx, 0, 0.4]} rotation={[0, Math.PI / 2, 0]} runPhase={runPhase * 1.2} />
          {sid === 51 && (
            <>
              <NightMob type="enderman" position={[-2.9, 0, 0.2]} rotation={[0, 1.2, 0]} />
              <NightMob type="creeper" position={[-2.1, 0, 0.5]} rotation={[0, 1.1, 0]} />
              <NightMob type="skeleton" position={[-1.4, 0, 0.3]} rotation={[0, 1.1, 0]} />
            </>
          )}
        </>
      );
    }

    // --- ACT 5: STAMPEDE & CABIN CRASH ---
    if (sid === 53 || sid === 54) {
      const sz = interpolate(linearT, [0, 1], [2.5, -1.8]);
      return (
        <SteveJockeyStack
          position={[0, 0, sid === 53 ? sz : 1.0]}
          rotation={[0, sid === 53 ? Math.PI : 0, 0]}
          runPhase={runPhase * 1.4}
        />
      );
    }

    if (sid === 55) {
      // Exact visual-diff match to 07_cabin_interior.png: Steve-Jockey leaping across cozy tiled cabin interior!
      const crashX = interpolate(easedT, [0, 1], [-3.2, 0.4]);
      return (
        <SteveJockeyStack
          position={[crashX, 0.35, -1.0]}
          rotation={[0, Math.PI / 2, -0.22]}
          scale={1.02}
          runPhase={runPhase * 1.6}
        />
      );
    }

    if (sid === 56) {
      return null; // Cabin exterior with glowing crash hole!
    }

    if (sid === 57) {
      const sx = interpolate(linearT, [0, 1], [-2.5, 2.8]);
      return (
        <>
          <SteveJockeyStack position={[sx, 0, 2.2]} rotation={[0, Math.PI / 2, 0]} runPhase={runPhase * 1.5} />
          <Pig position={[-1.5, 0, 0]} />
          <Horse position={[0.5, 0, -0.5]} />
          <HappyGhast position={[-0.5, 3.8, -4.5]} scale={0.95} phase={runPhase * 0.4} />
        </>
      );
    }

    if (sid === 58) {
      const px = interpolate(linearT, [0, 1], [-2.2, 1.8]);
      return (
        <>
          <group position={[px, 0, 0.8]} rotation={[0, Math.PI / 2, 0]}>
            <Pig runPhase={runPhase * 1.4} />
            <NightMob type="creeper" position={[0, 0.9, 0]} scale={0.75} />
          </group>
          <FloatingItem type="carrot" position={[px + 1.5, 0.8, 0.8]} scale={1.1} />
          <Horse position={[-0.8, 0, -1.2]} rotation={[0, 0.9, 0]} runPhase={runPhase} />
        </>
      );
    }

    if (sid === 59) {
      const hx = interpolate(linearT, [0, 1], [-2.2, 2.0]);
      return (
        <group position={[hx, 0, 0.4]} rotation={[0, Math.PI / 2, 0]}>
          <Horse runPhase={runPhase * 1.4} />
          <NightMob type="skeleton" position={[0, 1.5, 0]} scale={0.85} />
        </group>
      );
    }

    if (sid === 60) {
      const gx = interpolate(linearT, [0, 1], [-1.5, 1.5]);
      return (
        <group position={[gx, 2.4, -0.5]} rotation={[0, 0.5, 0]}>
          <HappyGhast phase={runPhase * 0.5} />
          <NightMob type="enderman" position={[-0.5, 1.7, 0.3]} scale={0.75} />
          <NightMob type="spider" position={[0.6, 1.7, 0.5]} scale={0.7} />
        </group>
      );
    }

    if (sid === 61) {
      // Exact visual-diff match to 08_sunset_silhouette.png: Ghast top-left, Horse+Pig+Steve-Jockey silhouettes & glowing cyan Diamond!
      const dx = interpolate(linearT, [0, 1], [-1.2, 1.2]);
      return (
        <>
          <HappyGhast position={[-4.8 + dx * 0.4, 4.45, -1.0]} scale={0.74} silhouette phase={runPhase * 0.4} />
          <group position={[-2.6 + dx, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={1.05}>
            <Horse silhouette runPhase={runPhase * 1.5} />
            <NightMob type="skeleton" position={[0, 1.5, 0]} scale={0.85} silhouette />
          </group>
          <group position={[-0.3 + dx, 0, 0.2]} rotation={[0, Math.PI / 2, 0]} scale={1.0}>
            <Pig silhouette runPhase={runPhase * 1.5} />
            <NightMob type="creeper" position={[0, 0.85, 0]} scale={0.8} silhouette />
          </group>
          <SteveJockeyStack position={[2.1 + dx, 0, 0.4]} rotation={[0, Math.PI / 2, 0]} scale={1.05} silhouette runPhase={runPhase * 1.6} />
        </>
      );
    }

    if (sid === 62 || sid === 63 || sid === 66) {
      const zShift = interpolate(linearT, [0, 1], [-0.8, 0.9]);
      return (
        <>
          {sid !== 62 && <SteveJockeyStack position={[0, 0, 1.2 + zShift]} runPhase={runPhase * 1.5} />}
          <group position={[-2.2, 0, -0.4 + zShift]}>
            <Pig runPhase={runPhase * 1.4} />
            <NightMob type="creeper" position={[0, 0.9, 0]} scale={0.78} />
          </group>
          <group position={[2.2, 0, -0.6 + zShift]}>
            <Horse runPhase={runPhase * 1.4} />
            <NightMob type="skeleton" position={[0, 1.5, 0]} scale={0.82} />
          </group>
          <HappyGhast position={[0.4, 3.6, -3.5]} scale={0.85} phase={runPhase * 0.4} />
        </>
      );
    }

    if (sid >= 64 && sid <= 68) {
      const sx = interpolate(linearT, [0, 1], [-3.2, sid === 68 ? 2.4 : 0.2]);
      const sy = sid === 68 ? interpolate(easedT, [0, 1], [0.2, -0.6]) : 0.2;
      return (
        <>
          <SteveJockeyStack position={[sx, sy, 0.2]} rotation={[0, Math.PI / 2, 0]} runPhase={runPhase * 1.6} />
          {sid >= 67 && (
            <>
              <group position={[-3.2, 0.2, -0.3]} rotation={[0, Math.PI / 2, 0]}>
                <Pig />
                <NightMob type="creeper" position={[0, 0.9, 0]} scale={0.75} />
              </group>
              <NightMob type="enderman" position={[-2.0, 0.2, -0.6]} rotation={[0, 1.4, 0]} />
            </>
          )}
        </>
      );
    }

    if (sid === 69 || sid === 70) {
      return (
        <Steve
          position={[0, 1.2, 0]}
          rotation={[sid === 70 ? 0.5 : 0.2, 0, 0]}
          runPhase={runPhase * 1.8}
        />
      );
    }

    if (sid === 71) {
      return (
        <>
          <Steve position={[-1.7, 0.8, 0.2]} rotation={[0, Math.PI / 2, 0]} armRaise={0.6} runPhase={runPhase} />
          <ChickenJockey
            position={[1.7, 1.4, 0.2]}
            rotation={[0, -Math.PI / 2, 0]}
            wingFlap={0.9}
            heldItem="rod_diamond"
            runPhase={runPhase}
          />
        </>
      );
    }

    if (sid === 72) {
      return (
        <ChickenJockey
          position={[0, 1.0 + Math.sin(runPhase * 0.5) * 0.15, 0.4]}
          scale={1.25}
          wingFlap={0.95}
          armRaise={0.7}
          heldItem="none"
          runPhase={runPhase}
        />
      );
    }

    if (sid === 73 || sid === 74) {
      const fy = interpolate(linearT, [0, 1], [1.4, sid === 74 ? -2.2 : 0.8]);
      return (
        <>
          <Steve
            position={[0, fy, 0.3]}
            rotation={[sid === 74 ? -1.1 : 0, 0, 0]}
            armRaise={0.95}
            heldItem="diamond"
            runPhase={runPhase}
          />
          {sid === 73 && <FloatingItem type="diamond" position={[0, fy + 1.15, 1.0]} scale={1.1} bobPhase={runPhase} />}
        </>
      );
    }

    // --- ACT 6: GLORIOUS SUNRISE FINALE (Shot S75 — exact visual-diff match to 09_sunrise_finale.png!) ---
    if (sid === 75) {
      const hoverY = 0.42 + Math.sin(runPhase * 0.55) * 0.14;
      const scalePop = interpolate(easedT, [0, 1], [1.14, 1.28]);
      return (
        <ChickenJockey
          position={[0, hoverY, 0.6]}
          rotation={[0, 0.16, 0]}
          scale={scalePop}
          wingFlap={1.25}
          armRaise={1.0}
          heldItem="none"
          victoryWave
          runPhase={runPhase}
        />
      );
    }

    return null;
  };

  return (
    <>
      <CameraRig shot={shot} progress={easedT} lookAt={lookAt} />
      <UltraSkyAndAtmosphere
        skyMode={shot.sky_mode}
        phase={runPhase}
        showFireflies={shot.set === "cabin_path" || shot.set === "wooden_dock" || shot.set === "mossy_shrine" || shot.set === "sunrise_finale"}
        showGodrays={shot.set === "sunrise_finale" || shot.set === "sunset_parade"}
      />
      {/* High-Contrast BSL Cinema Light Rig (Hemisphere + 2K Soft Shadow Key + Warm/Cool Rim) */}
      <hemisphereLight
        args={[
          shot.set === "sunrise_finale" ? "#FFBE88" : shot.set === "cabin_interior" ? "#FFCA80" : "#78B2F5",
          shot.set === "cabin_interior" ? "#4A260C" : "#1C3422",
          ambientIntensity,
        ]}
      />
      <directionalLight
        position={[8, 12, 9]}
        intensity={shot.set === "cabin_interior" ? 1.1 : 2.25}
        color={dirLightColor}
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
      {/* Dedicated Cinema Rim Light (from minecraftv1) */}
      <directionalLight
        position={[-8, 6, -10]}
        intensity={shot.set === "sunrise_finale" ? 2.4 : 1.15}
        color={shot.set === "sunrise_finale" ? "#FFB366" : "#8CC4FF"}
      />

      {shot.set === "moon_silhouette" && (
        <MoonSilhouetteSet showSunflower={sid === 16} sunsetMode={false} moonScale={isSilhouette ? 1.05 : 1.0} />
      )}
      {shot.set === "cabin_path" && <CabinPathSet hasCrashHole={sid === 56} />}
      {shot.set === "wooden_dock" && <WoodenDockSet />}
      {shot.set === "animal_pen" && <AnimalPenSet />}
      {shot.set === "mossy_shrine" && <MossyShrineSet />}
      {shot.set === "happy_ghast" && <WoodenDockSet />}
      {shot.set === "cabin_interior" && <CabinInteriorSet />}
      {shot.set === "sunset_parade" && <SunsetParadeSet silhouetteMode={isSunsetSilhouette} />}
      {shot.set === "sunrise_finale" && (
        <SunriseFinaleSet showCliff={sid >= 64 && sid <= 68} showGiantSun={sid === 75 || sid === 71 || sid === 72} />
      )}

      {renderActors()}
      <UltraBloomComposer skyMode={shot.sky_mode} />
    </>
  );
};
