import * as THREE from "three";

function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function clamp(v: number, a: number, b: number): number {
  return Math.max(a, Math.min(b, v));
}

export interface PBRPair {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

// Ported directly from shopee100ai/golden-references/minecraftv1/engine_minecraftv1.js
// Generates SRGB color map + baked Edge AO + matching linear bump/height relief map!
function makePBRBlockTex(
  size: number,
  drawColorFn: (g: CanvasRenderingContext2D, s: number) => void,
  drawHeightFn?: ((g: CanvasRenderingContext2D, s: number) => void) | null,
  { edgeAO = 0.16 } = {}
): PBRPair {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const g = c.getContext("2d")!;
  g.imageSmoothingEnabled = false;
  drawColorFn(g, size);

  if (edgeAO > 0) {
    g.fillStyle = `rgba(8, 14, 26, ${edgeAO})`;
    g.fillRect(0, 0, size, 1);
    g.fillRect(0, size - 1, size, 1);
    g.fillRect(0, 0, 1, size);
    g.fillRect(size - 1, 0, 1, size);
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.magFilter = THREE.NearestFilter;
  map.minFilter = THREE.NearestMipmapLinearFilter;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;

  const bc = document.createElement("canvas");
  bc.width = size;
  bc.height = size;
  const bg = bc.getContext("2d")!;
  bg.imageSmoothingEnabled = false;
  if (drawHeightFn) {
    drawHeightFn(bg, size);
  } else {
    bg.fillStyle = "#808080";
    bg.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const v = Math.floor(100 + hash(x * 17 + y * 31) * 130);
        bg.fillStyle = `rgb(${v},${v},${v})`;
        bg.fillRect(x, y, 1, 1);
      }
    }
  }
  const bumpMap = new THREE.CanvasTexture(bc);
  bumpMap.magFilter = THREE.NearestFilter;
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  map.needsUpdate = true;
  bumpMap.needsUpdate = true;
  return { map, bumpMap };
}

