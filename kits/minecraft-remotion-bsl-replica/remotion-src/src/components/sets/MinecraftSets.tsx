import React from "react";
import * as THREE from "three";
import { getUltraTextures, tilePBR } from "../../textures/ultraTextures";
import { UltraMinecraftLantern } from "../UltraShaderPipeline";

// Reusable Ultra-Shader BSL Oak Cabin with PBR relief, shadows & HDR glowing windows!
export const MinecraftCabin: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  hasCrashHole?: boolean;
}> = ({ position = [0, 0, 0], rotation = [0, 0, 0], hasCrashHole = false }) => {
  const tex = getUltraTextures();
  const wallPBR = tilePBR(tex.oakPlanks, 5, 4, "u_cabin_wall");
  const roofPBR = tilePBR(tex.spruceRoof, 6, 1, "u_cabin_roof");
  const logPBR = tilePBR(tex.oakLog, 1, 5, "u_cabin_log");

  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 2.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[6.2, 4.4, 5.6]} />
        <meshStandardMaterial map={wallPBR.map} bumpMap={wallPBR.bumpMap} bumpScale={0.055} roughness={0.82} />
      </mesh>
      {[
        [-3.15, 2.2, 2.85],
        [3.15, 2.2, 2.85],
        [-3.15, 2.2, -2.85],
        [3.15, 2.2, -2.85],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} castShadow receiveShadow>
          <boxGeometry args={[0.55, 4.6, 0.55]} />
          <meshStandardMaterial map={logPBR.map} bumpMap={logPBR.bumpMap} bumpScale={0.06} roughness={0.86} />
        </mesh>
      ))}
      {[0, 1, 2, 3, 4].map((step) => (
        <mesh key={step} position={[0, 4.55 + step * 0.52, 0]} castShadow receiveShadow>
          <boxGeometry args={[7.2 - step * 1.25, 0.58, 6.6]} />
          <meshStandardMaterial map={roofPBR.map} bumpMap={roofPBR.bumpMap} bumpScale={0.055} roughness={0.85} />
        </mesh>
      ))}
      {/* HDR Emissive Glowing Cabin Windows */}
      <group position={[-1.4, 2.0, 2.84]}>
        <mesh>
          <boxGeometry args={[1.65, 1.35, 0.1]} />
          <meshStandardMaterial
            color="#FFF0B8"
            emissive="#FF9C28"
            emissiveIntensity={2.4}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[1.68, 0.12, 0.04]} />
          <meshStandardMaterial color="#4D3520" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[0.12, 1.38, 0.04]} />
          <meshStandardMaterial color="#4D3520" roughness={0.85} />
        </mesh>
      </group>
      <mesh position={[3.14, 2.1, 0.8]}>
        <boxGeometry args={[0.1, 1.45, 1.5]} />
        <meshStandardMaterial
          color="#FFF0B8"
          emissive="#FF9C28"
          emissiveIntensity={2.4}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, 5.2, 2.84]}>
        <boxGeometry args={[1.1, 0.9, 0.1]} />
        <meshStandardMaterial
          color="#FFF2BC"
          emissive="#FFA430"
          emissiveIntensity={2.2}
          toneMapped={false}
        />
      </mesh>
      <UltraMinecraftLantern position={[2.2, 2.85, 3.15]} scale={0.9} lightIntensity={10} />

      {hasCrashHole && (
        <group position={[0.4, 1.85, 2.86]}>
          <mesh position={[0, -0.3, 0]}>
            <boxGeometry args={[0.95, 2.1, 0.14]} />
            <meshStandardMaterial color="#FFE290" emissive="#FFA834" emissiveIntensity={2.4} toneMapped={false} />
          </mesh>
          <mesh position={[0, 0.95, 0]}>
            <boxGeometry args={[0.68, 0.85, 0.14]} />
            <meshStandardMaterial color="#FFEBA0" emissive="#FFBA44" emissiveIntensity={2.6} toneMapped={false} />
          </mesh>
        </group>
      )}
    </group>
  );
};

// Reflective BSL Water helper (MeshPhysicalMaterial + animated normalMap from engine_minecraftv1.js!)
const BSLWaterPlane: React.FC<{
  position: [number, number, number];
  size: [number, number];
}> = ({ position, size }) => {
  const tex = getUltraTextures();
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={size} />
      <meshPhysicalMaterial
        color="#23578A"
        roughness={0.08}
        metalness={0.22}
        clearcoat={1.0}
        clearcoatRoughness={0.06}
        normalMap={tex.waterNormal}
        normalScale={new THREE.Vector2(0.45, 0.45)}
        transparent
        opacity={0.88}
      />
    </mesh>
  );
};

