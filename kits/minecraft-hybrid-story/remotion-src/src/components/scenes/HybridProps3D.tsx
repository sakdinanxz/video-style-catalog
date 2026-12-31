import React, { useMemo } from "react";
import * as THREE from "three";
import { getUltraTextures } from "../../textures/ultraTextures";

// Upgraded Bare-Bones / Iris-Calibrated Voxel Textures + 3D Skin Layers + Cape Emblem
// Calibrated from real in-game footage (11.39 Create Cherry Night, 11.40 Snow Village, 11.41 Bare Bones Daylight Village)
let cachedHybridTex: {
  craftingTop: THREE.CanvasTexture;
  craftingSide: THREE.CanvasTexture;
  ironBlock: THREE.CanvasTexture;
  obsidianBlock: THREE.CanvasTexture;
  bareGrassTop: THREE.CanvasTexture;
  bareDirtPath: THREE.CanvasTexture;
  bareCobble: THREE.CanvasTexture;
  oakLeaves: THREE.CanvasTexture;
  cherryLeaves: THREE.CanvasTexture;
  heroFaceBase: THREE.CanvasTexture;
  capeEmblem: THREE.CanvasTexture;
} | null = null;

function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function makeNearestTex(
  size: number,
  draw: (ctx: CanvasRenderingContext2D, s: number) => void,
  repeat = false
): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;
  ctx.imageSmoothingEnabled = false;
  draw(ctx, size);
  const t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
  }
  t.needsUpdate = true;
  return t;
}

