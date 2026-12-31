import React, { useMemo } from "react";
import * as THREE from "three";
import { getUltraTextures, PBRPair } from "../../textures/ultraTextures";

export type HeldItemType =
  | "none"
  | "sword"
  | "diamond"
  | "seeds"
  | "carrot"
  | "golden_apple"
  | "snowball"
  | "rod_diamond"
  | "rod_bobber";

const SILHOUETTE_COLOR = "#0F1016";

function usePBRMat(silhouette?: boolean, color = "#ffffff", pbr?: PBRPair, roughness = 0.76) {
  return useMemo(() => {
    if (silhouette) {
      return new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR });
    }
    if (pbr) {
      return new THREE.MeshStandardMaterial({
        map: pbr.map,
        bumpMap: pbr.bumpMap,
        bumpScale: 0.032,
        roughness,
      });
    }
    return new THREE.MeshStandardMaterial({ color, roughness });
  }, [silhouette, color, pbr, roughness]);
}

const ContactAO: React.FC<{ scale?: number; visible?: boolean }> = ({ scale = 1.35, visible = true }) => {
  const tex = getUltraTextures();
  if (!visible) return null;
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
      <planeGeometry args={[scale, scale]} />
      <meshBasicMaterial map={tex.contactAO} transparent depthWrite={false} />
    </mesh>
  );
};

