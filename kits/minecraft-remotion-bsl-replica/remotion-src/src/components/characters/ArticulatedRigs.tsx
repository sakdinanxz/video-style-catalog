import React, { useMemo } from "react";
import * as THREE from "three";
import { getUltraTextures } from "../../textures/ultraTextures";
import { FloatingItem, HeldItemType } from "./MinecraftCharacters";

const SILHOUETTE_COLOR = "#0E1015";

// ============================================================================
// ARTICULATED BENDABLE CHICKEN (2-segment bent knees, dynamic body tilt, neck/head crane!)
// Designed from hook_forensics_24f.jpg to match MoshiLab's expressive Blender/Mine-imator rig!
// ============================================================================
export const ArticulatedChicken: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  silhouette?: boolean;
  runPhase?: number;
  bodyPitch?: number; // Negative = chest tilted UP (S01 sprint), Positive = diving forward/back
  neckPitch?: number; // Positive = dipping down to peck seeds (S07), Negative = looking up (S06)
  headYaw?: number;   // Left/right crane looking at Steve's seeds (S05 OTS!)
  wingSpread?: number;
  wingSweepBack?: number;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  silhouette = false,
  runPhase = 0,
  bodyPitch = 0,
  neckPitch = 0,
  headYaw = 0,
  wingSpread = 0.25,
  wingSweepBack = 0,
}) => {
  const tex = getUltraTextures();
  const whiteMat = useMemo(
    () =>
      silhouette
        ? new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR })
        : new THREE.MeshStandardMaterial({ color: "#F6F7FA", roughness: 0.72 }),
    [silhouette]
  );
  const beakMat = useMemo(
    () =>
      silhouette
        ? new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR })
        : new THREE.MeshStandardMaterial({ color: "#E8A030", roughness: 0.58 }),
    [silhouette]
  );
  const wattleMat = useMemo(
    () =>
      silhouette
        ? new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR })
        : new THREE.MeshStandardMaterial({ color: "#D62222", roughness: 0.55 }),
    [silhouette]
  );
  const legMat = useMemo(
    () =>
      silhouette
        ? new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR })
        : new THREE.MeshStandardMaterial({ color: "#EDBE38", roughness: 0.62 }),
    [silhouette]
  );

  const headMaterials = useMemo(() => {
    if (silhouette) return new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR });
    const side = new THREE.MeshStandardMaterial({ color: "#F6F7FA", roughness: 0.72 });
    const face = new THREE.MeshStandardMaterial({ map: tex.chickenFace, roughness: 0.66 });
    return [side, side, side, side, face, side];
  }, [silhouette, tex]);

  // 2-segment knee-bendable running legs (exact match to S01 t=00.00-01.50!)
  const strideL = Math.sin(runPhase * 1.4);
  const strideR = Math.sin(runPhase * 1.4 + Math.PI);
  const hipL = strideL * 0.75;
  const kneeL = Math.max(0.12, -strideL * 0.95 + 0.45);
  const hipR = strideR * 0.75;
  const kneeR = Math.max(0.12, -strideR * 0.95 + 0.45);
  const wingFlap = Math.sin(runPhase * 2.4) * 0.35;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Contact AO shadow under Chicken */}
      {!silhouette && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <planeGeometry args={[1.1, 1.1]} />
          <meshBasicMaterial map={tex.contactAO} transparent depthWrite={false} />
        </mesh>
      )}

      {/* Pelvis / Torso Pivot with Body Pitch */}
      <group position={[0, 0.54, 0]} rotation={[bodyPitch, 0, 0]}>
        {/* Main Body */}
        <mesh material={whiteMat} castShadow={!silhouette} receiveShadow={!silhouette}>
          <boxGeometry args={[0.56, 0.52, 0.8]} />
        </mesh>

        {/* Articulated Neck + Head Group */}
        <group position={[0, 0.24, 0.34]} rotation={[neckPitch, headYaw, 0]}>
          <mesh position={[0, 0.22, 0.08]} material={headMaterials} castShadow={!silhouette}>
            <boxGeometry args={[0.38, 0.48, 0.36]} />
          </mesh>
          {/* Beak */}
          <mesh position={[0, 0.17, 0.34]} material={beakMat} castShadow={!silhouette}>
            <boxGeometry args={[0.24, 0.14, 0.24]} />
          </mesh>
          {/* Red Wattle */}
          <mesh position={[0, 0.04, 0.29]} material={wattleMat} castShadow={!silhouette}>
            <boxGeometry args={[0.14, 0.17, 0.14]} />
          </mesh>
        </group>

        {/* Articulated Flapping / Swept-Back Wings */}
        <group
          position={[-0.31, 0.16, -0.02]}
          rotation={[wingSweepBack, 0, -(wingSpread + Math.abs(wingFlap))]}
        >
          <mesh position={[-0.04, -0.18, 0]} material={whiteMat} castShadow={!silhouette}>
            <boxGeometry args={[0.09, 0.42, 0.58]} />
          </mesh>
        </group>
        <group
          position={[0.31, 0.16, -0.02]}
          rotation={[wingSweepBack, 0, wingSpread + Math.abs(wingFlap)]}
        >
          <mesh position={[0.04, -0.18, 0]} material={whiteMat} castShadow={!silhouette}>
            <boxGeometry args={[0.09, 0.42, 0.58]} />
          </mesh>
        </group>
      </group>

      {/* Left 2-Segment Bent-Knee Leg */}
      <group position={[-0.14, 0.38, 0.02]} rotation={[hipL, 0, 0]}>
        <mesh position={[0, -0.09, 0]} material={legMat}>
          <boxGeometry args={[0.065, 0.2, 0.065]} />
        </mesh>
        <group position={[0, -0.18, 0]} rotation={[kneeL, 0, 0]}>
          <mesh position={[0, -0.09, 0]} material={legMat}>
            <boxGeometry args={[0.06, 0.2, 0.06]} />
          </mesh>
          <mesh position={[0, -0.19, 0.07]} material={legMat}>
            <boxGeometry args={[0.19, 0.045, 0.22]} />
          </mesh>
        </group>
      </group>

      {/* Right 2-Segment Bent-Knee Leg */}
      <group position={[0.14, 0.38, 0.02]} rotation={[hipR, 0, 0]}>
        <mesh position={[0, -0.09, 0]} material={legMat}>
          <boxGeometry args={[0.065, 0.2, 0.065]} />
        </mesh>
        <group position={[0, -0.18, 0]} rotation={[kneeR, 0, 0]}>
          <mesh position={[0, -0.09, 0]} material={legMat}>
            <boxGeometry args={[0.06, 0.2, 0.06]} />
          </mesh>
          <mesh position={[0, -0.19, 0.07]} material={legMat}>
            <boxGeometry args={[0.19, 0.045, 0.22]} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

