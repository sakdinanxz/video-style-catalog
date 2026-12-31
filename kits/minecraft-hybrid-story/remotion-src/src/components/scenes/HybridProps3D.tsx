import React, { useMemo } from "react";
import * as THREE from "three";
import { getUltraTextures } from "../../textures/ultraTextures";

// Extra crisp pixel textures specific to the Hybrid Story kit (Crafting Table, Iron Block, Obsidian, Lumibon Skin)
let cachedHybridTex: {
  craftingTop: THREE.CanvasTexture;
  craftingSide: THREE.CanvasTexture;
  ironBlock: THREE.CanvasTexture;
  obsidianBlock: THREE.CanvasTexture;
  heroFace: THREE.CanvasTexture;
} | null = null;

function makeNearestTex(
  size: number,
  draw: (ctx: CanvasRenderingContext2D, s: number) => void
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
  t.needsUpdate = true;
  return t;
}

export function getHybridTextures() {
  if (cachedHybridTex) return cachedHybridTex;

  const craftingTop = makeNearestTex(16, (g) => {
    // Rich oak border
    g.fillStyle = "#8C5828";
    g.fillRect(0, 0, 16, 16);
    g.fillStyle = "#B87E45";
    g.fillRect(1, 1, 14, 14);
    // 3x3 Crafting grid lines carved into wood top
    g.fillStyle = "#5B3618";
    g.fillRect(2, 2, 12, 12);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        g.fillStyle = (r + c) % 2 === 0 ? "#D6A164" : "#C99255";
        g.fillRect(2 + c * 4, 2 + r * 4, 3, 3);
      }
    }
  });

  const craftingSide = makeNearestTex(16, (g) => {
    g.fillStyle = "#A46F3B";
    g.fillRect(0, 0, 16, 16);
    // Planks
    g.fillStyle = "#774D24";
    g.fillRect(0, 4, 16, 1);
    g.fillRect(0, 10, 16, 1);
    g.fillRect(0, 0, 16, 3);
    g.fillStyle = "#563517";
    g.fillRect(0, 3, 16, 1);
    // Hanging steel saw & hammer pixel tools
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
    g.fillStyle = "#DCE2EA";
    g.fillRect(0, 0, 16, 16);
    g.fillStyle = "#F4F7FA";
    g.fillRect(0, 0, 16, 2);
    g.fillRect(0, 0, 2, 16);
    g.fillStyle = "#B3BDCB";
    g.fillRect(0, 14, 16, 2);
    g.fillRect(14, 0, 2, 16);
    g.fillStyle = "#C7D0DC";
    g.fillRect(3, 3, 10, 10);
    g.fillStyle = "#E8EEF5";
    g.fillRect(4, 4, 8, 8);
    // Subtle corner rivets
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

  // Sleek modern Minecraft adventurer skin face (@lumibon clean aesthetic)
  const heroFace = makeNearestTex(8, (g) => {
    g.fillStyle = "#F4C7A6";
    g.fillRect(0, 0, 8, 8);
    // Warm blush tint on cheeks
    g.fillStyle = "#F2B094";
    g.fillRect(1, 6, 1, 1);
    g.fillRect(6, 6, 1, 1);
    // Dark espresso hair bangs sweeping across forehead
    g.fillStyle = "#271E2E";
    g.fillRect(0, 0, 8, 2);
    g.fillRect(0, 2, 2, 1);
    g.fillRect(6, 2, 2, 1);
    g.fillRect(3, 2, 2, 1);
    g.fillStyle = "#3D3048";
    g.fillRect(1, 1, 2, 1);
    g.fillRect(5, 1, 2, 1);
    // Crisp expressive luminous cyan-slate eyes (2px tall modern skin!)
    g.fillStyle = "#FFFFFF";
    g.fillRect(1, 4, 2, 2);
    g.fillRect(5, 4, 2, 2);
    g.fillStyle = "#1E293B";
    g.fillRect(2, 4, 1, 2);
    g.fillRect(5, 4, 1, 2);
    g.fillStyle = "#38BDF8";
    g.fillRect(2, 5, 1, 1);
    g.fillRect(5, 5, 1, 1);
    // Confident subtle smile
    g.fillStyle = "#C98D74";
    g.fillRect(3, 7, 2, 1);
  });

  cachedHybridTex = {
    craftingTop,
    craftingSide,
    ironBlock,
    obsidianBlock,
    heroFace,
  };
  return cachedHybridTex;
}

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
// 3D GLOWING HDR NETHER STAR (Floating / Held by Hero!)
// ============================================================================
export const NetherStar3D: React.FC<{
  position?: [number, number, number];
  scale?: number;
  phase?: number;
  intensity?: number;
}> = ({ position = [0, 0, 0], scale = 1, phase = 0, intensity = 2.6 }) => {
  return (
    <group
      position={position}
      rotation={[phase * 0.6, phase * 1.4, phase * 0.35]}
      scale={scale}
    >
      <mesh>
        <octahedronGeometry args={[0.24, 0]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#A5F3FC"
          emissiveIntensity={intensity}
          toneMapped={false}
        />
      </mesh>
      <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <boxGeometry args={[0.14, 0.54, 0.14]} />
        <meshStandardMaterial
          color="#FFFBEB"
          emissive="#7DD3FC"
          emissiveIntensity={intensity * 0.9}
          toneMapped={false}
        />
      </mesh>
      <mesh rotation={[Math.PI / 4, Math.PI / 4, Math.PI / 2]}>
        <boxGeometry args={[0.14, 0.54, 0.14]} />
        <meshStandardMaterial
          color="#FFFBEB"
          emissive="#E879F9"
          emissiveIntensity={intensity * 0.72}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
};

// ============================================================================
// 3D IRON-BLOCK BEACON PYRAMID + HDR CYAN-WHITE ERUPTING BEACON BEAM!
// ============================================================================
export const BeaconPyramid3D: React.FC<{
  position?: [number, number, number];
  beamPower: number; // 0 = unlit, 0..1 = erupting skyward!
  phase: number;
  showBeaconBlock?: boolean;
}> = ({ position = [0, 0, 0], beamPower, phase, showBeaconBlock = true }) => {
  const htex = getHybridTextures();

  const ironMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: htex.ironBlock,
        metalness: 0.45,
        roughness: 0.32,
      }),
    [htex]
  );

  const obsidianMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: htex.obsidianBlock,
        roughness: 0.45,
        metalness: 0.25,
      }),
    [htex]
  );

  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#C8F5FF",
        roughness: 0.12,
        metalness: 0.05,
        transparent: true,
        opacity: 0.44,
        clearcoat: 1.0,
      }),
    []
  );

  const beamHeight = Math.max(0.01, beamPower * 42);
  const pulse = 1 + Math.sin(phase * 5.0) * 0.06;

  return (
    <group position={position}>
      {/* Tier 1: 5x5 Iron Base Slab */}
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

      {/* Tier 2: 3x3 Iron Mid Tier */}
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

      {/* Beacon Block on Top Center (y = 2.0 .. 3.0) */}
      {showBeaconBlock && (
        <group position={[0, 2.0, 0]}>
          {/* Inner Obsidian Base */}
          <mesh position={[0, 0.12, 0]} material={obsidianMat} castShadow>
            <boxGeometry args={[0.78, 0.22, 0.78]} />
          </mesh>
          {/* Glowing Cyan Core */}
          <mesh position={[0, 0.52, 0]}>
            <boxGeometry args={[0.56, 0.56, 0.56]} />
            <meshStandardMaterial
              color="#E0FFFF"
              emissive="#38F2FF"
              emissiveIntensity={0.9 + beamPower * 2.5}
              toneMapped={false}
            />
          </mesh>
          {/* Outer Reflective Glass Shell */}
          <mesh position={[0, 0.5, 0]} material={glassMat}>
            <boxGeometry args={[0.98, 0.98, 0.98]} />
          </mesh>
        </group>
      )}

      {/* ERUPTING HDR BEACON LIGHT BEAM! */}
      {beamPower > 0.01 && (
        <group position={[0, 2.6, 0]}>
          {/* Blindingly Crisp Inner White-Cyan Beam Core */}
          <mesh
            position={[0, beamHeight / 2, 0]}
            rotation={[0, phase * 1.3, 0]}
          >
            <boxGeometry args={[0.3 * pulse, beamHeight, 0.3 * pulse]} />
            <meshStandardMaterial
              color="#E0FFFF"
              emissive="#7DF9FF"
              emissiveIntensity={1.65}
              toneMapped={false}
            />
          </mesh>

          {/* Translucent Rotating Outer Aqua Light Shaft */}
          <mesh
            position={[0, beamHeight / 2, 0]}
            rotation={[0, -phase * 0.9, 0]}
          >
            <boxGeometry args={[0.64 * pulse, beamHeight, 0.64 * pulse]} />
            <meshStandardMaterial
              color="#22D3EE"
              emissive="#06B6D4"
              emissiveIntensity={1.15}
              transparent
              opacity={0.34}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>

          {/* Expanding Shockwave Halo Ring right at Beacon Ignition */}
          {beamPower < 0.98 && (
            <mesh
              position={[0, 0.25, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={1 + beamPower * 5.2}
            >
              <ringGeometry args={[0.62, 0.85, 32]} />
              <meshBasicMaterial
                color="#A5F3FC"
                transparent
                opacity={Math.max(0, (1 - beamPower) * 0.9)}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          )}

          {/* Point Light Illuminating the Hero & Pyramid in Vibrant Cyan Glow */}
          <pointLight
            position={[0, 1.4, 0]}
            color="#5CECE6"
            intensity={5.5 * beamPower}
            distance={14}
            decay={1.8}
          />
        </group>
      )}
    </group>
  );
};

// ============================================================================
// ARTICULATED @LUMIBON-STYLE 3D HERO CHARACTER (Sleek Hoodie + Cape + Bendable Limbs)
// ============================================================================
export const LumibonHero3D: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  headPitch?: number;
  headYaw?: number;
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
  headPitch = 0,
  headYaw = 0,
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
    () => new THREE.MeshStandardMaterial({ color: "#F4C7A6", roughness: 0.65 }),
    []
  );
  const hairMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#271E2E", roughness: 0.72 }),
    []
  );
  const hoodieMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#F1F5F9", roughness: 0.62 }),
    []
  );
  const jacketMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#1E293B", roughness: 0.65 }),
    []
  );
  const cyanAccentMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#38BDF8",
        emissive: "#0EA5E9",
        emissiveIntensity: 0.55,
        roughness: 0.4,
      }),
    []
  );
  const pantsMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#181C2A", roughness: 0.78 }),
    []
  );
  const capeMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#232F4A", roughness: 0.7 }),
    []
  );

  const headMats = useMemo(() => {
    const hair = new THREE.MeshStandardMaterial({
      color: "#271E2E",
      roughness: 0.72,
    });
    const skin = new THREE.MeshStandardMaterial({
      color: "#F4C7A6",
      roughness: 0.65,
    });
    const face = new THREE.MeshStandardMaterial({
      map: htex.heroFace,
      roughness: 0.62,
    });
    return [hair, hair, hair, skin, face, hair];
  }, [htex]);

  const legL = Math.sin(walkPhase) * 0.42;
  const legR = -legL;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Contact AO Shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <planeGeometry args={[1.3, 1.3]} />
        <meshBasicMaterial map={tex.contactAO} transparent depthWrite={false} />
      </mesh>

      {/* Upper Body Pivot */}
      <group position={[0, 0.8, 0]} rotation={[torsoPitch, 0, 0]}>
        {/* Torso: Sleek Cream Hoodie inside Dark Navy Tech Jacket */}
        <mesh position={[0, 0.44, 0]} material={jacketMat} castShadow receiveShadow>
          <boxGeometry args={[0.62, 0.88, 0.34]} />
        </mesh>
        <mesh position={[0, 0.46, 0.02]} material={hoodieMat} castShadow>
          <boxGeometry args={[0.34, 0.82, 0.34]} />
        </mesh>
        {/* Cyan Collar / Chest Accent */}
        <mesh position={[0, 0.84, 0.04]} material={cyanAccentMat}>
          <boxGeometry args={[0.52, 0.09, 0.36]} />
        </mesh>

        {/* Flowing Adventurer Cape behind back */}
        <group
          position={[0, 0.82, -0.19]}
          rotation={[0.24 + Math.sin(capeWave) * 0.14, 0, 0]}
        >
          <mesh position={[0, -0.52, -0.02]} material={capeMat} castShadow>
            <boxGeometry args={[0.56, 1.04, 0.05]} />
          </mesh>
          <mesh position={[0, -0.96, -0.025]} material={cyanAccentMat}>
            <boxGeometry args={[0.56, 0.08, 0.055]} />
          </mesh>
        </group>

        {/* Head + 3D Extruded Hair Tufts */}
        <group position={[0, 1.18, 0]} rotation={[headPitch, headYaw, 0]}>
          <mesh material={headMats} castShadow receiveShadow>
            <boxGeometry args={[0.62, 0.62, 0.62]} />
          </mesh>
          <mesh position={[0, 0.31, 0]} material={hairMat} castShadow>
            <boxGeometry args={[0.66, 0.09, 0.66]} />
          </mesh>
          <mesh position={[-0.14, 0.25, 0.32]} material={hairMat} castShadow>
            <boxGeometry args={[0.2, 0.12, 0.06]} />
          </mesh>
          <mesh position={[0.18, 0.26, 0.32]} material={hairMat} castShadow>
            <boxGeometry args={[0.16, 0.1, 0.06]} />
          </mesh>
        </group>

        {/* Left Bendable Arm */}
        <group position={[-0.45, 0.76, 0]} rotation={leftArmRot}>
          <mesh position={[0, -0.18, 0]} material={jacketMat} castShadow>
            <boxGeometry args={[0.27, 0.39, 0.27]} />
          </mesh>
          <group position={[0, -0.36, 0]} rotation={[leftElbowBend, 0, 0]}>
            <mesh position={[0, -0.18, 0]} material={hoodieMat} castShadow>
              <boxGeometry args={[0.25, 0.28, 0.25]} />
            </mesh>
            <mesh position={[0, -0.34, 0]} material={skinMat} castShadow>
              <boxGeometry args={[0.23, 0.14, 0.23]} />
            </mesh>
          </group>
        </group>

        {/* Right Bendable Arm + Optional Glowing 3D Nether Star */}
        <group position={[0.45, 0.76, 0]} rotation={rightArmRot}>
          <mesh position={[0, -0.18, 0]} material={jacketMat} castShadow>
            <boxGeometry args={[0.27, 0.39, 0.27]} />
          </mesh>
          <group position={[0, -0.36, 0]} rotation={[rightElbowBend, 0, 0]}>
            <mesh position={[0, -0.18, 0]} material={hoodieMat} castShadow>
              <boxGeometry args={[0.25, 0.28, 0.25]} />
            </mesh>
            <mesh position={[0, -0.34, 0]} material={skinMat} castShadow>
              <boxGeometry args={[0.23, 0.14, 0.23]} />
            </mesh>
            {holdNetherStar && (
              <NetherStar3D
                position={[0, -0.58, 0.14]}
                scale={0.95}
                phase={starPhase}
                intensity={2.8}
              />
            )}
          </group>
        </group>
      </group>

      {/* Left & Right Legs */}
      <group position={[-0.16, 0.8, 0]} rotation={[legL, 0, 0]}>
        <mesh position={[0, -0.4, 0]} material={pantsMat} castShadow>
          <boxGeometry args={[0.28, 0.8, 0.28]} />
        </mesh>
      </group>
      <group position={[0.16, 0.8, 0]} rotation={[legR, 0, 0]}>
        <mesh position={[0, -0.4, 0]} material={pantsMat} castShadow>
          <boxGeometry args={[0.28, 0.8, 0.28]} />
        </mesh>
      </group>
    </group>
  );
};