export const FloatingItem: React.FC<{
  type: HeldItemType;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  silhouette?: boolean;
  bobPhase?: number;
}> = ({ type, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, silhouette, bobPhase = 0 }) => {
  const tex = getUltraTextures();
  if (type === "none") return null;

  if (type === "sword") {
    const bladeColor = silhouette ? SILHOUETTE_COLOR : "#E6EFF8";
    const edgeColor = silhouette ? SILHOUETTE_COLOR : "#9DAAB8";
    const hiltColor = silhouette ? SILHOUETTE_COLOR : "#5D4226";
    return (
      <group position={position} rotation={rotation} scale={scale}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <mesh key={i} position={[0, i * 0.085, i * 0.085]} castShadow={!silhouette}>
            <boxGeometry args={[0.06, 0.135, 0.135]} />
            {silhouette ? (
              <meshBasicMaterial color={bladeColor} />
            ) : (
              <meshStandardMaterial
                color={i === 7 ? "#FFFFFF" : i % 2 === 0 ? bladeColor : edgeColor}
                metalness={0.55}
                roughness={0.25}
              />
            )}
          </mesh>
        ))}
        <mesh position={[0, 0.04, 0.04]} rotation={[Math.PI / 4, 0, 0]} castShadow={!silhouette}>
          <boxGeometry args={[0.09, 0.42, 0.11]} />
          {silhouette ? (
            <meshBasicMaterial color={hiltColor} />
          ) : (
            <meshStandardMaterial color="#4C5663" metalness={0.6} roughness={0.35} />
          )}
        </mesh>
        <mesh position={[0, -0.15, -0.15]} rotation={[-Math.PI / 4, 0, 0]}>
          <boxGeometry args={[0.07, 0.1, 0.34]} />
          {silhouette ? (
            <meshBasicMaterial color={hiltColor} />
          ) : (
            <meshStandardMaterial color={hiltColor} roughness={0.8} />
          )}
        </mesh>
      </group>
    );
  }

  if (type === "diamond") {
    return (
      <group position={position} rotation={[0, bobPhase, Math.PI / 4]} scale={scale}>
        {/* True HDR Emissive Cyan Diamond with crisp faceted crystal + electric-cyan Bloom */}
        <mesh>
          <boxGeometry args={[0.32, 0.32, 0.14]} />
          <meshStandardMaterial
            map={tex.diamond}
            color="#66F7FF"
            emissive="#01D8EE"
            emissiveIntensity={2.0}
            roughness={0.18}
            metalness={0.2}
            toneMapped={false}
          />
        </mesh>
        <pointLight color="#01E5F5" intensity={5.2} distance={6.5} decay={1.9} />
      </group>
    );
  }

  if (type === "seeds") {
    return (
      <group position={position} rotation={rotation} scale={scale}>
        {[-0.09, 0, 0.09, 0.04, -0.05].map((ox, i) => (
          <mesh key={i} position={[ox, (i % 2) * 0.06, (i - 2) * 0.04]} castShadow>
            <boxGeometry args={[0.1, 0.07, 0.08]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#92E238" : "#64B824"} roughness={0.65} />
          </mesh>
        ))}
      </group>
    );
  }

  if (type === "carrot") {
    return (
      <group position={position} rotation={rotation} scale={scale}>
        <mesh position={[0, 0, 0]} rotation={[0, 0, -0.4]} castShadow>
          <boxGeometry args={[0.16, 0.38, 0.16]} />
          <meshStandardMaterial color="#F47A1D" roughness={0.62} />
        </mesh>
        <mesh position={[0.08, 0.24, 0]}>
          <boxGeometry args={[0.18, 0.14, 0.14]} />
          <meshStandardMaterial color="#4FA832" roughness={0.75} />
        </mesh>
      </group>
    );
  }

  if (type === "golden_apple") {
    return (
      <group position={position} rotation={rotation} scale={scale}>
        <mesh>
          <boxGeometry args={[0.28, 0.28, 0.28]} />
          <meshStandardMaterial
            color="#FFE055"
            emissive="#FFAE18"
            emissiveIntensity={2.8}
            metalness={0.5}
            roughness={0.2}
            toneMapped={false}
          />
        </mesh>
        <pointLight color="#FFBE22" intensity={5.5} distance={5.5} />
      </group>
    );
  }

  if (type === "snowball") {
    return (
      <group position={position} rotation={rotation} scale={scale}>
        <mesh>
          <boxGeometry args={[0.28, 0.28, 0.28]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive="#AEEBFF"
            emissiveIntensity={1.6}
            roughness={0.35}
            toneMapped={false}
          />
        </mesh>
        <pointLight color="#BEEBFF" intensity={3.5} distance={4.5} />
      </group>
    );
  }

  if (type === "rod_diamond" || type === "rod_bobber") {
    const sway = Math.sin(bobPhase * 2.5) * 0.1;
    return (
      <group position={position} rotation={rotation} scale={scale}>
        <mesh position={[0, 0.56, 0.72]} rotation={[-0.78, 0, 0]} castShadow={!silhouette}>
          <boxGeometry args={[0.07, 0.07, 1.8]} />
          {silhouette ? (
            <meshBasicMaterial color={SILHOUETTE_COLOR} />
          ) : (
            <meshStandardMaterial color="#7C5230" roughness={0.82} />
          )}
        </mesh>
        <mesh position={[0, 0.34, 1.4 + sway * 0.3]}>
          <boxGeometry args={[0.025, 1.35, 0.025]} />
          <meshBasicMaterial color={silhouette ? "#8AA8D8" : "#DCEBFF"} />
        </mesh>
        {type === "rod_diamond" ? (
          <FloatingItem type="diamond" position={[0, -0.38, 1.4 + sway]} scale={1.05} bobPhase={bobPhase} />
        ) : (
          <group position={[0, -0.35, 1.4 + sway]}>
            <mesh position={[0, 0.06, 0]}>
              <boxGeometry args={[0.14, 0.12, 0.14]} />
              <meshStandardMaterial color="#DC2626" roughness={0.45} />
            </mesh>
            <mesh position={[0, -0.06, 0]}>
              <boxGeometry args={[0.14, 0.12, 0.14]} />
              <meshStandardMaterial color="#F8FAFC" roughness={0.45} />
            </mesh>
          </group>
        )}
      </group>
    );
  }

  return null;
};

export const BabyZombie: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  silhouette?: boolean;
  runPhase?: number;
  armRaise?: number;
  heldItem?: HeldItemType;
  sad?: boolean;
  swordBack?: boolean;
  victoryWave?: boolean;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  silhouette = false,
  runPhase = 0,
  armRaise = 0,
  heldItem = "none",
  sad = false,
  swordBack = false,
  victoryWave = false,
}) => {
  const tex = getUltraTextures();
  const swing = Math.sin(runPhase) * 0.55;
  const skinMat = usePBRMat(silhouette, "#72B64F", tex.zombieSkin, 0.72);
  const shirtMat = usePBRMat(silhouette, "#1DB8C6", undefined, 0.74);
  const pantsMat = usePBRMat(silhouette, "#443898", undefined, 0.8);

  const headMaterials = useMemo(() => {
    if (silhouette) return new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR });
    const side = new THREE.MeshStandardMaterial({
      map: tex.zombieSkin.map,
      bumpMap: tex.zombieSkin.bumpMap,
      bumpScale: 0.028,
      roughness: 0.72,
    });
    const face = new THREE.MeshStandardMaterial({ map: tex.zombieFace, roughness: 0.68 });
    return [side, side, side, side, face, side];
  }, [silhouette, tex]);

  const eyeGlowMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#FFFFFF",
        emissive: "#FFFFE0",
        emissiveIntensity: 2.5,
        toneMapped: false,
      }),
    []
  );

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <group position={[0, 1.02, 0]} rotation={[sad ? 0.35 : 0, 0, 0]}>
        <mesh material={headMaterials} castShadow={!silhouette} receiveShadow={!silhouette}>
          <boxGeometry args={[0.72, 0.72, 0.72]} />
        </mesh>
        {/* 3D Extruded Angry Eyebrows (subtle minecraftv1 layered depth!) */}
        {!silhouette && (
          <>
            <mesh position={[-0.17, 0.04, 0.368]} rotation={[0, 0, -0.15]} castShadow>
              <boxGeometry args={[0.22, 0.07, 0.03]} />
              <meshStandardMaterial color="#3A6424" roughness={0.75} />
            </mesh>
            <mesh position={[0.17, 0.04, 0.368]} rotation={[0, 0, 0.15]} castShadow>
              <boxGeometry args={[0.22, 0.07, 0.03]} />
              <meshStandardMaterial color="#3A6424" roughness={0.75} />
            </mesh>
          </>
        )}
        {silhouette && (
          <>
            <mesh position={[-0.14, -0.02, 0.365]} material={eyeGlowMat}>
              <boxGeometry args={[0.09, 0.08, 0.01]} />
            </mesh>
            <mesh position={[0.14, -0.02, 0.365]} material={eyeGlowMat}>
              <boxGeometry args={[0.09, 0.08, 0.01]} />
            </mesh>
            <mesh position={[0.365, -0.02, 0.16]} material={eyeGlowMat}>
              <boxGeometry args={[0.01, 0.075, 0.08]} />
            </mesh>
            <mesh position={[0.365, -0.02, -0.04]} material={eyeGlowMat}>
              <boxGeometry args={[0.01, 0.075, 0.08]} />
            </mesh>
            <mesh position={[-0.365, -0.02, 0.18]} material={eyeGlowMat}>
              <boxGeometry args={[0.01, 0.075, 0.085]} />
            </mesh>
            <mesh position={[-0.365, -0.02, -0.02]} material={eyeGlowMat}>
              <boxGeometry args={[0.01, 0.075, 0.085]} />
            </mesh>
          </>
        )}
      </group>

      <mesh position={[0, 0.48, 0]} material={shirtMat} castShadow={!silhouette} receiveShadow={!silhouette}>
        <boxGeometry args={[0.42, 0.46, 0.24]} />
      </mesh>

      <group
        position={[-0.31, 0.62, 0]}
        rotation={[
          sad ? -0.2 : victoryWave ? -2.35 : -1.25 - armRaise * 1.1 + swing * 0.25,
          0,
          victoryWave ? -0.55 : 0,
        ]}
      >
        <mesh position={[0, -0.18, 0]} material={skinMat} castShadow={!silhouette}>
          <boxGeometry args={[0.19, 0.46, 0.19]} />
        </mesh>
      </group>

      <group
        position={[0.31, 0.62, 0]}
        rotation={[
          sad ? -0.2 : swordBack ? 1.15 : victoryWave ? -2.45 : -1.45 - armRaise * 0.85 - swing * 0.2,
          0,
          victoryWave ? 0.65 : 0,
        ]}
      >
        <mesh position={[0, -0.18, 0]} material={skinMat} castShadow={!silhouette}>
          <boxGeometry args={[0.19, 0.46, 0.19]} />
        </mesh>
        {heldItem !== "none" && (
          <FloatingItem
            type={heldItem}
            position={[0.02, -0.38, 0.08]}
            rotation={
              heldItem === "sword"
                ? swordBack
                  ? [-2.15, 0, 0]
                  : [0.65, 0, 0]
                : heldItem === "rod_diamond"
                ? [1.45, 0, 0]
                : [1.3, 0, 0]
            }
            scale={heldItem === "sword" ? 1.15 : 0.95}
            silhouette={silhouette}
            bobPhase={runPhase}
          />
        )}
      </group>

      <group position={[-0.11, 0.24, 0]} rotation={[sad ? -1.4 : swing, 0, 0]}>
        <mesh position={[0, -0.15, 0]} material={pantsMat} castShadow={!silhouette}>
          <boxGeometry args={[0.19, 0.32, 0.19]} />
        </mesh>
      </group>
      <group position={[0.11, 0.24, 0]} rotation={[sad ? -1.4 : -swing, 0, 0]}>
        <mesh position={[0, -0.15, 0]} material={pantsMat} castShadow={!silhouette}>
          <boxGeometry args={[0.19, 0.32, 0.19]} />
        </mesh>
      </group>
    </group>
  );
};