// ============================================================================
// ARTICULATED BENDABLE BABY ZOMBIE (2-segment elbows, torso lean, sword pose control!)
// ============================================================================
export const ArticulatedBabyZombie: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  silhouette?: boolean;
  runPhase?: number;
  torsoPitch?: number;
  headPitch?: number;
  headYaw?: number;
  headRoll?: number;
  rightArmRot?: [number, number, number];
  rightElbowBend?: number;
  leftArmRot?: [number, number, number];
  leftElbowBend?: number;
  heldItem?: HeldItemType;
  swordRot?: [number, number, number];
  seated?: boolean;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  silhouette = false,
  runPhase = 0,
  torsoPitch = 0,
  headPitch = 0,
  headYaw = 0,
  headRoll = 0,
  rightArmRot = [-1.2, 0, 0],
  rightElbowBend = -0.35,
  leftArmRot = [-1.1, 0, 0],
  leftElbowBend = -0.25,
  heldItem = "sword",
  swordRot = [0.4, 0, 0],
  seated = true,
}) => {
  const tex = getUltraTextures();
  const skinMat = useMemo(
    () =>
      silhouette
        ? new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR })
        : new THREE.MeshStandardMaterial({
            map: tex.zombieSkin.map,
            bumpMap: tex.zombieSkin.bumpMap,
            bumpScale: 0.028,
            roughness: 0.72,
          }),
    [silhouette, tex]
  );
  const shirtMat = useMemo(
    () =>
      silhouette
        ? new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR })
        : new THREE.MeshStandardMaterial({ color: "#1DBAC8", roughness: 0.7 }),
    [silhouette]
  );
  const pantsMat = useMemo(
    () =>
      silhouette
        ? new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR })
        : new THREE.MeshStandardMaterial({ color: "#45399C", roughness: 0.8 }),
    [silhouette]
  );

  const headMaterials = useMemo(() => {
    if (silhouette) return new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR });
    const side = new THREE.MeshStandardMaterial({
      map: tex.zombieSkin.map,
      bumpMap: tex.zombieSkin.bumpMap,
      bumpScale: 0.025,
      roughness: 0.72,
    });
    const face = new THREE.MeshStandardMaterial({ map: tex.zombieFace, roughness: 0.65 });
    return [side, side, side, side, face, side];
  }, [silhouette, tex]);

  const eyeGlowMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#FFFFFF",
        emissive: "#FFFFE6",
        emissiveIntensity: 2.3,
        toneMapped: false,
      }),
    []
  );

  const legSwing = seated ? 0 : Math.sin(runPhase) * 0.55;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Upper Body Pivot with Torso Lean */}
      <group position={[0, 0.28, 0]} rotation={[torsoPitch, 0, 0]}>
        {/* Torso */}
        <mesh position={[0, 0.24, 0]} material={shirtMat} castShadow={!silhouette} receiveShadow={!silhouette}>
          <boxGeometry args={[0.42, 0.46, 0.24]} />
        </mesh>

        {/* Oversized Expressive Baby Zombie Head */}
        <group position={[0, 0.78, 0]} rotation={[headPitch, headYaw, headRoll]}>
          <mesh material={headMaterials} castShadow={!silhouette} receiveShadow={!silhouette}>
            <boxGeometry args={[0.72, 0.72, 0.72]} />
          </mesh>
          {/* 3D Extruded Angry Eyebrows */}
          {!silhouette && (
            <>
              <mesh position={[-0.17, 0.05, 0.368]} rotation={[0, 0, -0.22]} castShadow>
                <boxGeometry args={[0.23, 0.075, 0.03]} />
                <meshStandardMaterial color="#365E21" roughness={0.74} />
              </mesh>
              <mesh position={[0.17, 0.05, 0.368]} rotation={[0, 0, 0.22]} castShadow>
                <boxGeometry args={[0.23, 0.075, 0.03]} />
                <meshStandardMaterial color="#365E21" roughness={0.74} />
              </mesh>
            </>
          )}
          {/* Crisp Glowing Silhouette Eyes on front-right & side-left so they shine at 3/4 & side profile! */}
          {silhouette && (
            <>
              <mesh position={[-0.14, -0.02, 0.365]} material={eyeGlowMat}>
                <boxGeometry args={[0.085, 0.07, 0.01]} />
              </mesh>
              <mesh position={[0.14, -0.02, 0.365]} material={eyeGlowMat}>
                <boxGeometry args={[0.085, 0.07, 0.01]} />
              </mesh>
              <mesh position={[-0.365, -0.02, 0.2]} material={eyeGlowMat}>
                <boxGeometry args={[0.01, 0.07, 0.075]} />
              </mesh>
              <mesh position={[-0.365, -0.02, 0.01]} material={eyeGlowMat}>
                <boxGeometry args={[0.01, 0.07, 0.075]} />
              </mesh>
            </>
          )}
        </group>

        {/* Left 2-Segment Bendable Arm */}
        <group position={[-0.31, 0.38, 0]} rotation={leftArmRot}>
          <mesh position={[0, -0.11, 0]} material={skinMat} castShadow={!silhouette}>
            <boxGeometry args={[0.19, 0.24, 0.19]} />
          </mesh>
          <group position={[0, -0.22, 0]} rotation={[leftElbowBend, 0, 0]}>
            <mesh position={[0, -0.11, 0]} material={skinMat} castShadow={!silhouette}>
              <boxGeometry args={[0.18, 0.24, 0.18]} />
            </mesh>
          </group>
        </group>

        {/* Right 2-Segment Bendable Arm + Custom Sword/Item Orientation */}
        <group position={[0.31, 0.38, 0]} rotation={rightArmRot}>
          <mesh position={[0, -0.11, 0]} material={skinMat} castShadow={!silhouette}>
            <boxGeometry args={[0.19, 0.24, 0.19]} />
          </mesh>
          <group position={[0, -0.22, 0]} rotation={[rightElbowBend, 0, 0]}>
            <mesh position={[0, -0.11, 0]} material={skinMat} castShadow={!silhouette}>
              <boxGeometry args={[0.18, 0.24, 0.18]} />
            </mesh>
            {heldItem !== "none" && (
              <FloatingItem
                type={heldItem}
                position={[0, -0.22, 0.06]}
                rotation={swordRot}
                scale={heldItem === "sword" ? 1.18 : 0.95}
                silhouette={silhouette}
                bobPhase={runPhase}
              />
            )}
          </group>
        </group>
      </group>

      {/* Seated Straddling Legs or Running Legs */}
      <group
        position={[-0.14, 0.24, 0]}
        rotation={[seated ? -0.95 : legSwing, 0, seated ? -0.32 : 0]}
      >
        <mesh position={[0, -0.14, 0]} material={pantsMat} castShadow={!silhouette}>
          <boxGeometry args={[0.18, 0.32, 0.18]} />
        </mesh>
      </group>
      <group
        position={[0.14, 0.24, 0]}
        rotation={[seated ? -0.95 : -legSwing, 0, seated ? 0.32 : 0]}
      >
        <mesh position={[0, -0.14, 0]} material={pantsMat} castShadow={!silhouette}>
          <boxGeometry args={[0.18, 0.32, 0.18]} />
        </mesh>
      </group>
    </group>
  );
};

