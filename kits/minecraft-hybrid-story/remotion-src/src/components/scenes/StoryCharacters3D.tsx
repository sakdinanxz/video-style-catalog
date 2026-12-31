import React, { useMemo } from "react";
import * as THREE from "three";
import { getUltraTextures } from "../../textures/ultraTextures";
import { UltraMinecraftLantern } from "../UltraShaderPipeline";

// Extra props & characters directly decoded from user's 3 reference clips:
// - ArticulatedVillager3D (11.41 ECU green darting pupils + 3D extruded nose casting diagonal cheek shadow + crossed arms!)
// - TargetBlock3D (11.41 iconic red-and-white village target block on oak post!)
// - SpruceCabin3D (11.40 flat deadpan cabin facade with 2 warm hanging lanterns flanking wooden door!)
// - HoppingChicken3D (11.39 comical Minecraft chicken hopping onto Hero's goggles!)

function makePixelCanvasTex(
  size: number,
  draw: (g: CanvasRenderingContext2D) => void
): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const g = c.getContext("2d")!;
  g.imageSmoothingEnabled = false;
  draw(g);
  const t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

let cachedStoryTex: {
  targetSide: THREE.CanvasTexture;
  villagerSkinFace: THREE.CanvasTexture;
  spruceDoor: THREE.CanvasTexture;
} | null = null;

function getStoryTextures() {
  if (cachedStoryTex) return cachedStoryTex;

  // Authentic Minecraft Target Block (seen on left in 11.41 t=03.00!)
  const targetSide = makePixelCanvasTex(16, (g) => {
    g.fillStyle = "#F4ECE0";
    g.fillRect(0, 0, 16, 16);
    g.fillStyle = "#B83028";
    g.fillRect(1, 1, 14, 14);
    g.fillStyle = "#F4ECE0";
    g.fillRect(3, 3, 10, 10);
    g.fillStyle = "#C4332A";
    g.fillRect(5, 5, 6, 6);
    g.fillStyle = "#F4ECE0";
    g.fillRect(6, 6, 4, 4);
    g.fillStyle = "#B83028";
    g.fillRect(7, 7, 2, 2);
  });

  // Villager Face Base (warm peach forehead + shaded cheeks, matching 11.41 ECU #C88C6B / #B27658!)
  const villagerSkinFace = makePixelCanvasTex(8, (g) => {
    g.fillStyle = "#C98C6C";
    g.fillRect(0, 0, 8, 10);
    g.fillStyle = "#D49878";
    g.fillRect(1, 1, 6, 3);
    // Shaded side beard/jaw band just like 11.41 ECU!
    g.fillStyle = "#A4694B";
    g.fillRect(0, 6, 8, 4);
    g.fillStyle = "#BA7C5D";
    g.fillRect(2, 6, 4, 3);
    // Subtle dark mouth corners flanking nose
    g.fillStyle = "#6F3E28";
    g.fillRect(2, 8, 1, 1);
    g.fillRect(5, 8, 1, 1);
  });

  const spruceDoor = makePixelCanvasTex(16, (g) => {
    g.fillStyle = "#5B3C22";
    g.fillRect(0, 0, 16, 16);
    g.fillStyle = "#4A2F18";
    for (let x = 0; x < 16; x += 4) g.fillRect(x, 0, 1, 16);
    g.fillStyle = "#3B2412";
    g.fillRect(0, 3, 16, 1);
    g.fillRect(0, 12, 16, 1);
    g.fillStyle = "#94A3B8";
    g.fillRect(12, 8, 2, 2);
  });

  cachedStoryTex = { targetSide, villagerSkinFace, spruceDoor };
  return cachedStoryTex;
}