export const Chicken: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  silhouette?: boolean;
  runPhase?: number;
  wingFlap?: number;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  silhouette = false,
  runPhase = 0,
  wingFlap = 0,
}) => {
  const tex = getUltraTextures();
  const whiteMat = usePBRMat(silhouette, "#F5F5F7", undefined, 0.72);
  const beakMat = usePBRMat(silhouette, "#E89E2E", undefined, 0.58);
  const wattleMat = usePBRMat(silhouette, "#D12020", undefined, 0.55);
  const legMat = usePBRMat(silhouette, "#EAB835", undefined, 0.62);
  const legSwing = Math.sin(runPhase * 1.4) * 0.65;
  const flapAngle = Math.sin(runPhase * 2.2) * (0.35 + wingFlap * 0.9);

  const headMaterials = useMemo(() => {
    if (silhouette) return new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR });
    const side = new THREE.MeshStandardMaterial({ color: "#F5F5F7", roughness: 0.72 });
    const face = new THREE.MeshStandardMaterial({ map: tex.chickenFace, roughness: 0.68 });
    return [side, side, side, side, face, side];
  }, [silhouette, tex]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <ContactAO scale={1.1} visible={!silhouette} />
      <mesh position={[0, 0.56, 0]} material={whiteMat} castShadow={!silhouette} receiveShadow={!silhouette}>
        <boxGeometry args={[0.56, 0.52, 0.78]} />
      </mesh>
      <mesh position={[0, 0.96, 0.42]} material={headMaterials} castShadow={!silhouette}>
        <boxGeometry args={[0.38, 0.46, 0.36]} />
      </mesh>
      <mesh position={[0, 0.92, 0.68]} material={beakMat} castShadow={!silhouette}>
        <boxGeometry args={[0.24, 0.14, 0.22]} />
      </mesh>
      <mesh position={[0, 0.79, 0.63]} material={wattleMat} castShadow={!silhouette}>
        <boxGeometry args={[0.14, 0.16, 0.14]} />
      </mesh>
      <group
        position={[-0.31, 0.72, 0]}
        rotation={[0, 0, -Math.min(1.42, Math.abs(flapAngle) + wingFlap * 0.72)]}
      >
        <mesh position={[-0.04, -0.18, 0]} material={whiteMat} castShadow={!silhouette}>
          <boxGeometry args={[0.09, 0.42, 0.56]} />
        </mesh>
      </group>
      <group
        position={[0.31, 0.72, 0]}
        rotation={[0, 0, Math.min(1.42, Math.abs(flapAngle) + wingFlap * 0.72)]}
      >
        <mesh position={[0.04, -0.18, 0]} material={whiteMat} castShadow={!silhouette}>
          <boxGeometry args={[0.09, 0.42, 0.56]} />
        </mesh>
      </group>
      <group position={[-0.14, 0.32, 0.04]} rotation={[legSwing, 0, 0]}>
        <mesh position={[0, -0.14, 0]} material={legMat}>
          <boxGeometry args={[0.07, 0.3, 0.07]} />
        </mesh>
        <mesh position={[0, -0.3, 0.06]} material={legMat}>
          <boxGeometry args={[0.18, 0.05, 0.2]} />
        </mesh>
      </group>
      <group position={[0.14, 0.32, 0.04]} rotation={[-legSwing, 0, 0]}>
        <mesh position={[0, -0.14, 0]} material={legMat}>
          <boxGeometry args={[0.07, 0.3, 0.07]} />
        </mesh>
        <mesh position={[0, -0.3, 0.06]} material={legMat}>
          <boxGeometry args={[0.18, 0.05, 0.2]} />
        </mesh>
      </group>
    </group>
  );
};

