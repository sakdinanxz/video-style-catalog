import React, { useMemo } from "react";
import * as THREE from "three";

// Authentic Alpha-Cutout Minecraft Pixel Tall Grass & Flower Textures (replaces clunky solid grass boxes!)
let cachedVFXTex: {
  tallGrass: THREE.CanvasTexture;
  poppy: THREE.CanvasTexture;
  daisy: THREE.CanvasTexture;
  sunflower: THREE.CanvasTexture;
  seedsCluster: THREE.CanvasTexture;
} | null = null;

function makeCutoutTex(
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D) => void
): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, w, h);
  draw(ctx);
  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function getVFXTextures() {
  if (cachedVFXTex) return cachedVFXTex;

  const tallGrass = makeCutoutTex(16, 16, (g) => {
    const blades: [number, number, number, string][] = [
      [1, 15, 7, "#3D7048"],
      [2, 15, 11, "#539162"],
      [3, 15, 9, "#69AB76"],
      [5, 15, 13, "#4A8558"],
      [6, 15, 15, "#64A872"],
      [7, 15, 10, "#3E724A"],
      [9, 15, 14, "#5D9E6C"],
      [10, 15, 12, "#74B882"],
      [11, 15, 8, "#457B52"],
      [13, 15, 13, "#589967"],
      [14, 15, 9, "#3C6E47"],
    ];
    blades.forEach(([x, baseY, len, col]) => {
      g.fillStyle = col;
      for (let i = 0; i < len; i++) {
        const lean = i > len * 0.65 ? (x < 8 ? -1 : 1) : 0;
        g.fillRect(x + lean, baseY - i, 1, 1);
      }
    });
  });

  const poppy = makeCutoutTex(16, 16, (g) => {
    g.fillStyle = "#3E8834";
    g.fillRect(7, 8, 2, 8);
    g.fillRect(5, 12, 2, 2);
    g.fillRect(9, 11, 2, 2);
    g.fillStyle = "#E82C3C";
    g.fillRect(5, 3, 6, 5);
    g.fillRect(6, 2, 4, 7);
    g.fillStyle = "#FF606E";
    g.fillRect(6, 3, 2, 2);
    g.fillStyle = "#201616";
    g.fillRect(7, 5, 2, 2);
  });

  const daisy = makeCutoutTex(16, 16, (g) => {
    g.fillStyle = "#48963C";
    g.fillRect(7, 8, 2, 8);
    g.fillStyle = "#F4F6FA";
    g.fillRect(5, 3, 6, 5);
    g.fillRect(6, 2, 4, 7);
    g.fillStyle = "#F5D038";
    g.fillRect(7, 4, 2, 2);
  });

  const sunflower = makeCutoutTex(16, 32, (g) => {
    g.fillStyle = "#34842A";
    g.fillRect(7, 10, 2, 22);
    g.fillRect(4, 18, 3, 3);
    g.fillRect(9, 22, 3, 3);
    g.fillRect(4, 26, 3, 2);
    g.fillStyle = "#F7C928";
    g.fillRect(4, 2, 8, 9);
    g.fillRect(3, 4, 10, 5);
    g.fillStyle = "#FFE666";
    g.fillRect(5, 2, 5, 3);
    g.fillStyle = "#7D4E1D";
    g.fillRect(6, 4, 4, 5);
    g.fillStyle = "#5A3410";
    g.fillRect(7, 5, 2, 3);
  });

  const seedsCluster = makeCutoutTex(16, 16, (g) => {
    const spots = [
      [4, 8, "#A6E22E"],
      [7, 6, "#88C924"],
      [10, 8, "#B8F03A"],
      [6, 10, "#75B51C"],
      [9, 11, "#9EE02A"],
      [8, 9, "#C6F54A"],
    ] as const;
    spots.forEach(([x, y, c]) => {
      g.fillStyle = "#3D6612";
      g.fillRect(x - 1, y - 1, 4, 3);
      g.fillStyle = c;
      g.fillRect(x, y, 2, 2);
    });
  });

  cachedVFXTex = { tallGrass, poppy, daisy, sunflower, seedsCluster };
  return cachedVFXTex;
}

// Crossed Alpha-Cutout Lush Tall Grass Clump (authentic Minecraft foliage!)
export const LushGrassClump: React.FC<{
  position: [number, number, number];
  scale?: number;
  height?: number;
  rotationY?: number;
  tint?: string;
}> = ({ position, scale = 1, height = 1.05, rotationY = 0.4, tint = "#8CC99C" }) => {
  const vfx = getVFXTextures();
  const mat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: vfx.tallGrass,
        color: tint,
        alphaTest: 0.45,
        side: THREE.DoubleSide,
        roughness: 0.85,
      }),
    [vfx, tint]
  );

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={[scale, height, scale]}>
      <mesh position={[0, 0.5, 0]} rotation={[0, Math.PI / 4, 0]} material={mat} castShadow receiveShadow>
        <planeGeometry args={[1, 1]} />
      </mesh>
      <mesh position={[0, 0.5, 0]} rotation={[0, -Math.PI / 4, 0]} material={mat} castShadow receiveShadow>
        <planeGeometry args={[1, 1]} />
      </mesh>
    </group>
  );
};

export const VoxelFlower: React.FC<{
  type: "poppy" | "daisy" | "sunflower";
  position: [number, number, number];
  scale?: number;
  rotationY?: number;
}> = ({ type, position, scale = 1, rotationY = 0 }) => {
  const vfx = getVFXTextures();
  const tex = type === "poppy" ? vfx.poppy : type === "daisy" ? vfx.daisy : vfx.sunflower;
  const h = type === "sunflower" ? 1.85 : 0.65;
  const w = type === "sunflower" ? 0.92 : 0.65;

  const mat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: tex,
        alphaTest: 0.45,
        side: THREE.DoubleSide,
        roughness: 0.72,
      }),
    [tex]
  );

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      <mesh position={[0, h / 2, 0]} material={mat} castShadow>
        <planeGeometry args={[w, h]} />
      </mesh>
      {type !== "sunflower" && (
        <mesh position={[0, h / 2, 0]} rotation={[0, Math.PI / 2, 0]} material={mat} castShadow>
          <planeGeometry args={[w, h]} />
        </mesh>
      )}
    </group>
  );
};

// Authentic Mine-imator / Minecraft Running & Braking Dust Cloud Puffs (Shots H2, H4, H6)
export const DustPuffTrail: React.FC<{
  origin: [number, number, number];
  direction?: [number, number, number];
  count?: number;
  phase: number;
  color?: string;
  spread?: number;
}> = ({
  origin,
  direction = [-1, 0.25, 0],
  count = 8,
  phase,
  color = "#D8CBB8",
  spread = 1.6,
}) => {
  return (
    <group position={origin}>
      {Array.from({ length: count }).map((_, i) => {
        const age = ((phase * 1.4 + i / count) % 1);
        const s = (1 - age * 0.75) * (0.14 + (i % 3) * 0.06);
        const x = direction[0] * age * spread + Math.sin(i * 4.1) * 0.14;
        const y = 0.08 + direction[1] * age * 0.55 + Math.abs(Math.cos(i * 2.7)) * 0.12;
        const z = direction[2] * age * spread + Math.cos(i * 3.3) * 0.14;
        return (
          <mesh key={i} position={[x, y, z]} rotation={[age * 1.5, i, 0]}>
            <boxGeometry args={[s, s, s]} />
            <meshStandardMaterial
              color={color}
              transparent
              opacity={Math.max(0, (1 - age) * 0.78)}
              roughness={0.95}
            />
          </mesh>
        );
      })}
    </group>
  );
};