// ============================================================================
// ARTICULATED 3D VILLAGER (Modeled directly from 11.41 ECU & 11.40 Staging!)
// ============================================================================
export const ArticulatedVillager3D: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  headPitch?: number;
  headYaw?: number;
  pupilX?: number; // -1..+1 live green emerald pupil tracking!
  pupilY?: number;
  browY?: number;
  browTilt?: number;
  robeColor?: string;
  trimColor?: string;
  nodPhase?: number;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  headPitch = 0,
  headYaw = 0,
  pupilX = 0,
  pupilY = 0,
  browY = 0,
  browTilt = 0,
  robeColor = "#7B5036",
  trimColor = "#5E3B25",
  nodPhase = 0,
}) => {
  const tex = getUltraTextures();
  const stex = getStoryTextures();

  const skinMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#C98C6C", roughness: 0.72 }),
    []
  );
  const noseMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#C68362", roughness: 0.68 }),
    []
  );
  const browMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#3A2212", roughness: 0.8 }),
    []
  );
  const scleraMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#F8FAFC", roughness: 0.4 }),
    []
  );
  const greenPupilMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#229622", roughness: 0.35 }),
    []
  );
  const robeMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: robeColor, roughness: 0.82 }),
    [robeColor]
  );
  const trimMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: trimColor, roughness: 0.85 }),
    [trimColor]
  );
  const headMats = useMemo(() => {
    const s = new THREE.MeshStandardMaterial({ color: "#C28464", roughness: 0.74 });
    const f = new THREE.MeshStandardMaterial({
      map: stex.villagerSkinFace,
      roughness: 0.7,
    });
    return [s, s, s, s, f, s];
  }, [stex]);

  const pOffX = THREE.MathUtils.clamp(pupilX, -1, 1) * 0.045;
  const pOffY = THREE.MathUtils.clamp(pupilY, -1, 1) * 0.03;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Contact AO Shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <planeGeometry args={[1.25, 1.25]} />
        <meshBasicMaterial map={tex.contactAO} transparent depthWrite={false} />
      </mesh>

      {/* Villager Robe Body + Lower Skirt */}
      <mesh position={[0, 0.78, 0]} material={robeMat} castShadow receiveShadow>
        <boxGeometry args={[0.64, 1.32, 0.44]} />
      </mesh>
      {/* Belt & Robe Hem Trim */}
      <mesh position={[0, 0.66, 0]} material={trimMat} castShadow>
        <boxGeometry args={[0.68, 0.14, 0.48]} />
      </mesh>
      {/* Boots peeking underneath */}
      <mesh position={[-0.16, 0.12, 0]} material={trimMat} castShadow>
        <boxGeometry args={[0.24, 0.24, 0.28]} />
      </mesh>
      <mesh position={[0.16, 0.12, 0]} material={trimMat} castShadow>
        <boxGeometry args={[0.24, 0.24, 0.28]} />
      </mesh>

      {/* Iconic Crossed Villager Arms (11.40 & 11.41!) */}
      <group position={[0, 1.08, 0.22]} rotation={[-0.65, 0, 0]}>
        <mesh position={[-0.36, -0.14, 0.02]} material={robeMat} castShadow>
          <boxGeometry args={[0.24, 0.52, 0.24]} />
        </mesh>
        <mesh position={[0.36, -0.14, 0.02]} material={robeMat} castShadow>
          <boxGeometry args={[0.24, 0.52, 0.24]} />
        </mesh>
        <mesh position={[0, -0.32, 0.08]} material={robeMat} castShadow>
          <boxGeometry args={[0.76, 0.25, 0.26]} />
        </mesh>
      </group>

      {/* Tall Villager Head + Iconic 3D Extruded Nose + Darting Green Pupils! */}
      <group
        position={[0, 1.82, 0]}
        rotation={[headPitch + Math.sin(nodPhase) * 0.12, headYaw, 0]}
      >
        <mesh material={headMats} castShadow receiveShadow>
          <boxGeometry args={[0.64, 0.82, 0.64]} />
        </mesh>

        {/* Left & Right Large White Sclera + Emerald Green Pupils (Direct from 11.41 ECU!) */}
        <mesh position={[-0.17, 0.04, 0.324]} material={scleraMat}>
          <boxGeometry args={[0.18, 0.18, 0.012]} />
        </mesh>
        <mesh position={[-0.17 + pOffX, 0.04 + pOffY, 0.332]} material={greenPupilMat}>
          <boxGeometry args={[0.068, 0.082, 0.012]} />
        </mesh>

        <mesh position={[0.17, 0.04, 0.324]} material={scleraMat}>
          <boxGeometry args={[0.18, 0.18, 0.012]} />
        </mesh>
        <mesh position={[0.17 + pOffX, 0.04 + pOffY, 0.332]} material={greenPupilMat}>
          <boxGeometry args={[0.068, 0.082, 0.012]} />
        </mesh>

        {/* Iconic Thick Villager Unibrow (Moves & tilts cleanly!) */}
        <mesh
          position={[0, 0.2 + browY, 0.336]}
          rotation={[0, 0, browTilt]}
          material={browMat}
          castShadow
        >
          <boxGeometry args={[0.52, 0.075, 0.032]} />
        </mesh>

        {/* Iconic Extruded 3D Villager Nose (Casts real sharp diagonal shadow across cheek in 11.41 ECU!) */}
        <mesh position={[0, -0.18, 0.39]} material={noseMat} castShadow receiveShadow>
          <boxGeometry args={[0.16, 0.36, 0.18]} />
        </mesh>
      </group>
    </group>
  );
};