// ============================================================================
// ARTICULATED CHICKEN JOCKEY COMPOSITE
// ============================================================================
export const ArticulatedChickenJockey: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  silhouette?: boolean;
  runPhase?: number;
  bounceAmp?: number;
  bodyPitch?: number;
  neckPitch?: number;
  headYaw?: number;
  wingSpread?: number;
  wingSweepBack?: number;
  zombieTorsoPitch?: number;
  zombieHeadPitch?: number;
  zombieHeadYaw?: number;
  zombieHeadRoll?: number;
  rightArmRot?: [number, number, number];
  rightElbowBend?: number;
  leftArmRot?: [number, number, number];
  swordRot?: [number, number, number];
  heldItem?: HeldItemType;
  zombieSlideForward?: number;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  silhouette = false,
  runPhase = 0,
  bounceAmp = 0.09,
  bodyPitch = 0,
  neckPitch = 0,
  headYaw = 0,
  wingSpread = 0.25,
  wingSweepBack = 0,
  zombieTorsoPitch = 0,
  zombieHeadPitch = 0,
  zombieHeadYaw = 0,
  zombieHeadRoll = 0,
  rightArmRot = [-1.2, 0, 0],
  rightElbowBend = -0.35,
  leftArmRot = [-1.05, 0, 0],
  swordRot = [0.4, 0, 0],
  heldItem = "sword",
  zombieSlideForward = 0,
}) => {
  const bounce = Math.abs(Math.sin(runPhase * 1.4)) * bounceAmp;
  return (
    <group position={[position[0], position[1] + bounce, position[2]]} rotation={rotation} scale={scale}>
      <ArticulatedChicken
        silhouette={silhouette}
        runPhase={runPhase}
        bodyPitch={bodyPitch}
        neckPitch={neckPitch}
        headYaw={headYaw}
        wingSpread={wingSpread}
        wingSweepBack={wingSweepBack}
      />
      <ArticulatedBabyZombie
        position={[0, 0.66 - zombieSlideForward * 0.14, -0.04 + zombieSlideForward * 0.35]}
        scale={0.88}
        silhouette={silhouette}
        runPhase={runPhase}
        torsoPitch={zombieTorsoPitch + bodyPitch * 0.45}
        headPitch={zombieHeadPitch}
        headYaw={zombieHeadYaw}
        headRoll={zombieHeadRoll}
        rightArmRot={rightArmRot}
        rightElbowBend={rightElbowBend}
        leftArmRot={leftArmRot}
        swordRot={swordRot}
        heldItem={heldItem}
        seated
      />
    </group>
  );
};