export const ChickenJockey: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  silhouette?: boolean;
  runPhase?: number;
  wingFlap?: number;
  armRaise?: number;
  heldItem?: HeldItemType;
  swordBack?: boolean;
  victoryWave?: boolean;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  silhouette = false,
  runPhase = 0,
  wingFlap = 0.2,
  armRaise = 0,
  heldItem = "sword",
  swordBack = false,
  victoryWave = false,
}) => {
  const bounce = Math.abs(Math.sin(runPhase * 1.4)) * 0.08;
  return (
    <group position={[position[0], position[1] + bounce, position[2]]} rotation={rotation} scale={scale}>
      <Chicken silhouette={silhouette} runPhase={runPhase} wingFlap={wingFlap} />
      <BabyZombie
        position={[0, 0.68, -0.04]}
        scale={0.88}
        silhouette={silhouette}
        runPhase={runPhase}
        armRaise={armRaise}
        heldItem={heldItem}
        swordBack={swordBack}
        victoryWave={victoryWave}
      />
    </group>
  );
};

export const Steve: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  silhouette?: boolean;
  runPhase?: number;
  sitting?: boolean;
  armRaise?: number;
  heldItem?: HeldItemType;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  silhouette = false,
  runPhase = 0,
  sitting = false,
  armRaise = 0,
  heldItem = "none",
}) => {
  const tex = getUltraTextures();
  const swing = sitting ? 0 : Math.sin(runPhase) * 0.65;
  const skinMat = usePBRMat(silhouette, "#CE9C7E", undefined, 0.72);
  const hairMat = usePBRMat(silhouette, "#4A3121", undefined, 0.78);
  const shirtMat = usePBRMat(silhouette, "#01C7DA", undefined, 0.68);
  const pantsMat = usePBRMat(silhouette, "#4B3AC4", undefined, 0.78);

  const headMaterials = useMemo(() => {
    if (silhouette) return new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR });
    const hair = new THREE.MeshStandardMaterial({ color: "#4A3121", roughness: 0.78 });
    const skin = new THREE.MeshStandardMaterial({ color: "#CE9C7E", roughness: 0.72 });
    const face = new THREE.MeshStandardMaterial({ map: tex.steveFace, roughness: 0.68 });
    return [hair, hair, hair, skin, face, hair];
  }, [silhouette, tex]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <ContactAO scale={1.4} visible={!silhouette} />
      <mesh position={[0, 1.98, 0]} material={headMaterials} castShadow={!silhouette} receiveShadow={!silhouette}>
        <boxGeometry args={[0.62, 0.62, 0.62]} />
      </mesh>
      {/* 3D Extruded Hair Crown (from minecraftv1 layered character design) */}
      {!silhouette && (
        <mesh position={[0, 2.28, 0]} material={hairMat} castShadow>
          <boxGeometry args={[0.66, 0.08, 0.66]} />
        </mesh>
      )}
      <mesh position={[0, 1.24, 0]} material={shirtMat} castShadow={!silhouette} receiveShadow={!silhouette}>
        <boxGeometry args={[0.62, 0.88, 0.34]} />
      </mesh>
      <group position={[-0.45, 1.56, 0]} rotation={[swing - armRaise * 1.4, 0, 0]}>
        <mesh position={[0, -0.34, 0]} material={skinMat} castShadow={!silhouette}>
          <boxGeometry args={[0.26, 0.82, 0.26]} />
        </mesh>
        <mesh position={[0, -0.08, 0]} material={shirtMat} castShadow={!silhouette}>
          <boxGeometry args={[0.28, 0.3, 0.28]} />
        </mesh>
      </group>
      <group
        position={[0.45, 1.56, 0]}
        rotation={[-swing - (heldItem !== "none" ? 0.95 : 0) - armRaise * 1.4, 0, 0]}
      >
        <mesh position={[0, -0.34, 0]} material={skinMat} castShadow={!silhouette}>
          <boxGeometry args={[0.26, 0.82, 0.26]} />
        </mesh>
        <mesh position={[0, -0.08, 0]} material={shirtMat} castShadow={!silhouette}>
          <boxGeometry args={[0.28, 0.3, 0.28]} />
        </mesh>
        {heldItem !== "none" && (
          <FloatingItem
            type={heldItem}
            position={[0, -0.76, 0.22]}
            rotation={[1.1, 0, 0]}
            scale={0.95}
            silhouette={silhouette}
            bobPhase={runPhase}
          />
        )}
      </group>
      <group position={[-0.16, 0.8, 0]} rotation={[sitting ? -1.45 : -swing, 0, 0]}>
        <mesh position={[0, -0.4, 0]} material={pantsMat} castShadow={!silhouette}>
          <boxGeometry args={[0.29, 0.82, 0.29]} />
        </mesh>
      </group>
      <group position={[0.16, 0.8, 0]} rotation={[sitting ? -1.45 : swing, 0, 0]}>
        <mesh position={[0, -0.4, 0]} material={pantsMat} castShadow={!silhouette}>
          <boxGeometry args={[0.29, 0.82, 0.29]} />
        </mesh>
      </group>
    </group>
  );
};