// ============================================================================
// MINECRAFT TARGET BLOCK ON OAK FENCE POST (Direct from 11.41 Village Left!)
// ============================================================================
export const TargetBlock3D: React.FC<{
  position: [number, number, number];
}> = ({ position }) => {
  const tex = getUltraTextures();
  const stex = getStoryTextures();
  const targetMat = useMemo(
    () => new THREE.MeshStandardMaterial({ map: stex.targetSide, roughness: 0.78 }),
    [stex]
  );
  const postMat = useMemo(
    () => new THREE.MeshStandardMaterial({ map: tex.oakLog.map, roughness: 0.85 }),
    [tex]
  );
  return (
    <group position={position}>
      <mesh position={[0, 0.55, 0]} material={postMat} castShadow receiveShadow>
        <boxGeometry args={[0.24, 1.1, 0.24]} />
      </mesh>
      <mesh position={[0, 1.55, 0]} material={targetMat} castShadow receiveShadow>
        <boxGeometry args={[0.96, 0.96, 0.96]} />
      </mesh>
    </group>
  );
};

// ============================================================================
// DEADPAN SYMMETRICAL SPRUCE CABIN WITH 2 WARM LANTERNS (Direct from 11.40 t=11.90!)
// ============================================================================
export const SpruceCabin3D: React.FC<{
  position?: [number, number, number];
}> = ({ position = [0, 0, 0] }) => {
  const tex = getUltraTextures();
  const stex = getStoryTextures();

  const logMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: tex.oakLog.map,
        color: "#6C4A2E",
        roughness: 0.86,
      }),
    [tex]
  );
  const plankMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: tex.spruceRoof.map,
        roughness: 0.84,
      }),
    [tex]
  );
  const doorMat = useMemo(
    () => new THREE.MeshStandardMaterial({ map: stex.spruceDoor, roughness: 0.82 }),
    [stex]
  );

  return (
    <group position={position}>
      {/* Main Cabin Wall */}
      <mesh position={[0, 2.5, -1.2]} material={plankMat} castShadow receiveShadow>
        <boxGeometry args={[7.2, 5.0, 2.4]} />
      </mesh>
      {/* Left & Right Framing Log Pillars */}
      <mesh position={[-2.6, 2.4, 0.25]} material={logMat} castShadow receiveShadow>
        <boxGeometry args={[1.4, 4.8, 1.4]} />
      </mesh>
      <mesh position={[2.6, 2.4, 0.25]} material={logMat} castShadow receiveShadow>
        <boxGeometry args={[1.4, 4.8, 1.4]} />
      </mesh>
      {/* Stepped Porch Stairs */}
      <mesh position={[0, 0.22, 0.65]} material={plankMat} castShadow receiveShadow>
        <boxGeometry args={[4.4, 0.44, 1.4]} />
      </mesh>
      <mesh position={[0, 0.62, 0.3]} material={plankMat} castShadow receiveShadow>
        <boxGeometry args={[3.8, 0.38, 0.9]} />
      </mesh>
      {/* Center Spruce Door */}
      <mesh position={[0, 1.75, 0.04]} material={doorMat} castShadow receiveShadow>
        <boxGeometry args={[1.2, 2.1, 0.14]} />
      </mesh>
      {/* Overhanging Roof Eave */}
      <mesh position={[0, 5.2, -0.3]} material={logMat} castShadow receiveShadow>
        <boxGeometry args={[8.4, 0.9, 4.2]} />
      </mesh>
      {/* Two Iconic Hanging Warm Lanterns Flanking the Door (exact 11.40 framing!) */}
      <UltraMinecraftLantern position={[-1.35, 3.05, 0.45]} scale={0.9} lightIntensity={5.5} />
      <UltraMinecraftLantern position={[1.35, 3.05, 0.45]} scale={0.9} lightIntensity={5.5} />
    </group>
  );
};