// SET 1: Moon Silhouette Ridge with subtle HDR Moon Bloom
export const MoonSilhouetteSet: React.FC<{
  showSunflower?: boolean;
  sunsetMode?: boolean;
  moonScale?: number;
}> = ({ showSunflower = false, sunsetMode = false, moonScale = 1 }) => {
  const tex = getUltraTextures();
  return (
    <group>
      <mesh position={[0, 3.45, -8.5]} scale={moonScale}>
        <planeGeometry args={[8.4, 8.4]} />
        <meshStandardMaterial
          map={sunsetMode ? tex.sunsetSun : tex.moon}
          emissive={sunsetMode ? "#F0C892" : "#C4D0E4"}
          emissiveMap={sunsetMode ? tex.sunsetSun : tex.moon}
          emissiveIntensity={0.62}
        />
      </mesh>
      {[
        [-6.8, 5.2, -9],
        [6.8, 1.1, -9],
        [5.9, 4.6, -9],
      ].map(([sx, sy, sz], i) => (
        <mesh key={i} position={[sx, sy, sz]}>
          <boxGeometry args={[0.1, 0.1, 0.05]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={2.0} toneMapped={false} />
        </mesh>
      ))}
      <mesh position={[0, -0.95, 0]}>
        <boxGeometry args={[32, 1.9, 8]} />
        <meshBasicMaterial color={sunsetMode ? "#120905" : "#121A11"} />
      </mesh>
      {showSunflower && (
        <group position={[3.6, 0, -0.4]}>
          <mesh position={[0, 0.9, 0]} castShadow>
            <boxGeometry args={[0.2, 1.8, 0.2]} />
            <meshStandardMaterial color="#2D7E28" roughness={0.8} />
          </mesh>
          <mesh position={[0, 1.85, 0.08]}>
            <boxGeometry args={[0.62, 0.62, 0.16]} />
            <meshStandardMaterial color="#F4CE32" emissive="#C89A10" emissiveIntensity={0.6} />
          </mesh>
          <mesh position={[0, 1.85, 0.18]}>
            <boxGeometry args={[0.28, 0.28, 0.08]} />
            <meshStandardMaterial color="#7C4D1E" roughness={0.85} />
          </mesh>
        </group>
      )}
    </group>
  );
};

// SET 2: Cabin & Lakeside Path with PBR Relief + Reflective BSL Lake + 3D Grass Tufts!
export const CabinPathSet: React.FC<{ hasCrashHole?: boolean }> = ({ hasCrashHole = false }) => {
  const tex = getUltraTextures();
  const grassField = tilePBR(tex.grassTop, 28, 30, "u_path_grass");
  const dirtPath = tilePBR(tex.dirtPath, 4, 18, "u_path_dirt");
  const dockPlanks = tilePBR(tex.oakPlanks, 3, 4, "u_path_dock");
  const shrineBrick = tilePBR(tex.mossyStoneBrick, 2, 3, "u_path_shrine");

  return (
    <group>
      <mesh position={[0, -0.5, 0]} receiveShadow>
        <boxGeometry args={[42, 1, 46]} />
        <meshStandardMaterial map={grassField.map} bumpMap={grassField.bumpMap} bumpScale={0.055} roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.02, 2]} receiveShadow>
        <boxGeometry args={[4.4, 0.08, 22]} />
        <meshStandardMaterial map={dirtPath.map} bumpMap={dirtPath.bumpMap} bumpScale={0.05} roughness={0.9} />
      </mesh>
      <MinecraftCabin position={[-5.8, 0, 2.5]} rotation={[0, 0.22, 0]} hasCrashHole={hasCrashHole} />
      <group position={[4.5, 0, -5.5]}>
        <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.6, 3.0, 2.6]} />
          <meshStandardMaterial map={shrineBrick.map} bumpMap={shrineBrick.bumpMap} bumpScale={0.06} roughness={0.8} />
        </mesh>
        <mesh position={[0, 3.4, -0.2]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 0.8, 2.2]} />
          <meshStandardMaterial map={shrineBrick.map} bumpMap={shrineBrick.bumpMap} bumpScale={0.06} roughness={0.8} />
        </mesh>
      </group>
      {/* 3D Crossed Grass Blades Flanking Dirt Path (much more natural than solid blocks!) */}
      {[-3.6, -2.9, -2.4, 2.4, 2.9, 3.6].map((gx, ci) =>
        [-5, -3.5, -2, -0.5, 1, 2.5, 4, 5.5, 7, 8.5, 10].map((gz, ri) => (
          <group key={`${ci}-${ri}`} position={[gx, 0, gz]} rotation={[0, (ci + ri) * 0.7, 0]}>
            <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.68, 0.92 + ((ci + ri) % 3) * 0.18, 0.12]} />
              <meshStandardMaterial color={(ci + ri) % 2 === 0 ? "#558E6E" : "#44785B"} roughness={0.84} />
            </mesh>
            <mesh position={[0, 0.42, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
              <boxGeometry args={[0.68, 0.88 + ((ci + ri) % 2) * 0.2, 0.12]} />
              <meshStandardMaterial color={(ci + ri) % 2 === 0 ? "#4A8263" : "#5D9676"} roughness={0.84} />
            </mesh>
          </group>
        ))
      )}
      <BSLWaterPlane position={[0, 0.05, -13.5]} size={[36, 13]} />
      <mesh position={[0, 0.16, -9.2]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 0.24, 4.2]} />
        <meshStandardMaterial map={dockPlanks.map} bumpMap={dockPlanks.bumpMap} bumpScale={0.05} roughness={0.8} />
      </mesh>
      <mesh position={[-1.4, 1.4, -10.5]} castShadow>
        <boxGeometry args={[0.24, 2.6, 0.24]} />
        <meshStandardMaterial map={tex.oakLog.map} bumpMap={tex.oakLog.bumpMap} bumpScale={0.05} roughness={0.85} />
      </mesh>
      <UltraMinecraftLantern position={[-1.0, 2.1, -10.5]} scale={0.78} lightIntensity={9} />
      {[-9, -6, 7, 10, 13].map((tx, i) => (
        <group key={i} position={[tx, 0, -17 - (i % 2) * 3]}>
          <mesh position={[0, 2, 0]} castShadow>
            <boxGeometry args={[0.9, 4, 0.9]} />
            <meshStandardMaterial map={tex.oakLog.map} bumpMap={tex.oakLog.bumpMap} bumpScale={0.06} roughness={0.88} />
          </mesh>
          <mesh position={[0, 4.8, 0]} castShadow>
            <boxGeometry args={[3.2, 3.6, 3.2]} />
            <meshStandardMaterial color="#34594B" roughness={0.85} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// SET 3: Wooden Dock & Bamboo Wall with BSL Water + Real Iron HDR Lantern!
export const WoodenDockSet: React.FC = () => {
  const tex = getUltraTextures();
  const dockPlanks = tilePBR(tex.oakPlanks, 10, 4, "u_dock_planks");
  const bankPBR = tilePBR(tex.grassSide, 14, 1, "u_dock_bank");

  return (
    <group>
      <mesh position={[0, -0.25, 0.6]} receiveShadow>
        <boxGeometry args={[12, 0.5, 4.8]} />
        <meshStandardMaterial map={dockPlanks.map} bumpMap={dockPlanks.bumpMap} bumpScale={0.055} roughness={0.78} />
      </mesh>
      <BSLWaterPlane position={[0, -0.4, -7]} size={[36, 18]} />
      <mesh position={[0, -0.25, -2.5]} receiveShadow>
        <boxGeometry args={[18, 0.9, 2.4]} />
        <meshStandardMaterial map={bankPBR.map} bumpMap={bankPBR.bumpMap} bumpScale={0.05} roughness={0.86} />
      </mesh>
      <mesh position={[0, 2.8, -5.5]}>
        <boxGeometry args={[24, 6.5, 1.5]} />
        <meshStandardMaterial color="#2E4B3E" roughness={0.9} />
      </mesh>
      {Array.from({ length: 42 }).map((_, i) => {
        const bx = -6.4 + i * 0.32;
        const bh = 2.5 + ((i * 7) % 5) * 0.32;
        return (
          <mesh key={i} position={[bx, bh / 2 - 0.1, -1.9 - (i % 3) * 0.4]} castShadow receiveShadow>
            <boxGeometry args={[0.22, bh, 0.22]} />
            <meshStandardMaterial map={tex.bamboo.map} bumpMap={tex.bamboo.bumpMap} bumpScale={0.04} roughness={0.74} />
          </mesh>
        );
      })}
      <mesh position={[0.75, 1.55, -1.25]} castShadow receiveShadow>
        <boxGeometry args={[0.32, 3.2, 0.32]} />
        <meshStandardMaterial map={tex.oakLog.map} bumpMap={tex.oakLog.bumpMap} bumpScale={0.055} roughness={0.85} />
      </mesh>
      <UltraMinecraftLantern position={[0.75, 3.12, -1.25]} scale={1.15} lightIntensity={14} />
    </group>
  );
};

// SET 4: Animal Pen & Meadow
export const AnimalPenSet: React.FC = () => {
  const tex = getUltraTextures();
  const grassField = tilePBR(tex.grassTop, 22, 22, "u_pen_grass");
  return (
    <group>
      <mesh position={[0, -0.5, 0]} receiveShadow>
        <boxGeometry args={[32, 1, 32]} />
        <meshStandardMaterial map={grassField.map} bumpMap={grassField.bumpMap} bumpScale={0.05} roughness={0.86} />
      </mesh>
      {[-4, -2.5, -1, 0.5, 2, 3.5].map((fx, i) => (
        <React.Fragment key={i}>
          <mesh position={[fx, 0.6, 2.8]} castShadow receiveShadow>
            <boxGeometry args={[0.28, 1.25, 0.28]} />
            <meshStandardMaterial map={tex.oakPlanks.map} bumpMap={tex.oakPlanks.bumpMap} bumpScale={0.05} roughness={0.82} />
          </mesh>
          <mesh position={[fx, 0.6, -2.8]} castShadow receiveShadow>
            <boxGeometry args={[0.28, 1.25, 0.28]} />
            <meshStandardMaterial map={tex.oakPlanks.map} bumpMap={tex.oakPlanks.bumpMap} bumpScale={0.05} roughness={0.82} />
          </mesh>
        </React.Fragment>
      ))}
      <mesh position={[-0.25, 0.9, 2.8]} castShadow>
        <boxGeometry args={[8.0, 0.16, 0.14]} />
        <meshStandardMaterial map={tex.oakPlanks.map} roughness={0.82} />
      </mesh>
      <mesh position={[-0.25, 0.45, 2.8]} castShadow>
        <boxGeometry args={[8.0, 0.16, 0.14]} />
        <meshStandardMaterial map={tex.oakPlanks.map} roughness={0.82} />
      </mesh>
      <mesh position={[-0.25, 0.9, -2.8]} castShadow>
        <boxGeometry args={[8.0, 0.16, 0.14]} />
        <meshStandardMaterial map={tex.oakPlanks.map} roughness={0.82} />
      </mesh>
      <mesh position={[-3.0, 0.5, -1.8]} castShadow receiveShadow>
        <boxGeometry args={[1.1, 1.0, 1.1]} />
        <meshStandardMaterial map={tex.hayBale.map} bumpMap={tex.hayBale.bumpMap} bumpScale={0.05} roughness={0.85} />
      </mesh>
      <mesh position={[-1.8, 0.5, -2.0]} castShadow receiveShadow>
        <boxGeometry args={[1.0, 1.0, 1.0]} />
        <meshStandardMaterial map={tex.hayBale.map} bumpMap={tex.hayBale.bumpMap} bumpScale={0.05} roughness={0.85} />
      </mesh>
      <MinecraftCabin position={[7.5, 0, -6.5]} rotation={[0, -0.5, 0]} />
    </group>
  );
};

// SET 5: Mossy Cobblestone Shrine with PBR Stone Relief + HDR Glowing Ender Pearl!
export const MossyShrineSet: React.FC = () => {
  const tex = getUltraTextures();
  const grassField = tilePBR(tex.grassTop, 24, 24, "u_shrine_grass");
  const brickBase = tilePBR(tex.mossyStoneBrick, 3, 3, "u_shrine_brick_base");
  const brickTop = tilePBR(tex.mossyStoneBrick, 3, 1, "u_shrine_brick_top");
  const mossCap = tilePBR(tex.grassTop, 3, 3, "u_shrine_moss_cap");

  return (
    <group>
      <mesh position={[0, -0.5, 0]} receiveShadow>
        <boxGeometry args={[34, 1, 34]} />
        <meshStandardMaterial map={grassField.map} bumpMap={grassField.bumpMap} bumpScale={0.05} roughness={0.86} />
      </mesh>
      <mesh position={[0, 1.5, -0.8]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 3.0, 3.0]} />
        <meshStandardMaterial map={brickBase.map} bumpMap={brickBase.bumpMap} bumpScale={0.065} roughness={0.8} />
      </mesh>
      <mesh position={[0, 3.55, -0.15]} castShadow receiveShadow>
        <boxGeometry args={[3.0, 0.72, 3.3]} />
        <meshStandardMaterial map={brickTop.map} bumpMap={brickTop.bumpMap} bumpScale={0.065} roughness={0.8} />
      </mesh>
      <mesh position={[0, 3.96, -0.15]} receiveShadow>
        <boxGeometry args={[3.04, 0.14, 3.34]} />
        <meshStandardMaterial map={mossCap.map} bumpMap={mossCap.bumpMap} bumpScale={0.05} roughness={0.84} />
      </mesh>
      <mesh position={[0, 1.38, 0.72]}>
        <boxGeometry args={[0.62, 0.62, 0.14]} />
        <meshStandardMaterial color="#081418" roughness={0.95} />
      </mesh>
      <mesh position={[0, 1.38, 0.78]}>
        <boxGeometry args={[0.36, 0.36, 0.12]} />
        <meshStandardMaterial color="#66FFEE" emissive="#10C8B8" emissiveIntensity={3.0} toneMapped={false} />
      </mesh>
      <pointLight position={[0, 1.4, 1.5]} color="#18D8C8" intensity={5} distance={6} />
      <mesh position={[0, 0.42, 1.15]} castShadow receiveShadow>
        <boxGeometry args={[0.78, 0.84, 0.78]} />
        <meshStandardMaterial map={tex.cobblestone.map} bumpMap={tex.cobblestone.bumpMap} bumpScale={0.065} roughness={0.84} />
      </mesh>
      <MinecraftCabin position={[5.6, 0, -6.5]} rotation={[0, -0.45, 0]} />
      {[3.0, 4.2, 5.4, 6.6, 7.8].map((fx, i) => (
        <React.Fragment key={i}>
          <mesh position={[fx, 0.55, -2.0]} castShadow>
            <boxGeometry args={[0.24, 1.1, 0.24]} />
            <meshStandardMaterial map={tex.oakPlanks.map} roughness={0.82} />
          </mesh>
          <mesh position={[fx, 0.22, -1.2]} castShadow>
            <boxGeometry args={[0.3, 0.32, 0.3]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#E83848" : "#F8FAFC"} roughness={0.65} />
          </mesh>
        </React.Fragment>
      ))}
      <mesh position={[5.4, 0.82, -2.0]} castShadow>
        <boxGeometry args={[5.2, 0.14, 0.14]} />
        <meshStandardMaterial map={tex.oakPlanks.map} roughness={0.82} />
      </mesh>
    </group>
  );
};

// SET 6: Cozy Cabin Interior with PBR Planks + Real Hanging HDR Lantern!
export const CabinInteriorSet: React.FC = () => {
  const tex = getUltraTextures();
  const wallBack = tilePBR(tex.oakPlanksWarm, 8, 4, "u_int_wb");
  const wallSide = tilePBR(tex.oakPlanksWarm, 8, 4, "u_int_ws");
  const floorPBR = tilePBR(tex.spruceRoof, 8, 8, "u_int_fl");
  const ceilPBR = tilePBR(tex.oakPlanksWarm, 8, 8, "u_int_cl");
  const cobbleB = tilePBR(tex.cobblestone, 10, 1, "u_int_cb");
  const cobbleS = tilePBR(tex.cobblestone, 9, 1, "u_int_cs");

  return (
    <group>
      <mesh position={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[10.5, 0.2, 9.5]} />
        <meshStandardMaterial map={floorPBR.map} bumpMap={floorPBR.bumpMap} bumpScale={0.055} roughness={0.78} />
      </mesh>
      <mesh position={[0, 4.4, 0]}>
        <boxGeometry args={[10.5, 0.2, 9.5]} />
        <meshStandardMaterial map={ceilPBR.map} bumpMap={ceilPBR.bumpMap} bumpScale={0.05} roughness={0.8} />
      </mesh>
      <mesh position={[0, 2.2, -3.5]} receiveShadow>
        <boxGeometry args={[10.5, 4.4, 0.2]} />
        <meshStandardMaterial map={wallBack.map} bumpMap={wallBack.bumpMap} bumpScale={0.055} roughness={0.78} />
      </mesh>
      <mesh position={[-4.6, 2.2, 0.5]} receiveShadow>
        <boxGeometry args={[0.2, 4.4, 9.0]} />
        <meshStandardMaterial map={wallSide.map} bumpMap={wallSide.bumpMap} bumpScale={0.055} roughness={0.78} />
      </mesh>
      <mesh position={[4.6, 2.2, 0.5]} receiveShadow>
        <boxGeometry args={[0.2, 4.4, 9.0]} />
        <meshStandardMaterial map={wallSide.map} bumpMap={wallSide.bumpMap} bumpScale={0.055} roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.5, -3.38]} receiveShadow>
        <boxGeometry args={[10.2, 0.85, 0.14]} />
        <meshStandardMaterial map={cobbleB.map} bumpMap={cobbleB.bumpMap} bumpScale={0.065} roughness={0.84} />
      </mesh>
      <mesh position={[-4.48, 0.5, 0.5]} receiveShadow>
        <boxGeometry args={[0.14, 0.85, 8.8]} />
        <meshStandardMaterial map={cobbleS.map} bumpMap={cobbleS.bumpMap} bumpScale={0.065} roughness={0.84} />
      </mesh>
      <mesh position={[4.48, 0.5, 0.5]} receiveShadow>
        <boxGeometry args={[0.14, 0.85, 8.8]} />
        <meshStandardMaterial map={cobbleS.map} bumpMap={cobbleS.bumpMap} bumpScale={0.065} roughness={0.84} />
      </mesh>
      <mesh position={[0, 2.35, -3.36]}>
        <boxGeometry args={[2.1, 1.55, 0.12]} />
        <meshStandardMaterial map={tex.oakLog.map} roughness={0.85} />
      </mesh>
      <mesh position={[0, 2.35, -3.28]}>
        <boxGeometry args={[1.75, 1.25, 0.08]} />
        <meshStandardMaterial color="#2C4240" roughness={0.35} metalness={0.2} />
      </mesh>
      {/* Hanging Real Iron Minecraft Lantern with HDR Bloom! */}
      <mesh position={[0, 3.65, -1.6]}>
        <boxGeometry args={[0.08, 1.35, 0.08]} />
        <meshStandardMaterial color="#242933" metalness={0.8} roughness={0.3} />
      </mesh>
      <UltraMinecraftLantern position={[0, 2.42, -1.6]} scale={1.15} lightIntensity={18} />
      <group position={[-2.1, 0.45, -2.5]}>
        <mesh position={[-0.65, 0.15, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.1, 0.42, 1.15]} />
          <meshStandardMaterial color="#F4F2EA" roughness={0.85} />
        </mesh>
        <mesh position={[0.45, 0.15, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.3, 0.42, 1.15]} />
          <meshStandardMaterial color="#C82222" roughness={0.8} />
        </mesh>
      </group>
      <mesh position={[1.35, 0.72, -2.55]} castShadow receiveShadow>
        <boxGeometry args={[1.25, 0.16, 1.1]} />
        <meshStandardMaterial map={tex.oakPlanksWarm.map} roughness={0.8} />
      </mesh>
      <mesh position={[1.65, 2.35, -3.34]}>
        <boxGeometry args={[1.05, 0.85, 0.08]} />
        <meshStandardMaterial color="#8F5E34" roughness={0.82} />
      </mesh>
      <mesh position={[1.65, 2.35, -3.28]}>
        <boxGeometry args={[0.62, 0.34, 0.06]} />
        <meshStandardMaterial color="#D44838" roughness={0.65} />
      </mesh>
      <mesh position={[2.65, 0.68, -2.4]} castShadow receiveShadow>
        <boxGeometry args={[1.15, 1.15, 1.15]} />
        <meshStandardMaterial map={tex.chestFront} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.12, -0.35]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4.8, 2.1]} />
        <meshStandardMaterial map={tex.redRug} roughness={0.92} />
      </mesh>
    </group>
  );
};