function makePixelTex(
  w: number,
  h: number,
  painter: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  ctx.imageSmoothingEnabled = false;
  painter(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function makeWaterNormalTex(size = 128): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const g = c.getContext("2d")!;
  const img = g.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const nx = Math.sin(u * 4 + Math.cos(v * 3) * 0.6) * 0.34 + Math.cos(v * 6) * 0.2;
      const ny = Math.cos(v * 5 + Math.sin(u * 4) * 0.5) * 0.34 + Math.sin((u + v) * 3) * 0.22;
      const idx = (y * size + x) * 4;
      img.data[idx] = Math.floor((nx * 0.5 + 0.5) * 255);
      img.data[idx + 1] = Math.floor((ny * 0.5 + 0.5) * 255);
      img.data[idx + 2] = 242;
      img.data[idx + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 6);
  tex.needsUpdate = true;
  return tex;
}

function makeBokehSpriteTex(size = 64): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const g = c.getContext("2d")!;
  const r = size / 2;
  const grad = g.createRadialGradient(r, r, 1, r, r, r);
  grad.addColorStop(0.0, "rgba(255, 255, 255, 1.0)");
  grad.addColorStop(0.28, "rgba(255, 250, 210, 0.88)");
  grad.addColorStop(0.62, "rgba(255, 220, 130, 0.30)");
  grad.addColorStop(1.0, "rgba(255, 220, 130, 0.0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function makeContactAOTex(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 4, 32, 32, 30);
  grad.addColorStop(0, "rgba(6, 12, 22, 0.65)");
  grad.addColorStop(1, "rgba(6, 12, 22, 0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

const tiledPairCache = new Map<string, PBRPair>();
export function tilePBR(pair: PBRPair, rx: number, ry: number, key: string): PBRPair {
  const k = `${key}_${rx}_${ry}`;
  const hit = tiledPairCache.get(k);
  if (hit) return hit;
  const map = pair.map.clone();
  const bumpMap = pair.bumpMap.clone();
  [map, bumpMap].forEach((t) => {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.magFilter = THREE.NearestFilter;
    t.needsUpdate = true;
  });
  const res = { map, bumpMap };
  tiledPairCache.set(k, res);
  return res;
}

export interface UltraMinecraftTextures {
  oakPlanks: PBRPair;
  oakPlanksWarm: PBRPair;
  spruceRoof: PBRPair;
  oakLog: PBRPair;
  grassTop: PBRPair;
  grassSide: PBRPair;
  dirtPath: PBRPair;
  cobblestone: PBRPair;
  mossyStoneBrick: PBRPair;
  bamboo: PBRPair;
  hayBale: PBRPair;
  zombieSkin: PBRPair;
  bone: PBRPair;
  lantern: THREE.CanvasTexture;
  moon: THREE.CanvasTexture;
  sun: THREE.CanvasTexture;
  sunsetSun: THREE.CanvasTexture;
  zombieFace: THREE.CanvasTexture;
  steveFace: THREE.CanvasTexture;
  chickenFace: THREE.CanvasTexture;
  pigFace: THREE.CanvasTexture;
  ghastFace: THREE.CanvasTexture;
  ghastGoggles: THREE.CanvasTexture;
  creeperFace: THREE.CanvasTexture;
  skeletonFace: THREE.CanvasTexture;
  endermanFace: THREE.CanvasTexture;
  diamond: THREE.CanvasTexture;
  chestFront: THREE.CanvasTexture;
  redRug: THREE.CanvasTexture;
  waterNormal: THREE.CanvasTexture;
  bokehSprite: THREE.CanvasTexture;
  contactAO: THREE.CanvasTexture;
}

let cachedUltra: UltraMinecraftTextures | null = null;

export function getUltraTextures(): UltraMinecraftTextures {
  if (cachedUltra) return cachedUltra;

  const fillNoise = (g: CanvasRenderingContext2D, s: number, pal: string[], seed = 0) => {
    for (let y = 0; y < s; y++) {
      for (let x = 0; x < s; x++) {
        g.fillStyle = pal[Math.floor(hash(x * 19 + y * 97 + seed) * pal.length)];
        g.fillRect(x, y, 1, 1);
      }
    }
  };

  const oakPlanks = makePBRBlockTex(
    16,
    (g, s) => {
      fillNoise(g, s, ["#B88854", "#AA7A48", "#9D6F3E", "#C2925C"], 101);
      g.fillStyle = "#694628";
      for (let y = 0; y < 16; y += 4) g.fillRect(0, y, 16, 1);
      g.fillRect(7, 0, 1, 4);
      g.fillRect(13, 4, 1, 4);
      g.fillRect(4, 8, 1, 4);
      g.fillRect(10, 12, 1, 4);
    },
    (bg, s) => {
      bg.fillStyle = "#C8C8C8";
      bg.fillRect(0, 0, s, s);
      bg.fillStyle = "#404040";
      for (let y = 0; y < 16; y += 4) bg.fillRect(0, y, 16, 1);
      bg.fillRect(7, 0, 1, 4);
      bg.fillRect(13, 4, 1, 4);
      bg.fillRect(4, 8, 1, 4);
      bg.fillRect(10, 12, 1, 4);
    },
    { edgeAO: 0.14 }
  );

  const oakPlanksWarm = makePBRBlockTex(
    16,
    (g, s) => {
      fillNoise(g, s, ["#EB9C44", "#DF8E37", "#D1812C", "#F4A954"], 102);
      g.fillStyle = "#8E4B12";
      for (let y = 0; y < 16; y += 4) g.fillRect(0, y, 16, 1);
      g.fillRect(6, 0, 1, 4);
      g.fillRect(12, 4, 1, 4);
      g.fillRect(3, 8, 1, 4);
      g.fillRect(10, 12, 1, 4);
    },
    (bg, s) => {
      bg.fillStyle = "#D0D0D0";
      bg.fillRect(0, 0, s, s);
      bg.fillStyle = "#383838";
      for (let y = 0; y < 16; y += 4) bg.fillRect(0, y, 16, 1);
    },
    { edgeAO: 0.12 }
  );

  const spruceRoof = makePBRBlockTex(
    16,
    (g, s) => {
      fillNoise(g, s, ["#6A4E35", "#5C422B", "#76593E", "#503924"], 103);
      g.fillStyle = "#3A2718";
      for (let y = 0; y < 16; y += 4) g.fillRect(0, y, 16, 1);
    },
    null,
    { edgeAO: 0.18 }
  );

  const oakLog = makePBRBlockTex(
    16,
    (g, s) => {
      for (let x = 0; x < s; x++) {
        const deep = hash(x * 23 + 3) > 0.54;
        for (let y = 0; y < s; y++) {
          const pal = deep ? ["#58381E", "#482D16", "#6A4324"] : ["#7F5632", "#704A28", "#91643C"];
          g.fillStyle = pal[Math.floor(hash(x * 11 + y * 5 + 53) * pal.length)];
          g.fillRect(x, y, 1, 1);
        }
      }
    },
    (bg, s) => {
      for (let x = 0; x < s; x++) {
        const groove = x % 3 === 0 ? 60 : 220;
        for (let y = 0; y < s; y++) {
          const v = clamp(groove + (hash(x * 7 + y * 13) - 0.5) * 60, 15, 255);
          bg.fillStyle = `rgb(${v | 0},${v | 0},${v | 0})`;
          bg.fillRect(x, y, 1, 1);
        }
      }
    },
    { edgeAO: 0.16 }
  );

  const grassTop = makePBRBlockTex(
    16,
    (g, s) => fillNoise(g, s, ["#5FA354", "#529248", "#6CB061", "#4A8541", "#579B4D"], 105),
    null,
    { edgeAO: 0.08 }
  );

  const grassSide = makePBRBlockTex(
    16,
    (g, s) => {
      fillNoise(g, s, ["#7E5736", "#6D4A2C", "#8E6440", "#614126"], 106);
      for (let x = 0; x < s; x++) {
        const ov = 3 + Math.floor(hash(x * 13 + 7) * 3);
        for (let y = 0; y < ov; y++) {
          g.fillStyle = y === 0 ? "#6DB460" : hash(x * 7 + y * 19) > 0.5 ? "#589C4E" : "#4A8841";
          g.fillRect(x, y, 1, 1);
        }
      }
    },
    null,
    { edgeAO: 0.14 }
  );

  const dirtPath = makePBRBlockTex(
    16,
    (g, s) => fillNoise(g, s, ["#A59776", "#9A8C6D", "#B0A281", "#8E8164"], 107),
    null,
    { edgeAO: 0.06 }
  );

  const cobblestone = makePBRBlockTex(
    16,
    (g, s) => {
      fillNoise(g, s, ["#888D96", "#757A84", "#989DA6", "#656A74"], 108);
      g.fillStyle = "#4F545E";
      g.fillRect(0, 4, 16, 1);
      g.fillRect(0, 10, 16, 1);
      g.fillRect(5, 0, 1, 5);
      g.fillRect(11, 4, 1, 7);
      g.fillRect(3, 10, 1, 6);
    },
    (bg, s) => {
      bg.fillStyle = "#D8D8D8";
      bg.fillRect(0, 0, s, s);
      bg.fillStyle = "#2E2E2E";
      bg.fillRect(0, 4, 16, 1);
      bg.fillRect(0, 10, 16, 1);
      bg.fillRect(5, 0, 1, 5);
      bg.fillRect(11, 4, 1, 7);
      bg.fillRect(3, 10, 1, 6);
    },
    { edgeAO: 0.16 }
  );

  const mossyStoneBrick = makePBRBlockTex(
    16,
    (g, s) => {
      fillNoise(g, s, ["#8A96A8", "#7D899C", "#96A2B4", "#707C8E"], 109);
      for (let i = 0; i < 36; i++) {
        const mx = Math.floor(hash(i * 13 + 3) * s);
        const my = Math.floor(hash(i * 29 + 7) * (i < 22 ? 5 : s));
        g.fillStyle = i % 2 === 0 ? "#66A646" : "#518E36";
        g.fillRect(mx, my, 2, 1);
      }
      g.fillStyle = "#566173";
      g.fillRect(0, 7, 16, 1);
      g.fillRect(0, 15, 16, 1);
      g.fillRect(7, 0, 1, 8);
      g.fillRect(14, 8, 1, 8);
    },
    (bg, s) => {
      bg.fillStyle = "#D5D5D5";
      bg.fillRect(0, 0, s, s);
      bg.fillStyle = "#2C2C2C";
      bg.fillRect(0, 7, 16, 1);
      bg.fillRect(0, 15, 16, 1);
      bg.fillRect(7, 0, 1, 8);
      bg.fillRect(14, 8, 1, 8);
    },
    { edgeAO: 0.16 }
  );

  const bamboo = makePBRBlockTex(
    8,
    (g, s) => {
      fillNoise(g, s, ["#7DB866", "#6AA455", "#86C270"], 110);
      g.fillStyle = "#4D7E3D";
      g.fillRect(0, 3, 8, 1);
      g.fillRect(0, 7, 8, 1);
    },
    null,
    { edgeAO: 0.12 }
  );

  const hayBale = makePBRBlockTex(
    16,
    (g, s) => {
      fillNoise(g, s, ["#DAB43C", "#C6A02E", "#E6C452"], 115);
      g.fillStyle = "#B83424";
      g.fillRect(0, 4, 16, 2);
      g.fillRect(0, 11, 16, 2);
    },
    null,
    { edgeAO: 0.14 }
  );

  const zombieSkin = makePBRBlockTex(
    8,
    (g, s) => fillNoise(g, s, ["#72B64F", "#68A846", "#7CC158", "#5E9D3E"], 111),
    null,
    { edgeAO: 0.1 }
  );

  const bone = makePBRBlockTex(
    16,
    (g, s) => fillNoise(g, s, ["#ECEEF2", "#D7DCE2", "#F7F8FA", "#C9D1DB"], 116),
    null,
    { edgeAO: 0.14 }
  );

  const lantern = makePixelTex(8, 8, (ctx) => {
    ctx.fillStyle = "#242A36";
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = "#FFA834";
    ctx.fillRect(1, 1, 6, 6);
    ctx.fillStyle = "#FFF9C8";
    ctx.fillRect(2, 2, 4, 4);
  });

  const moon = makePixelTex(8, 8, (ctx) => {
    const rows = [
      "LLLLMDDD",
      "LLMLMDDD",
      "LMMLLDDD",
      "LMLLLMDD",
      "LLMLMMDD",
      "MLLMMDDD",
      "MLMLLDDD",
      "MMLLLDDD",
    ];
    const map: Record<string, string> = { L: "#D5DCE8", M: "#AEBAD0", D: "#808EA8" };
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = map[rows[y][x]];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  const sun = makePixelTex(8, 8, (ctx) => {
    const rows = [
      "LLLLLMDD",
      "LLMLMMDD",
      "LMMLLMDD",
      "LMLLLMDD",
      "LLMLMMDD",
      "MLLMMMDD",
      "MLMLDDDD",
      "DDDDDDDD",
    ];
    const map: Record<string, string> = { L: "#F0BE62", M: "#CA913E", D: "#8D5A26" };
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = map[rows[y][x]];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  const sunsetSun = makePixelTex(8, 8, (ctx) => {
    const rows = [
      "LLLLLMDD",
      "LLMLMMDD",
      "LMMLLMDD",
      "LMLLLMDD",
      "LLMLMMDD",
      "MLLMMMDD",
      "MLMLDDDD",
      "DDDDDDDD",
    ];
    const map: Record<string, string> = { L: "#F5DBB4", M: "#E2C39A", D: "#C2A586" };
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = map[rows[y][x]];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  const zombieFace = makePixelTex(8, 8, (ctx) => {
    fillNoise(ctx, 8, ["#74B850", "#6CAC49", "#7EC259"], 112);
    ctx.fillStyle = "#3A6424";
    ctx.fillRect(0, 3, 3, 1);
    ctx.fillRect(5, 3, 3, 1);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(1, 4, 2, 1);
    ctx.fillRect(5, 4, 2, 1);
    ctx.fillStyle = "#141A12";
    ctx.fillRect(2, 4, 1, 1);
    ctx.fillRect(5, 4, 1, 1);
    ctx.fillStyle = "#4B7F32";
    ctx.fillRect(3, 5, 2, 1);
    ctx.fillStyle = "#325820";
    ctx.fillRect(3, 6, 2, 1);
  });

  const steveFace = makePixelTex(8, 8, (ctx) => {
    ctx.fillStyle = "#CE9C7E";
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = "#4A3020";
    ctx.fillRect(0, 0, 8, 2);
    ctx.fillRect(0, 2, 1, 1);
    ctx.fillRect(7, 2, 1, 1);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(1, 4, 1, 1);
    ctx.fillRect(6, 4, 1, 1);
    ctx.fillStyle = "#4C3EA6";
    ctx.fillRect(2, 4, 1, 1);
    ctx.fillRect(5, 4, 1, 1);
    ctx.fillStyle = "#AD785D";
    ctx.fillRect(3, 5, 2, 1);
    ctx.fillStyle = "#6B432D";
    ctx.fillRect(2, 6, 1, 2);
    ctx.fillRect(5, 6, 1, 2);
    ctx.fillRect(2, 7, 4, 1);
  });

  const chickenFace = makePixelTex(8, 8, (ctx) => {
    ctx.fillStyle = "#F6F6F6";
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = "#E6E6E6";
    ctx.fillRect(0, 0, 8, 1);
    ctx.fillStyle = "#161616";
    ctx.fillRect(1, 3, 1, 2);
    ctx.fillRect(6, 3, 1, 2);
  });

  const pigFace = makePixelTex(8, 8, (ctx) => {
    ctx.fillStyle = "#F4A4AF";
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = "#E8909D";
    ctx.fillRect(0, 0, 8, 1);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(1, 3, 1, 1);
    ctx.fillRect(6, 3, 1, 1);
    ctx.fillStyle = "#1A1A1A";
    ctx.fillRect(0, 3, 1, 1);
    ctx.fillRect(7, 3, 1, 1);
  });

  const ghastFace = makePixelTex(16, 16, (ctx) => {
    ctx.fillStyle = "#C7CAE8";
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = "#B6B9DB";
    ctx.fillRect(0, 0, 16, 2);
    ctx.fillRect(0, 14, 16, 2);
    ctx.fillStyle = "#161826";
    ctx.fillRect(3, 6, 3, 4);
    ctx.fillRect(10, 6, 3, 4);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(4, 7, 1, 2);
    ctx.fillRect(11, 7, 1, 2);
    ctx.fillStyle = "#5B5F80";
    ctx.fillRect(6, 11, 4, 1);
    ctx.fillRect(5, 10, 1, 1);
    ctx.fillRect(10, 10, 1, 1);
  });

  const ghastGoggles = makePixelTex(16, 8, (ctx) => {
    ctx.fillStyle = "#B82020";
    ctx.fillRect(0, 0, 16, 8);
    ctx.fillStyle = "#5C3A21";
    ctx.fillRect(1, 1, 6, 6);
    ctx.fillRect(9, 1, 6, 6);
    ctx.fillStyle = "#B6F2FF";
    ctx.fillRect(2, 2, 4, 4);
    ctx.fillRect(10, 2, 4, 4);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(2, 2, 2, 1);
    ctx.fillRect(10, 2, 2, 1);
  });

  const creeperFace = makePixelTex(8, 8, (ctx) => {
    fillNoise(ctx, 8, ["#57C048", "#44A337"], 113);
    ctx.fillStyle = "#101610";
    ctx.fillRect(1, 2, 2, 2);
    ctx.fillRect(5, 2, 2, 2);
    ctx.fillRect(3, 4, 2, 2);
    ctx.fillRect(2, 5, 4, 2);
    ctx.fillRect(2, 7, 1, 1);
    ctx.fillRect(5, 7, 1, 1);
  });

  const skeletonFace = makePixelTex(8, 8, (ctx) => {
    ctx.fillStyle = "#E4E6EC";
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = "#1A1C22";
    ctx.fillRect(1, 3, 2, 1);
    ctx.fillRect(5, 3, 2, 1);
    ctx.fillRect(3, 5, 2, 1);
    ctx.fillRect(1, 6, 6, 1);
  });

  const endermanFace = makePixelTex(8, 8, (ctx) => {
    ctx.fillStyle = "#141418";
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = "#E07AFF";
    ctx.fillRect(0, 4, 3, 1);
    ctx.fillRect(5, 4, 3, 1);
    ctx.fillStyle = "#B838E6";
    ctx.fillRect(1, 4, 1, 1);
    ctx.fillRect(6, 4, 1, 1);
  });

  const diamond = makePixelTex(8, 8, (ctx) => {
    ctx.fillStyle = "#01C7DA";
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = "#66F7FF";
    ctx.fillRect(1, 1, 6, 6);
    ctx.fillStyle = "#E0FFFF";
    ctx.fillRect(2, 2, 3, 3);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(2, 2, 2, 1);
  });

  const chestFront = makePixelTex(16, 16, (ctx) => {
    ctx.fillStyle = "#2C1D0E";
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = "#D68E23";
    ctx.fillRect(1, 1, 14, 14);
    ctx.fillStyle = "#B57316";
    ctx.fillRect(1, 5, 14, 1);
    ctx.fillStyle = "#2C1D0E";
    ctx.fillRect(1, 6, 14, 1);
    ctx.fillStyle = "#E5E7EB";
    ctx.fillRect(7, 4, 2, 4);
  });

  const redRug = makePixelTex(24, 14, (ctx) => {
    ctx.fillStyle = "#B81D24";
    ctx.fillRect(0, 0, 24, 14);
    ctx.fillStyle = "#F2E5C6";
    ctx.fillRect(1, 1, 22, 12);
    ctx.fillStyle = "#B81D24";
    ctx.fillRect(2, 2, 20, 10);
  });

  cachedUltra = {
    oakPlanks,
    oakPlanksWarm,
    spruceRoof,
    oakLog,
    grassTop,
    grassSide,
    dirtPath,
    cobblestone,
    mossyStoneBrick,
    bamboo,
    hayBale,
    zombieSkin,
    bone,
    lantern,
    moon,
    sun,
    sunsetSun,
    zombieFace,
    steveFace,
    chickenFace,
    pigFace,
    ghastFace,
    ghastGoggles,
    creeperFace,
    skeletonFace,
    endermanFace,
    diamond,
    chestFront,
    redRug,
    waterNormal: makeWaterNormalTex(128),
    bokehSprite: makeBokehSpriteTex(64),
    contactAO: makeContactAOTex(),
  };
  return cachedUltra;
}