// ============================================================================
// ARTICULATED STEVE (Bendable elbows & knees, offers/tosses green seeds cleanly!)
// ============================================================================
export const ArticulatedSteve: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  sitting?: boolean;
  torsoYaw?: number;
  headYaw?: number;
  rightArmRot?: [number, number, number];
  rightElbowBend?: number;
  leftArmRot?: [number, number, number];
  heldItem?: HeldItemType;
  runPhase?: number;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  sitting = true,
  torsoYaw = 0,
  headYaw = 0,
  rightArmRot = [-1.45, 0, 0],
  rightElbowBend = -0.25,
  leftArmRot = [-0.4, 0, 0],
  heldItem = "seeds",
  runPhase = 0,
}) => {
  const tex = getUltraTextures();
  const skinMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#CE9C7E", roughness: 0.72 }), []);
  const hairMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#4A3121", roughness: 0.78 }), []);
  const shirtMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#01C7DA", roughness: 0.68 }), []);
  const pantsMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#4B3AC4", roughness: 0.78 }), []);

  const headMaterials = useMemo(() => {
    const hair = new THREE.MeshStandardMaterial({ color: "#4A3121", roughness: 0.78 });
    const skin = new THREE.MeshStandardMaterial({ color: "#CE9C7E", roughness: 0.72 });
    const face = new THREE.MeshStandardMaterial({ map: tex.steveFace, roughness: 0.68 });
    return [hair, hair, hair, skin, face, hair];
  }, [tex]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <planeGeometry args={[1.35, 1.35]} />
        <meshBasicMaterial map={tex.contactAO} transparent depthWrite={false} />
      </mesh>
      <group position={[0, sitting ? 0.52 : 0.8, 0]} rotation={[0, torsoYaw, 0]}>
        {/* Torso */}
        <mesh position={[0, 0.44, 0]} material={shirtMat} castShadow receiveShadow>
          <boxGeometry args={[0.62, 0.88, 0.34]} />
        </mesh>
        {/* Head + 3D Extruded Hair Cap */}
        <group position={[0, 1.18, 0]} rotation={[0, headYaw, 0]}>
          <mesh material={headMaterials} castShadow receiveShadow>
            <boxGeometry args={[0.62, 0.62, 0.62]} />
          </mesh>
          <mesh position={[0, 0.3, 0]} material={hairMat} castShadow>
            <boxGeometry args={[0.66, 0.08, 0.66]} />
          </mesh>
        </group>
        {/* Left Bendable Arm */}
        <group position={[-0.45, 0.76, 0]} rotation={leftArmRot}>
          <mesh position={[0, -0.17, 0]} material={shirtMat} castShadow>
            <boxGeometry args={[0.27, 0.38, 0.27]} />
          </mesh>
          <mesh position={[0, -0.52, 0]} material={skinMat} castShadow>
            <boxGeometry args={[0.25, 0.42, 0.25]} />
          </mesh>
        </group>
        {/* Right Bendable Arm + Held Item */}
        <group position={[0.45, 0.76, 0]} rotation={rightArmRot}>
          <mesh position={[0, -0.17, 0]} material={shirtMat} castShadow>
            <boxGeometry args={[0.27, 0.38, 0.27]} />
          </mesh>
          <group position={[0, -0.36, 0]} rotation={[rightElbowBend, 0, 0]}>
            <mesh position={[0, -0.2, 0]} material={skinMat} castShadow>
              <boxGeometry args={[0.25, 0.42, 0.25]} />
            </mesh>
            {heldItem !== "none" && (
              <FloatingItem
                type={heldItem}
                position={[0, -0.44, 0.14]}
                rotation={[1.1, 0, 0]}
                scale={1.08}
                bobPhase={runPhase}
              />
            )}
          </group>
        </group>
      </group>
      {/* 2-Segment Seated or Standing Legs */}
      <group position={[-0.16, sitting ? 0.46 : 0.8, 0]} rotation={[sitting ? -1.45 : 0, 0, 0]}>
        <mesh position={[0, -0.22, 0]} material={pantsMat} castShadow>
          <boxGeometry args={[0.29, 0.46, 0.29]} />
        </mesh>
        <group position={[0, -0.42, 0]} rotation={[sitting ? 0.95 : 0, 0, 0]}>
          <mesh position={[0, -0.2, 0]} material={pantsMat} castShadow>
            <boxGeometry args={[0.28, 0.42, 0.28]} />
          </mesh>
        </group>
      </group>
      <group position={[0.16, sitting ? 0.46 : 0.8, 0]} rotation={[sitting ? -1.45 : 0, 0, 0]}>
        <mesh position={[0, -0.22, 0]} material={pantsMat} castShadow>
          <boxGeometry args={[0.29, 0.46, 0.29]} />
        </mesh>
        <group position={[0, -0.42, 0]} rotation={[sitting ? 0.95 : 0, 0, 0]}>
          <mesh position={[0, -0.2, 0]} material={pantsMat} castShadow>
            <boxGeometry args={[0.28, 0.42, 0.28]} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

// Proper Proportioned Adult Zombie (for Mob Squad in H1B t=02.15–03.95s)
export const AdultZombie: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  lean?: number;
  runPhase?: number;
}> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, lean = 0.25, runPhase = 0 }) => {
  const tex = getUltraTextures();
  const skinMat = useMemo(
    () => new THREE.MeshStandardMaterial({ map: tex.zombieSkin.map, roughness: 0.74 }),
    [tex]
  );
  const headMats = useMemo(() => {
    const s = new THREE.MeshStandardMaterial({ map: tex.zombieSkin.map, roughness: 0.74 });
    const f = new THREE.MeshStandardMaterial({ map: tex.zombieFace, roughness: 0.68 });
    return [s, s, s, s, f, s];
  }, [tex]);
  const shirtMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1AA8B8", roughness: 0.72 }), []);
  const pantsMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#443898", roughness: 0.8 }), []);
  const swing = Math.sin(runPhase) * 0.4;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <group position={[0, 0.82, 0]} rotation={[lean, 0, 0]}>
        <mesh position={[0, 0.44, 0]} material={shirtMat} castShadow>
          <boxGeometry args={[0.58, 0.86, 0.32]} />
        </mesh>
        <mesh position={[0, 1.15, 0]} material={headMats} castShadow>
          <boxGeometry args={[0.56, 0.56, 0.56]} />
        </mesh>
        <mesh position={[-0.42, 0.72, 0.32]} rotation={[-1.45, 0, 0]} material={skinMat} castShadow>
          <boxGeometry args={[0.24, 0.78, 0.24]} />
        </mesh>
        <mesh position={[0.42, 0.72, 0.32]} rotation={[-1.45, 0, 0]} material={skinMat} castShadow>
          <boxGeometry args={[0.24, 0.78, 0.24]} />
        </mesh>
      </group>
      <mesh position={[-0.15, 0.42, 0]} rotation={[swing, 0, 0]} material={pantsMat} castShadow>
        <boxGeometry args={[0.26, 0.82, 0.26]} />
      </mesh>
      <mesh position={[0.15, 0.42, 0]} rotation={[-swing, 0, 0]} material={pantsMat} castShadow>
        <boxGeometry args={[0.26, 0.82, 0.26]} />
      </mesh>
    </group>
  );
};