export const Pig: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  silhouette?: boolean;
  runPhase?: number;
}> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, silhouette = false, runPhase = 0 }) => {
  const tex = getUltraTextures();
  const pinkMat = usePBRMat(silhouette, "#F4A4AF", undefined, 0.72);
  const snoutMat = usePBRMat(silhouette, "#E07E8C", undefined, 0.68);
  const legSwing = Math.sin(runPhase * 1.4) * 0.55;

  const headMaterials = useMemo(() => {
    if (silhouette) return new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR });
    const side = new THREE.MeshStandardMaterial({ color: "#F4A4AF", roughness: 0.72 });
    const face = new THREE.MeshStandardMaterial({ map: tex.pigFace, roughness: 0.68 });
    return [side, side, side, side, face, side];
  }, [silhouette, tex]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <ContactAO scale={1.3} visible={!silhouette} />
      <mesh position={[0, 0.68, 0]} material={pinkMat} castShadow={!silhouette} receiveShadow={!silhouette}>
        <boxGeometry args={[0.78, 0.62, 1.18]} />
      </mesh>
      <mesh position={[0, 0.86, 0.72]} material={headMaterials} castShadow={!silhouette}>
        <boxGeometry args={[0.62, 0.62, 0.62]} />
      </mesh>
      <mesh position={[0, 0.74, 1.06]} material={snoutMat} castShadow={!silhouette}>
        <boxGeometry args={[0.32, 0.24, 0.14]} />
      </mesh>
      {[
        [-0.24, 0.36, 0.42, legSwing],
        [0.24, 0.36, 0.42, -legSwing],
        [-0.24, 0.36, -0.42, -legSwing],
        [0.24, 0.36, -0.42, legSwing],
      ].map(([x, y, z, rot], idx) => (
        <group key={idx} position={[x, y, z]} rotation={[rot, 0, 0]}>
          <mesh position={[0, -0.18, 0]} material={pinkMat} castShadow={!silhouette}>
            <boxGeometry args={[0.24, 0.38, 0.24]} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

export const Horse: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  silhouette?: boolean;
  runPhase?: number;
  rearing?: number;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  silhouette = false,
  runPhase = 0,
  rearing = 0,
}) => {
  const bodyMat = usePBRMat(silhouette, "#5B5D6B", undefined, 0.74);
  const darkMat = usePBRMat(silhouette, "#2C2E38", undefined, 0.8);
  const legSwing = Math.sin(runPhase * 1.4) * 0.65;

  return (
    <group position={position} rotation={[rotation[0] - rearing * 0.55, rotation[1], rotation[2]]} scale={scale}>
      <ContactAO scale={1.8} visible={!silhouette} />
      <mesh position={[0, 1.18, 0]} material={bodyMat} castShadow={!silhouette} receiveShadow={!silhouette}>
        <boxGeometry args={[0.84, 0.84, 1.66]} />
      </mesh>
      <group position={[0, 1.56, 0.72]} rotation={[0.35, 0, 0]}>
        <mesh position={[0, 0.42, 0]} material={bodyMat} castShadow={!silhouette}>
          <boxGeometry args={[0.42, 0.92, 0.5]} />
        </mesh>
        <mesh position={[0, 0.76, 0.38]} material={bodyMat} castShadow={!silhouette}>
          <boxGeometry args={[0.42, 0.42, 0.78]} />
        </mesh>
        <mesh position={[0, 0.45, -0.28]} material={darkMat}>
          <boxGeometry args={[0.14, 0.85, 0.14]} />
        </mesh>
      </group>
      {[
        [-0.28, 0.82, 0.62, legSwing],
        [0.28, 0.82, 0.62, -legSwing],
        [-0.28, 0.82, -0.62, -legSwing],
        [0.28, 0.82, -0.62, legSwing],
      ].map(([x, y, z, rot], idx) => (
        <group key={idx} position={[x, y, z]} rotation={[rot, 0, 0]}>
          <mesh position={[0, -0.42, 0]} material={darkMat} castShadow={!silhouette}>
            <boxGeometry args={[0.22, 0.84, 0.22]} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

export const HappyGhast: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  silhouette?: boolean;
  phase?: number;
  gogglesDown?: boolean;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  silhouette = false,
  phase = 0,
  gogglesDown = true,
}) => {
  const tex = getUltraTextures();
  const bodyMaterials = useMemo(() => {
    if (silhouette) return new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR });
    const side = new THREE.MeshStandardMaterial({ color: "#C6C9E8", roughness: 0.75 });
    const top = new THREE.MeshStandardMaterial({ color: "#B82020", roughness: 0.65 });
    const face = new THREE.MeshStandardMaterial({ map: tex.ghastFace, roughness: 0.72 });
    return [side, side, top, side, face, side];
  }, [silhouette, tex]);

  const goggleMat = useMemo(
    () =>
      silhouette
        ? new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR })
        : new THREE.MeshStandardMaterial({ map: tex.ghastGoggles, roughness: 0.3, metalness: 0.2 }),
    [silhouette, tex]
  );
  const tentacleMat = usePBRMat(silhouette, "#B6B9DB", undefined, 0.8);

  return (
    <group
      position={[position[0], position[1] + Math.sin(phase) * 0.22, position[2]]}
      rotation={rotation}
      scale={scale}
    >
      <mesh material={bodyMaterials} castShadow={!silhouette} receiveShadow={!silhouette}>
        <boxGeometry args={[3.4, 3.4, 3.4]} />
      </mesh>
      <mesh position={[0, gogglesDown ? 0.55 : 1.15, 1.74]} material={goggleMat}>
        <boxGeometry args={[3.5, 1.35, 0.14]} />
      </mesh>
      {[-1.1, 0, 1.1].map((tx, ix) =>
        [-1.1, 0, 1.1].map((tz, iz) => (
          <group
            key={`${ix}-${iz}`}
            position={[tx, -1.7, tz]}
            rotation={[Math.sin(phase * 1.8 + ix + iz) * 0.28, 0, 0]}
          >
            <mesh position={[0, -0.75, 0]} material={tentacleMat} castShadow={!silhouette}>
              <boxGeometry args={[0.36, 1.5, 0.36]} />
            </mesh>
          </group>
        ))
      )}
    </group>
  );
};