export function getHybridTextures() {
  if (cachedHybridTex) return cachedHybridTex;

  const craftingTop = makeNearestTex(16, (g) => {
    g.fillStyle = "#8C5828";
    g.fillRect(0, 0, 16, 16);
    g.fillStyle = "#BE844A";
    g.fillRect(1, 1, 14, 14);
    g.fillStyle = "#5B3618";
    g.fillRect(2, 2, 12, 12);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        g.fillStyle = (r + c) % 2 === 0 ? "#DCA86B" : "#CE9658";
        g.fillRect(2 + c * 4, 2 + r * 4, 3, 3);
      }
    }
  });

  const craftingSide = makeNearestTex(16, (g) => {
    g.fillStyle = "#AA743E";
    g.fillRect(0, 0, 16, 16);
    g.fillStyle = "#774D24";
    g.fillRect(0, 4, 16, 1);
    g.fillRect(0, 10, 16, 1);
    g.fillRect(0, 0, 16, 3);
    g.fillStyle = "#563517";
    g.fillRect(0, 3, 16, 1);
    // Steel saw & hammer
    g.fillStyle = "#CBD5E1";
    g.fillRect(3, 5, 3, 7);
    g.fillStyle = "#64748B";
    g.fillRect(5, 6, 1, 5);
    g.fillStyle = "#E2E8F0";
    g.fillRect(10, 5, 3, 3);
    g.fillStyle = "#78350F";
    g.fillRect(11, 8, 1, 5);
  });

  const ironBlock = makeNearestTex(16, (g) => {
    g.fillStyle = "#DDE3EB";
    g.fillRect(0, 0, 16, 16);
    g.fillStyle = "#F4F7FA";
    g.fillRect(0, 0, 16, 2);
    g.fillRect(0, 0, 2, 16);
    g.fillStyle = "#B3BDCB";
    g.fillRect(0, 14, 16, 2);
    g.fillRect(14, 0, 2, 16);
    g.fillStyle = "#C7D0DC";
    g.fillRect(3, 3, 10, 10);
    g.fillStyle = "#EAEEF5";
    g.fillRect(4, 4, 8, 8);
    g.fillStyle = "#94A3B8";
    g.fillRect(2, 2, 1, 1);
    g.fillRect(13, 2, 1, 1);
    g.fillRect(2, 13, 1, 1);
    g.fillRect(13, 13, 1, 1);
  });

  const obsidianBlock = makeNearestTex(16, (g) => {
    g.fillStyle = "#140C24";
    g.fillRect(0, 0, 16, 16);
    g.fillStyle = "#261842";
    g.fillRect(1, 2, 5, 4);
    g.fillRect(8, 1, 6, 5);
    g.fillRect(2, 9, 6, 5);
    g.fillRect(10, 8, 5, 6);
    g.fillStyle = "#5D3B94";
    g.fillRect(2, 3, 2, 1);
    g.fillRect(10, 3, 2, 2);
    g.fillRect(4, 11, 2, 1);
    g.fillRect(12, 12, 2, 1);
  });

  // Clean Bare-Bones / Official Trailer Vibrant Sunlit Grass (sampled from 11.41 #54A828 / #62BA34)
  const bareGrassTop = makeNearestTex(
    16,
    (g, s) => {
      const pal = ["#52A826", "#5CB52D", "#4A9A21", "#64BE35"];
      for (let y = 0; y < s; y += 2) {
        for (let x = 0; x < s; x += 2) {
          g.fillStyle = pal[Math.floor(hash(x * 13 + y * 37 + 7) * pal.length)];
          g.fillRect(x, y, 2, 2);
        }
      }
      g.fillStyle = "rgba(25, 65, 10, 0.12)";
      g.fillRect(0, 15, 16, 1);
      g.fillRect(15, 0, 1, 16);
    },
    true
  );

  // Warm Sandy Village Dirt Path (sampled from 11.41 #D4B47C / #C9A76E)
  const bareDirtPath = makeNearestTex(
    16,
    (g, s) => {
      const pal = ["#D4B47C", "#CAA86F", "#DCBE88", "#C19E66"];
      for (let y = 0; y < s; y += 2) {
        for (let x = 0; x < s; x += 2) {
          g.fillStyle = pal[Math.floor(hash(x * 17 + y * 29 + 19) * pal.length)];
          g.fillRect(x, y, 2, 2);
        }
      }
    },
    true
  );

  // Clean Bare-Bones Cobblestone Trim (from 11.41 path border!)
  const bareCobble = makeNearestTex(
    16,
    (g) => {
      g.fillStyle = "#9BA2AC";
      g.fillRect(0, 0, 16, 16);
      g.fillStyle = "#AEB5BF";
      g.fillRect(1, 1, 6, 5);
      g.fillRect(8, 1, 7, 6);
      g.fillRect(1, 8, 8, 7);
      g.fillRect(10, 9, 5, 6);
      g.fillStyle = "#7D848F";
      g.fillRect(0, 7, 16, 1);
      g.fillRect(7, 0, 1, 8);
      g.fillRect(9, 8, 1, 8);
      g.fillRect(0, 15, 16, 1);
    },
    true
  );

  // Perforated Voxel Oak Leaves with Deep Shadow Pockets (matches 11.41 crisp sunlit canopy!)
  const oakLeaves = makeNearestTex(16, (g, s) => {
    g.fillStyle = "#1E4C10";
    g.fillRect(0, 0, s, s);
    const pal = ["#4E9C20", "#5FB12A", "#3D8218", "#6CC234"];
    for (let y = 0; y < s; y += 2) {
      for (let x = 0; x < s; x += 2) {
        const h = hash(x * 23 + y * 41 + 3);
        if (h > 0.24) {
          g.fillStyle = pal[Math.floor(hash(x * 7 + y * 13 + 5) * pal.length)];
          g.fillRect(x, y, 2, 2);
        }
      }
    }
  });

  // Lush Pink Cherry Blossom Leaves (matches 11.39 Create Cherry Grove!)
  const cherryLeaves = makeNearestTex(16, (g, s) => {
    g.fillStyle = "#994D77";
    g.fillRect(0, 0, s, s);
    const pal = ["#F5B0CE", "#E98EB8", "#FCD6E8", "#DF7AA8"];
    for (let y = 0; y < s; y += 2) {
      for (let x = 0; x < s; x += 2) {
        const h = hash(x * 31 + y * 17 + 11);
        if (h > 0.2) {
          g.fillStyle = pal[Math.floor(hash(x * 11 + y * 19 + 2) * pal.length)];
          g.fillRect(x, y, 2, 2);
        }
      }
    }
  });

  // Clean Skin Face Base (Eyes & Eyebrows are SEPARATE animated 3D layers like Fresh Animations / 11.39 / 11.41!)
  const heroFaceBase = makeNearestTex(8, (g) => {
    g.fillStyle = "#F0BA95";
    g.fillRect(0, 0, 8, 8);
    // Subtle skin tone variation (matches 11.41 ECU warm cheek shading)
    g.fillStyle = "#E6A982";
    g.fillRect(0, 5, 8, 3);
    g.fillStyle = "#F4C4A2";
    g.fillRect(1, 2, 6, 3);
    // Warm blush pixels
    g.fillStyle = "#E89C84";
    g.fillRect(0, 5, 1, 1);
    g.fillRect(7, 5, 1, 1);
    // Subtle top hair base
    g.fillStyle = "#261E2E";
    g.fillRect(0, 0, 8, 2);
    // Subtle mouth
    g.fillStyle = "#A96B50";
    g.fillRect(3, 6, 2, 1);
  });

  // Custom Cape Provider Pixel Texture (Navy + Gold/Cyan Beacon Crest!)
  const capeEmblem = makeNearestTex(16, (g) => {
    g.fillStyle = "#1E293B";
    g.fillRect(0, 0, 16, 16);
    g.fillStyle = "#334155";
    g.fillRect(1, 1, 14, 14);
    g.fillStyle = "#0F172A";
    g.fillRect(2, 2, 12, 12);
    // Gold border trim
    g.fillStyle = "#F59E0B";
    g.fillRect(1, 1, 14, 1);
    g.fillRect(1, 14, 14, 1);
    g.fillRect(1, 1, 1, 14);
    g.fillRect(14, 1, 1, 14);
    // Cyan Nether Star / Beacon Crest in center
    g.fillStyle = "#38BDF8";
    g.fillRect(7, 4, 2, 8);
    g.fillRect(4, 7, 8, 2);
    g.fillStyle = "#E0FFFF";
    g.fillRect(6, 6, 4, 4);
  });

  cachedHybridTex = {
    craftingTop,
    craftingSide,
    ironBlock,
    obsidianBlock,
    bareGrassTop,
    bareDirtPath,
    bareCobble,
    oakLeaves,
    cherryLeaves,
    heroFaceBase,
    capeEmblem,
  };
  return cachedHybridTex;
}