// SET 7: Sunset Parade Ridge with HDR Golden Sun
export const SunsetParadeSet: React.FC<{ silhouetteMode?: boolean }> = ({ silhouetteMode = false }) => {
  const tex = getUltraTextures();
  const grassPBR = tilePBR(tex.grassTop, 24, 12, "u_sunset_grass");
  return (
    <group>
      <mesh position={[1.8, 3.65, -9.5]}>
        <planeGeometry args={[9.4, 9.4]} />
        <meshStandardMaterial
          map={tex.sunsetSun}
          emissive="#F4D4A4"
          emissiveMap={tex.sunsetSun}
          emissiveIntensity={0.68}
        />
      </mesh>
      <mesh position={[0, -0.95, 0]} receiveShadow>
        <boxGeometry args={[36, 1.9, 12]} />
        {silhouetteMode ? (
          <meshBasicMaterial color="#120905" />
        ) : (
          <meshStandardMaterial map={grassPBR.map} bumpMap={grassPBR.bumpMap} bumpScale={0.05} roughness={0.86} />
        )}
      </mesh>
    </group>
  );
};

// SET 8: Sunrise Clouds & Finale with HDR Glowing Golden Pixel Sun!
export const SunriseFinaleSet: React.FC<{
  showCliff?: boolean;
  showGiantSun?: boolean;
}> = ({ showCliff = false, showGiantSun = true }) => {
  const tex = getUltraTextures();
  const cliffSide = tilePBR(tex.grassSide, 6, 2, "u_cliff_side");
  const cliffTop = tilePBR(tex.grassTop, 6, 5, "u_cliff_top");

  return (
    <group>
      {showGiantSun && (
        <mesh position={[0, 2.2, -7.8]}>
          <planeGeometry args={[7.4, 7.4]} />
          <meshStandardMaterial
            map={tex.sun}
            emissive="#F0B454"
            emissiveMap={tex.sun}
            emissiveIntensity={0.78}
          />
        </mesh>
      )}
      {[
        [-5.8, 4.5, -8.5],
        [-4.2, 3.9, -8.5],
        [4.4, 4.6, -8.5],
        [5.9, 3.4, -8.5],
        [-5.0, 2.6, -8.5],
        [5.2, 2.2, -8.5],
      ].map(([sx, sy, sz], i) => (
        <mesh key={i} position={[sx, sy, sz]}>
          <boxGeometry args={[0.09, 0.09, 0.04]} />
          <meshStandardMaterial color="#FFF4DC" emissive="#FFE6B0" emissiveIntensity={2.2} toneMapped={false} />
        </mesh>
      ))}
      {[
        [-5.8, -2.05, -2.5, 2.9, 0.38, 2.2],
        [-2.7, -2.18, -3.5, 3.3, 0.42, 2.5],
        [0.4, -2.1, -2.8, 3.1, 0.36, 2.2],
        [3.6, -2.15, -3.2, 3.5, 0.4, 2.4],
        [6.3, -2.0, -2.2, 2.8, 0.38, 2.0],
        [-4.2, -2.22, -5.8, 4.2, 0.35, 2.8],
        [1.5, -2.22, -6.2, 4.6, 0.35, 2.8],
        [5.4, -2.18, -5.5, 3.8, 0.35, 2.6],
      ].map(([cx, cy, cz, cw, ch, cd], i) => (
        <mesh key={i} position={[cx, cy, cz]} receiveShadow>
          <boxGeometry args={[cw, ch, cd]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#B87A92" : "#E09C82"}
            emissive={i % 2 === 0 ? "#4A2238" : "#7A3A28"}
            emissiveIntensity={0.35}
            roughness={0.9}
          />
        </mesh>
      ))}
      {showCliff && (
        <group position={[-4.5, -1.2, 0]}>
          <mesh position={[0, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[8.5, 2.6, 6.0]} />
            <meshStandardMaterial map={cliffSide.map} bumpMap={cliffSide.bumpMap} bumpScale={0.055} roughness={0.86} />
          </mesh>
          <mesh position={[0, 1.32, 0]} receiveShadow>
            <boxGeometry args={[8.5, 0.14, 6.0]} />
            <meshStandardMaterial map={cliffTop.map} bumpMap={cliffTop.bumpMap} bumpScale={0.05} roughness={0.86} />
          </mesh>
        </group>
      )}
    </group>
  );
};