// ============================================================================
// COMICAL HOPPING 3D MINECRAFT CHICKEN (Direct nod to 11.39 t=22.00-25.00!)
// ============================================================================
export const HoppingChicken3D: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  flapPhase?: number;
  headTilt?: number;
}> = ({
  position,
  rotation = [0, 0, 0],
  scale = 0.72,
  flapPhase = 0,
  headTilt = 0.12,
}) => {
  const whiteMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#F8FAFC", roughness: 0.7 }),
    []
  );
  const beakMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#F59E0B", roughness: 0.55 }),
    []
  );
  const wattleMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#DC2626", roughness: 0.55 }),
    []
  );
  const legMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#EAB308", roughness: 0.6 }),
    []
  );
  const eyeMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#111827", roughness: 0.4 }),
    []
  );

  const wingFlap = Math.abs(Math.sin(flapPhase * 5.0)) * 0.75;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Body */}
      <mesh position={[0, 0.44, 0]} material={whiteMat} castShadow>
        <boxGeometry args={[0.48, 0.44, 0.68]} />
      </mesh>
      {/* Cute Tilted Head + Beak + Red Wattle */}
      <group position={[0, 0.68, 0.28]} rotation={[0, 0, headTilt]}>
        <mesh position={[0, 0.18, 0]} material={whiteMat} castShadow>
          <boxGeometry args={[0.34, 0.42, 0.32]} />
        </mesh>
        <mesh position={[-0.1, 0.22, 0.165]} material={eyeMat}>
          <boxGeometry args={[0.06, 0.08, 0.015]} />
        </mesh>
        <mesh position={[0.1, 0.22, 0.165]} material={eyeMat}>
          <boxGeometry args={[0.06, 0.08, 0.015]} />
        </mesh>
        <mesh position={[0, 0.13, 0.22]} material={beakMat} castShadow>
          <boxGeometry args={[0.24, 0.12, 0.2]} />
        </mesh>
        <mesh position={[0, 0.02, 0.19]} material={wattleMat} castShadow>
          <boxGeometry args={[0.13, 0.14, 0.12]} />
        </mesh>
      </group>
      {/* Flapping Wings */}
      <group position={[-0.26, 0.52, 0]} rotation={[0, 0, -(0.2 + wingFlap)]}>
        <mesh position={[-0.04, -0.15, 0]} material={whiteMat} castShadow>
          <boxGeometry args={[0.08, 0.34, 0.48]} />
        </mesh>
      </group>
      <group position={[0.26, 0.52, 0]} rotation={[0, 0, 0.2 + wingFlap]}>
        <mesh position={[0.04, -0.15, 0]} material={whiteMat} castShadow>
          <boxGeometry args={[0.08, 0.34, 0.48]} />
        </mesh>
      </group>
      {/* Legs */}
      <mesh position={[-0.11, 0.12, 0]} material={legMat}>
        <boxGeometry args={[0.06, 0.24, 0.06]} />
      </mesh>
      <mesh position={[0.11, 0.12, 0]} material={legMat}>
        <boxGeometry args={[0.06, 0.24, 0.06]} />
      </mesh>
    </group>
  );
};