// ============================================================================
// AUTHENTIC STEPPED MULTI-BLOCK VOXEL MINECRAFT TREE (Oak OR Cherry Blossom!)
// Matches 11.41 sunlit Oak canopy & 11.39 lush pink Cherry Blossom grove!
// ============================================================================
export const MinecraftVoxelTree: React.FC<{
  position: [number, number, number];
  variant?: "oak" | "cherry";
  scale?: number;
}> = ({ position, variant = "oak", scale = 1 }) => {
  const tex = getUltraTextures();
  const htex = getHybridTextures();

  const logMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: tex.oakLog.map,
        color: variant === "cherry" ? "#4B2B32" : "#FFFFFF",
        roughness: 0.86,
      }),
    [tex, variant]
  );

  const leafMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: variant === "cherry" ? htex.cherryLeaves : htex.oakLeaves,
        roughness: 0.82,
      }),
    [htex, variant]
  );

  // Authentic stepped voxel canopy blocks (5x5 bottom, notched corners, 3x3 top crown)
  const canopyBlocks = useMemo(() => {
    const blocks: [number, number, number][] = [];
    // Lower canopy layers (y = 3, 4): 5x5 with notched corners
    for (const y of [3, 4]) {
      for (let x = -2; x <= 2; x++) {
        for (let z = -2; z <= 2; z++) {
          const isCorner = Math.abs(x) === 2 && Math.abs(z) === 2;
          if (isCorner && (y === 4 || (x + z) % 4 === 0)) continue;
          blocks.push([x, y, z]);
        }
      }
    }
    // Upper crown (y = 5): 3x3
    for (let x = -1; x <= 1; x++) {
      for (let z = -1; z <= 1; z++) {
        blocks.push([x, 5, z]);
      }
    }
    // Top cap (y = 6): cross
    blocks.push([0, 6, 0], [1, 6, 0], [-1, 6, 0], [0, 6, 1], [0, 6, -1]);
    return blocks;
  }, []);

  return (
    <group position={position} scale={scale}>
      {/* Stepped Trunk */}
      {[0.5, 1.5, 2.5, 3.5].map((ty, i) => (
        <mesh
          key={`tr-${i}`}
          position={[0, ty, 0]}
          material={logMat}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[1, 1, 1]} />
        </mesh>
      ))}
      {/* Voxel Leaf Canopy */}
      {canopyBlocks.map(([bx, by, bz], idx) => (
        <mesh
          key={`lf-${idx}`}
          position={[bx, by + 0.5, bz]}
          material={leafMat}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[1, 1, 1]} />
        </mesh>
      ))}
    </group>
  );
};

// ============================================================================
// AUTHENTIC 3D BLOCKY MINECRAFT CLOUDS (Direct match to 11.39, 11.40 & 11.41!)
// ============================================================================
export const MinecraftBlockyClouds: React.FC<{
  phase: number;
  color?: string;
  opacity?: number;
  altitude?: number;
}> = ({ phase, color = "#F4F8FF", opacity = 0.92, altitude = 15.5 }) => {
  const clouds: [number, number, number, number, number][] = [
    [-16, altitude, -22, 9, 4],
    [-4, altitude + 0.2, -26, 11, 5],
    [10, altitude - 0.1, -20, 8, 4],
    [22, altitude + 0.3, -28, 12, 5],
    [-22, altitude, -10, 7, 3.5],
    [16, altitude, -12, 9, 4],
    [2, altitude + 0.1, -15, 6, 3],
  ];

  return (
    <group position={[((phase * 0.45) % 14) - 7, 0, 0]}>
      {clouds.map(([cx, cy, cz, w, d], i) => (
        <mesh key={i} position={[cx, cy, cz]}>
          <boxGeometry args={[w, 0.85, d]} />
          <meshStandardMaterial
            color={color}
            roughness={0.95}
            transparent
            opacity={opacity}
          />
        </mesh>
      ))}
    </group>
  );
};