export const NightMob: React.FC<{
  type: "creeper" | "skeleton" | "enderman" | "spider";
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  silhouette?: boolean;
  phase?: number;
}> = ({ type, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, silhouette = false, phase = 0 }) => {
  const tex = getUltraTextures();
  const swing = Math.sin(phase) * 0.4;

  if (type === "creeper") {
    const bodyMat = usePBRMat(silhouette, "#52B844", undefined, 0.78);
    const faceMat = useMemo(
      () =>
        silhouette
          ? new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR })
          : new THREE.MeshStandardMaterial({ map: tex.creeperFace, roughness: 0.76 }),
      [silhouette, tex]
    );
    return (
      <group position={position} rotation={rotation} scale={scale}>
        <mesh position={[0, 1.48, 0]} material={faceMat} castShadow={!silhouette}>
          <boxGeometry args={[0.56, 0.56, 0.56]} />
        </mesh>
        <mesh position={[0, 0.82, 0]} material={bodyMat} castShadow={!silhouette}>
          <boxGeometry args={[0.5, 0.82, 0.3]} />
        </mesh>
        <mesh position={[-0.16, 0.22, 0.14]} rotation={[swing, 0, 0]} material={bodyMat}>
          <boxGeometry args={[0.22, 0.44, 0.22]} />
        </mesh>
        <mesh position={[0.16, 0.22, -0.14]} rotation={[-swing, 0, 0]} material={bodyMat}>
          <boxGeometry args={[0.22, 0.44, 0.22]} />
        </mesh>
      </group>
    );
  }

  if (type === "skeleton") {
    const boneMat = usePBRMat(silhouette, "#E4E6EC", tex.bone, 0.65);
    const faceMat = useMemo(
      () =>
        silhouette
          ? new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR })
          : new THREE.MeshStandardMaterial({ map: tex.skeletonFace, roughness: 0.65 }),
      [silhouette, tex]
    );
    return (
      <group position={position} rotation={rotation} scale={scale}>
        <mesh position={[0, 1.85, 0]} material={faceMat} castShadow={!silhouette}>
          <boxGeometry args={[0.54, 0.54, 0.54]} />
        </mesh>
        <mesh position={[0, 1.15, 0]} material={boneMat} castShadow={!silhouette}>
          <boxGeometry args={[0.42, 0.84, 0.22]} />
        </mesh>
        <mesh position={[-0.32, 1.35, 0.12]} rotation={[-1.1, 0, 0]} material={boneMat}>
          <boxGeometry args={[0.13, 0.78, 0.13]} />
        </mesh>
        <mesh position={[0.32, 1.35, 0.12]} rotation={[-1.1, 0, 0]} material={boneMat}>
          <boxGeometry args={[0.13, 0.78, 0.13]} />
        </mesh>
        <mesh position={[-0.14, 0.38, 0]} rotation={[swing, 0, 0]} material={boneMat}>
          <boxGeometry args={[0.14, 0.76, 0.14]} />
        </mesh>
        <mesh position={[0.14, 0.38, 0]} rotation={[-swing, 0, 0]} material={boneMat}>
          <boxGeometry args={[0.14, 0.76, 0.14]} />
        </mesh>
      </group>
    );
  }

  if (type === "enderman") {
    const darkMat = usePBRMat(silhouette, "#16161C", undefined, 0.85);
    const faceMat = useMemo(
      () =>
        silhouette
          ? new THREE.MeshBasicMaterial({ color: SILHOUETTE_COLOR })
          : new THREE.MeshStandardMaterial({ map: tex.endermanFace, roughness: 0.8 }),
      [silhouette, tex]
    );
    return (
      <group position={position} rotation={rotation} scale={scale}>
        <mesh position={[0, 2.75, 0]} material={faceMat} castShadow={!silhouette}>
          <boxGeometry args={[0.54, 0.54, 0.54]} />
        </mesh>
        <mesh position={[0, 1.98, 0]} material={darkMat} castShadow={!silhouette}>
          <boxGeometry args={[0.5, 0.96, 0.28]} />
        </mesh>
        <mesh position={[-0.35, 1.65, 0]} rotation={[swing * 0.5, 0, 0]} material={darkMat}>
          <boxGeometry args={[0.14, 1.5, 0.14]} />
        </mesh>
        <mesh position={[0.35, 1.65, 0]} rotation={[-swing * 0.5, 0, 0]} material={darkMat}>
          <boxGeometry args={[0.14, 1.5, 0.14]} />
        </mesh>
        <mesh position={[-0.15, 0.76, 0]} rotation={[-swing, 0, 0]} material={darkMat}>
          <boxGeometry args={[0.14, 1.52, 0.14]} />
        </mesh>
        <mesh position={[0.15, 0.76, 0]} rotation={[swing, 0, 0]} material={darkMat}>
          <boxGeometry args={[0.14, 1.52, 0.14]} />
        </mesh>
      </group>
    );
  }

  const spiderMat = usePBRMat(silhouette, "#2C2422", undefined, 0.8);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh position={[0, 0.42, -0.35]} material={spiderMat} castShadow={!silhouette}>
        <boxGeometry args={[0.72, 0.52, 0.85]} />
      </mesh>
      <mesh position={[0, 0.4, 0.28]} material={spiderMat}>
        <boxGeometry args={[0.52, 0.44, 0.52]} />
      </mesh>
      {!silhouette && (
        <>
          <mesh position={[-0.12, 0.44, 0.55]}>
            <boxGeometry args={[0.09, 0.08, 0.02]} />
            <meshStandardMaterial color="#FF2A2A" emissive="#FF1A1A" emissiveIntensity={3.0} toneMapped={false} />
          </mesh>
          <mesh position={[0.12, 0.44, 0.55]}>
            <boxGeometry args={[0.09, 0.08, 0.02]} />
            <meshStandardMaterial color="#FF2A2A" emissive="#FF1A1A" emissiveIntensity={3.0} toneMapped={false} />
          </mesh>
        </>
      )}
      {[-0.3, -0.1, 0.1, 0.3].map((lz, i) => (
        <React.Fragment key={i}>
          <mesh position={[-0.58, 0.24, lz]} rotation={[0, 0, 0.55]} material={spiderMat}>
            <boxGeometry args={[0.8, 0.1, 0.1]} />
          </mesh>
          <mesh position={[0.58, 0.24, lz]} rotation={[0, 0, -0.55]} material={spiderMat}>
            <boxGeometry args={[0.8, 0.1, 0.1]} />
          </mesh>
        </React.Fragment>
      ))}
    </group>
  );
};