// ============================================================================
// 3D MINECRAFT CRAFTING TABLE BLOCK
// ============================================================================
export const MinecraftCraftingTable3D: React.FC<{
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
}> = ({ position = [0, 0, 0], rotationY = 0, scale = 1 }) => {
  const htex = getHybridTextures();
  const mats = useMemo(() => {
    const side = new THREE.MeshStandardMaterial({
      map: htex.craftingSide,
      roughness: 0.78,
    });
    const top = new THREE.MeshStandardMaterial({
      map: htex.craftingTop,
      roughness: 0.74,
    });
    return [side, side, top, side, side, side];
  }, [htex]);

  return (
    <mesh
      position={[position[0], position[1] + 0.5 * scale, position[2]]}
      rotation={[0, rotationY, 0]}
      scale={scale}
      material={mats}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[1, 1, 1]} />
    </mesh>
  );
};

// ============================================================================
// CHUNKY 3D PIXEL-EXTRUDED NETHER STAR (Matches 11.39 chunky 3D held item style!)
// ============================================================================
export const NetherStar3D: React.FC<{
  position?: [number, number, number];
  scale?: number;
  phase?: number;
  intensity?: number;
}> = ({ position = [0, 0, 0], scale = 1, phase = 0, intensity = 1.95 }) => {
  return (
    <group
      position={position}
      rotation={[phase * 0.45, phase * 1.35, Math.sin(phase) * 0.25]}
      scale={scale}
    >
      {/* Core Voxel Cube */}
      <mesh>
        <boxGeometry args={[0.24, 0.24, 0.14]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#CCFBF1"
          emissiveIntensity={intensity}
          toneMapped={false}
        />
      </mesh>
      {/* Vertical & Horizontal Pixel Star Spikes */}
      <mesh>
        <boxGeometry args={[0.11, 0.58, 0.1]} />
        <meshStandardMaterial
          color="#F0FDFA"
          emissive="#7DD3FC"
          emissiveIntensity={intensity * 0.85}
          toneMapped={false}
        />
      </mesh>
      <mesh>
        <boxGeometry args={[0.58, 0.11, 0.1]} />
        <meshStandardMaterial
          color="#F0FDFA"
          emissive="#7DD3FC"
          emissiveIntensity={intensity * 0.85}
          toneMapped={false}
        />
      </mesh>
      {/* Diagonal Crystal Rim */}
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.36, 0.36, 0.08]} />
        <meshStandardMaterial
          color="#DDD6FE"
          emissive="#C084FC"
          emissiveIntensity={intensity * 0.62}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
};

// ============================================================================
// 3D IRON-BLOCK BEACON PYRAMID + CALIBRATED HDR CYAN BEACON BEAM
// ============================================================================
export const BeaconPyramid3D: React.FC<{
  position?: [number, number, number];
  beamPower: number;
  phase: number;
  showBeaconBlock?: boolean;
}> = ({ position = [0, 0, 0], beamPower, phase, showBeaconBlock = true }) => {
  const htex = getHybridTextures();

  const ironMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: htex.ironBlock,
        metalness: 0.35,
        roughness: 0.38,
      }),
    [htex]
  );

  const obsidianMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: htex.obsidianBlock,
        roughness: 0.48,
        metalness: 0.22,
      }),
    [htex]
  );

  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#C8F5FF",
        roughness: 0.14,
        metalness: 0.05,
        transparent: true,
        opacity: 0.44,
        clearcoat: 1.0,
      }),
    []
  );

  const beamHeight = Math.max(0.01, beamPower * 42);
  const pulse = 1 + Math.sin(phase * 5.0) * 0.05;

  return (
    <group position={position}>
      {/* Tier 1: 5x5 Iron Base */}
      {[-2, -1, 0, 1, 2].map((ix) =>
        [-2, -1, 0, 1, 2].map((iz) => (
          <mesh
            key={`t1-${ix}-${iz}`}
            position={[ix, 0.5, iz]}
            material={ironMat}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[1, 1, 1]} />
          </mesh>
        ))
      )}

      {/* Tier 2: 3x3 Iron Mid */}
      {[-1, 0, 1].map((ix) =>
        [-1, 0, 1].map((iz) => (
          <mesh
            key={`t2-${ix}-${iz}`}
            position={[ix, 1.5, iz]}
            material={ironMat}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[1, 1, 1]} />
          </mesh>
        ))
      )}

      {showBeaconBlock && (
        <group position={[0, 2.0, 0]}>
          <mesh position={[0, 0.12, 0]} material={obsidianMat} castShadow>
            <boxGeometry args={[0.78, 0.22, 0.78]} />
          </mesh>
          <mesh position={[0, 0.52, 0]}>
            <boxGeometry args={[0.56, 0.56, 0.56]} />
            <meshStandardMaterial
              color="#E0FFFF"
              emissive="#22D3EE"
              emissiveIntensity={0.85 + beamPower * 1.35}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[0, 0.5, 0]} material={glassMat}>
            <boxGeometry args={[0.98, 0.98, 0.98]} />
          </mesh>
        </group>
      )}

      {beamPower > 0.01 && (
        <group position={[0, 2.6, 0]}>
          <mesh
            position={[0, beamHeight / 2, 0]}
            rotation={[0, phase * 1.3, 0]}
          >
            <boxGeometry args={[0.26 * pulse, beamHeight, 0.26 * pulse]} />
            <meshStandardMaterial
              color="#E0FFFF"
              emissive="#67E8F9"
              emissiveIntensity={1.55}
              toneMapped={false}
            />
          </mesh>
          <mesh
            position={[0, beamHeight / 2, 0]}
            rotation={[0, -phase * 0.9, 0]}
          >
            <boxGeometry args={[0.58 * pulse, beamHeight, 0.58 * pulse]} />
            <meshStandardMaterial
              color="#22D3EE"
              emissive="#06B6D4"
              emissiveIntensity={1.05}
              transparent
              opacity={0.32}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
          {beamPower < 0.98 && (
            <mesh
              position={[0, 0.25, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={1 + beamPower * 5.0}
            >
              <ringGeometry args={[0.62, 0.84, 32]} />
              <meshBasicMaterial
                color="#A5F3FC"
                transparent
                opacity={Math.max(0, (1 - beamPower) * 0.85)}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          )}
          <pointLight
            position={[0, 1.4, 0]}
            color="#38BDF8"
            intensity={4.2 * beamPower}
            distance={12}
            decay={2.0}
          />
        </group>
      )}
    </group>
  );
};

// ============================================================================
// UPGRADED 3D SKIN LAYERS + CAPE PROVIDER + EXPRESSIVE EYES HERO RIG
// Modeled directly from user's Fabric mods (skinlayers3d, cape-provider, punchy)
// and forensic inspection of 11.39 (3D goggles/layers/eyes) & 11.41 (face shadows/pupils)!
// ============================================================================
export const LumibonHero3D: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  squashY?: number;
  headPitch?: number;
  headYaw?: number;
  headRoll?: number;
  pupilX?: number; // -1 (left) to +1 (right) live eye tracking!
  pupilY?: number; // -1 (down) to +1 (up)
  browY?: number;  // positive = raised surprised/excited brows!
  browTilt?: number; // positive = determined V-brow, negative = surprised
  torsoPitch?: number;
  rightArmRot?: [number, number, number];
  rightElbowBend?: number;
  leftArmRot?: [number, number, number];
  leftElbowBend?: number;
  walkPhase?: number;
  capeWave?: number;
  holdNetherStar?: boolean;
  starPhase?: number;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  squashY = 1,
  headPitch = 0,
  headYaw = 0,
  headRoll = 0,
  pupilX = 0,
  pupilY = 0,
  browY = 0,
  browTilt = 0,
  torsoPitch = 0,
  rightArmRot = [-0.25, 0, 0.08],
  rightElbowBend = -0.3,
  leftArmRot = [0.15, 0, -0.08],
  leftElbowBend = -0.2,
  walkPhase = 0,
  capeWave = 0,
  holdNetherStar = false,
  starPhase = 0,
}) => {
  const tex = getUltraTextures();
  const htex = getHybridTextures();

  const skinMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#F0BA95", roughness: 0.68 }),
    []
  );
  const hairMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#261E2E", roughness: 0.74 }),
    []
  );
  const hairHiMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#3A2F46", roughness: 0.7 }),
    []
  );
  const goggleStrapMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#6E351A", roughness: 0.76 }),
    []
  );
  const goggleGoldMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#F59E0B",
        metalness: 0.45,
        roughness: 0.32,
      }),
    []
  );
  const goggleLensMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#E0F9FF",
        emissive: "#38BDF8",
        emissiveIntensity: 0.45,
        roughness: 0.18,
      }),
    []
  );
  const shirtMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#F1F5F9", roughness: 0.65 }),
    []
  );
  const vestMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#262B38", roughness: 0.72 }),
    []
  );
  const vestLayerMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#1A1E29", roughness: 0.68 }),
    []
  );
  const cyanAccentMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#38BDF8",
        emissive: "#0EA5E9",
        emissiveIntensity: 0.35,
        roughness: 0.42,
      }),
    []
  );
  const pantsMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#1E2230", roughness: 0.78 }),
    []
  );
  const bootMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#11131C", roughness: 0.8 }),
    []
  );
  const scleraMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#F8FAFC", roughness: 0.4 }),
    []
  );
  const pupilMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#14532D", roughness: 0.35 }),
    []
  );
  const irisMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#0284C7", roughness: 0.35 }),
    []
  );
  const capeTopMats = useMemo(() => {
    const dark = new THREE.MeshStandardMaterial({
      color: "#1E293B",
      roughness: 0.72,
    });
    const tTop = htex.capeEmblem.clone();
    tTop.repeat.set(1, 0.5);
    tTop.offset.set(0, 0.5);
    tTop.needsUpdate = true;
    const back = new THREE.MeshStandardMaterial({
      map: tTop,
      roughness: 0.68,
    });
    return [dark, dark, dark, dark, dark, back];
  }, [htex]);

  const capeBotMats = useMemo(() => {
    const dark = new THREE.MeshStandardMaterial({
      color: "#1E293B",
      roughness: 0.72,
    });
    const tBot = htex.capeEmblem.clone();
    tBot.repeat.set(1, 0.5);
    tBot.offset.set(0, 0);
    tBot.needsUpdate = true;
    const back = new THREE.MeshStandardMaterial({
      map: tBot,
      roughness: 0.68,
    });
    return [dark, dark, dark, dark, dark, back];
  }, [htex]);

  const headMats = useMemo(() => {
    const hair = new THREE.MeshStandardMaterial({
      color: "#261E2E",
      roughness: 0.74,
    });
    const skin = new THREE.MeshStandardMaterial({
      color: "#F0BA95",
      roughness: 0.68,
    });
    const face = new THREE.MeshStandardMaterial({
      map: htex.heroFaceBase,
      roughness: 0.65,
    });
    return [skin, skin, hair, skin, face, hair];
  }, [htex]);

  // Dynamic 2-segment bent-knee stride (Punchy / Fresh Animations!)
  const strideL = Math.sin(walkPhase);
  const strideR = -strideL;
  const hipL = strideL * 0.68;
  const kneeL = Math.max(0.04, -strideL * 0.72 + (Math.abs(strideL) > 0.05 ? 0.18 : 0));
  const hipR = strideR * 0.68;
  const kneeR = Math.max(0.04, -strideR * 0.72 + (Math.abs(strideR) > 0.05 ? 0.18 : 0));

  const invSquash = 1 / Math.sqrt(Math.max(0.75, squashY));
  const pOffX = THREE.MathUtils.clamp(pupilX, -1, 1) * 0.036;
  const pOffY = THREE.MathUtils.clamp(pupilY, -1, 1) * 0.028;

  return (
    <group
      position={position}
      rotation={rotation}
      scale={[scale * invSquash, scale * squashY, scale * invSquash]}
    >
      {/* Grounded Contact AO Shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <planeGeometry args={[1.35, 1.35]} />
        <meshBasicMaterial map={tex.contactAO} transparent depthWrite={false} />
      </mesh>

      {/* Upper Body Pivot */}
      <group position={[0, 0.8, 0]} rotation={[torsoPitch, 0, 0]}>
        {/* Base Torso: Crisp White Shirt */}
        <mesh position={[0, 0.44, 0]} material={shirtMat} castShadow receiveShadow>
          <boxGeometry args={[0.62, 0.88, 0.34]} />
        </mesh>

        {/* === TRUE 3D SKIN LAYER (skinlayers3d): Raised Vest Panels, Collar, Tie & Belt === */}
        {/* Left & Right Extruded Vest Lapels (+0.035m physical relief casting micro-shadows!) */}
        <mesh position={[-0.2, 0.42, 0.01]} material={vestMat} castShadow receiveShadow>
          <boxGeometry args={[0.26, 0.82, 0.38]} />
        </mesh>
        <mesh position={[0.2, 0.42, 0.01]} material={vestMat} castShadow receiveShadow>
          <boxGeometry args={[0.26, 0.82, 0.38]} />
        </mesh>
        {/* Back Vest Plate */}
        <mesh position={[0, 0.44, -0.175]} material={vestMat} castShadow>
          <boxGeometry args={[0.65, 0.86, 0.04]} />
        </mesh>
        {/* Extruded Tie + Cyan Pin */}
        <mesh position={[0, 0.56, 0.19]} material={vestLayerMat} castShadow>
          <boxGeometry args={[0.09, 0.44, 0.035]} />
        </mesh>
        <mesh position={[0, 0.72, 0.205]} material={cyanAccentMat}>
          <boxGeometry args={[0.11, 0.07, 0.02]} />
        </mesh>
        {/* Raised 3D Belt & Gold Buckle */}
        <mesh position={[0, 0.05, 0]} material={vestLayerMat} castShadow>
          <boxGeometry args={[0.66, 0.1, 0.4]} />
        </mesh>
        <mesh position={[0, 0.05, 0.205]} material={goggleGoldMat}>
          <boxGeometry args={[0.14, 0.09, 0.03]} />
        </mesh>

        {/* === ARTICULATED 2-SEGMENT 3D CAPE (cape-provider — seamless top+bottom UV!) === */}
        <group
          position={[0, 0.82, -0.21]}
          rotation={[0.22 + Math.sin(capeWave) * 0.14, 0, 0]}
        >
          <mesh position={[0, -0.28, -0.02]} material={capeTopMats} castShadow>
            <boxGeometry args={[0.58, 0.56, 0.045]} />
          </mesh>
          <group
            position={[0, -0.56, -0.02]}
            rotation={[0.14 + Math.cos(capeWave * 1.15) * 0.16, 0, 0]}
          >
            <mesh position={[0, -0.26, 0]} material={capeBotMats} castShadow>
              <boxGeometry args={[0.58, 0.52, 0.04]} />
            </mesh>
          </group>
        </group>

        {/* === HEAD WITH TRUE 3D SKIN LAYERS + EXPRESSIVE EYES + 3D GOGGLES (11.39 + 11.41) === */}
        <group position={[0, 1.18, 0]} rotation={[headPitch, headYaw, headRoll]}>
          {/* Base Head Cube */}
          <mesh material={headMats} castShadow receiveShadow>
            <boxGeometry args={[0.62, 0.62, 0.62]} />
          </mesh>

          {/* 3D Extruded Hair Crown + Sideburns + Overhanging Bangs (casts shadow on face!) */}
          <mesh position={[0, 0.31, -0.01]} material={hairMat} castShadow>
            <boxGeometry args={[0.68, 0.11, 0.68]} />
          </mesh>
          <mesh position={[0, 0.04, -0.32]} material={hairMat} castShadow>
            <boxGeometry args={[0.66, 0.56, 0.06]} />
          </mesh>
          {/* Side hair layers */}
          <mesh position={[-0.325, 0.1, -0.06]} material={hairMat} castShadow>
            <boxGeometry args={[0.055, 0.42, 0.52]} />
          </mesh>
          <mesh position={[0.325, 0.1, -0.06]} material={hairMat} castShadow>
            <boxGeometry args={[0.055, 0.42, 0.52]} />
          </mesh>
          {/* Front extruded hair tufts */}
          <mesh position={[-0.19, 0.24, 0.325]} material={hairHiMat} castShadow>
            <boxGeometry args={[0.22, 0.11, 0.055]} />
          </mesh>
          <mesh position={[0.16, 0.25, 0.325]} material={hairMat} castShadow>
            <boxGeometry args={[0.24, 0.1, 0.055]} />
          </mesh>

          {/* 3D Extruded Adventurer Goggles on Forehead (Signature 11.39 detail!) */}
          {/* Strap wrapping around head */}
          <mesh position={[0, 0.21, 0]} material={goggleStrapMat} castShadow>
            <boxGeometry args={[0.7, 0.08, 0.68]} />
          </mesh>
          {/* Left & Right Gold Goggle Frames + Luminous Lenses */}
          <mesh position={[-0.16, 0.23, 0.34]} material={goggleGoldMat} castShadow>
            <boxGeometry args={[0.22, 0.14, 0.07]} />
          </mesh>
          <mesh position={[-0.16, 0.23, 0.365]} material={goggleLensMat}>
            <boxGeometry args={[0.15, 0.09, 0.03]} />
          </mesh>
          <mesh position={[0.16, 0.23, 0.34]} material={goggleGoldMat} castShadow>
            <boxGeometry args={[0.22, 0.14, 0.07]} />
          </mesh>
          <mesh position={[0.16, 0.23, 0.365]} material={goggleLensMat}>
            <boxGeometry args={[0.15, 0.09, 0.03]} />
          </mesh>

          {/* === EXPRESSIVE ANIMATED 3D EYES & EYEBROWS (Direct from 11.39 & 11.41 ECU!) === */}
          {/* Left Eye Sclera + Moving Iris/Pupil */}
          <mesh position={[-0.15, -0.02, 0.314]} material={scleraMat}>
            <boxGeometry args={[0.16, 0.14, 0.012]} />
          </mesh>
          <mesh position={[-0.15 + pOffX, -0.02 + pOffY, 0.322]} material={irisMat}>
            <boxGeometry args={[0.075, 0.085, 0.012]} />
          </mesh>
          <mesh position={[-0.15 + pOffX, -0.02 + pOffY, 0.326]} material={pupilMat}>
            <boxGeometry args={[0.04, 0.05, 0.01]} />
          </mesh>

          {/* Right Eye Sclera + Moving Iris/Pupil */}
          <mesh position={[0.15, -0.02, 0.314]} material={scleraMat}>
            <boxGeometry args={[0.16, 0.14, 0.012]} />
          </mesh>
          <mesh position={[0.15 + pOffX, -0.02 + pOffY, 0.322]} material={irisMat}>
            <boxGeometry args={[0.075, 0.085, 0.012]} />
          </mesh>
          <mesh position={[0.15 + pOffX, -0.02 + pOffY, 0.326]} material={pupilMat}>
            <boxGeometry args={[0.04, 0.05, 0.01]} />
          </mesh>

          {/* Separate Articulated 3D Eyebrows casting real diagonal shadows! */}
          <mesh
            position={[-0.15, 0.085 + browY, 0.33]}
            rotation={[0, 0, -browTilt]}
            material={hairMat}
            castShadow
          >
            <boxGeometry args={[0.19, 0.055, 0.035]} />
          </mesh>
          <mesh
            position={[0.15, 0.085 + browY, 0.33]}
            rotation={[0, 0, browTilt]}
            material={hairMat}
            castShadow
          >
            <boxGeometry args={[0.19, 0.055, 0.035]} />
          </mesh>

          {/* Subtle 3D Cheek/Nose Relief */}
          <mesh position={[0, -0.085, 0.32]} material={skinMat} castShadow>
            <boxGeometry args={[0.08, 0.06, 0.03]} />
          </mesh>
        </group>

        {/* Left 2-Segment Bendable Arm with 3D Rolled Sleeve Cuffs & Gloves */}
        <group position={[-0.45, 0.76, 0]} rotation={leftArmRot}>
          <mesh position={[0, -0.18, 0]} material={shirtMat} castShadow>
            <boxGeometry args={[0.27, 0.39, 0.27]} />
          </mesh>
          {/* Extruded Shoulder Layer */}
          <mesh position={[0, -0.09, 0]} material={shirtMat} castShadow>
            <boxGeometry args={[0.31, 0.22, 0.31]} />
          </mesh>
          <group position={[0, -0.36, 0]} rotation={[leftElbowBend, 0, 0]}>
            <mesh position={[0, -0.14, 0]} material={shirtMat} castShadow>
              <boxGeometry args={[0.28, 0.22, 0.28]} />
            </mesh>
            {/* Dark 3D Glove Cuff (matches 11.39 dark glove contrast!) */}
            <mesh position={[0, -0.31, 0]} material={vestLayerMat} castShadow>
              <boxGeometry args={[0.26, 0.18, 0.26]} />
            </mesh>
          </group>
        </group>

        {/* Right 2-Segment Bendable Arm + 3D Cuff + Chunky Held Nether Star */}
        <group position={[0.45, 0.76, 0]} rotation={rightArmRot}>
          <mesh position={[0, -0.18, 0]} material={shirtMat} castShadow>
            <boxGeometry args={[0.27, 0.39, 0.27]} />
          </mesh>
          <mesh position={[0, -0.09, 0]} material={shirtMat} castShadow>
            <boxGeometry args={[0.31, 0.22, 0.31]} />
          </mesh>
          <group position={[0, -0.36, 0]} rotation={[rightElbowBend, 0, 0]}>
            <mesh position={[0, -0.14, 0]} material={shirtMat} castShadow>
              <boxGeometry args={[0.28, 0.22, 0.28]} />
            </mesh>
            <mesh position={[0, -0.31, 0]} material={vestLayerMat} castShadow>
              <boxGeometry args={[0.26, 0.18, 0.26]} />
            </mesh>
            {holdNetherStar && (
              <NetherStar3D
                position={[0, -0.56, 0.16]}
                scale={1.08}
                phase={starPhase}
                intensity={2.05}
              />
            )}
          </group>
        </group>
      </group>

      {/* Left 2-Segment Bendable Leg with 3D Boot Cuff */}
      <group position={[-0.16, 0.8, 0]} rotation={[hipL, 0, 0]}>
        <mesh position={[0, -0.2, 0]} material={pantsMat} castShadow>
          <boxGeometry args={[0.29, 0.42, 0.29]} />
        </mesh>
        <group position={[0, -0.4, 0]} rotation={[kneeL, 0, 0]}>
          <mesh position={[0, -0.16, 0]} material={pantsMat} castShadow>
            <boxGeometry args={[0.28, 0.32, 0.28]} />
          </mesh>
          <mesh position={[0, -0.34, 0]} material={bootMat} castShadow>
            <boxGeometry args={[0.31, 0.14, 0.32]} />
          </mesh>
        </group>
      </group>

      {/* Right 2-Segment Bendable Leg with 3D Boot Cuff */}
      <group position={[0.16, 0.8, 0]} rotation={[hipR, 0, 0]}>
        <mesh position={[0, -0.2, 0]} material={pantsMat} castShadow>
          <boxGeometry args={[0.29, 0.42, 0.29]} />
        </mesh>
        <group position={[0, -0.4, 0]} rotation={[kneeR, 0, 0]}>
          <mesh position={[0, -0.16, 0]} material={pantsMat} castShadow>
            <boxGeometry args={[0.28, 0.32, 0.28]} />
          </mesh>
          <mesh position={[0, -0.34, 0]} material={bootMat} castShadow>
            <boxGeometry args={[0.31, 0.14, 0.32]} />
          </mesh>
        </group>
      </group>
    </group>
  );
};
