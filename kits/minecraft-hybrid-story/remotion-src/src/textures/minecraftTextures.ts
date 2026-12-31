import * as THREE from "three";

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makePixelTexture(
  w: number,
  h: number,
  painter: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingEnabled = false;
  painter(ctx, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function makeRadialGlowTexture(innerHex: string, midHex: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, innerHex);
  g.addColorStop(0.35, midHex);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

const tiledCache = new Map<string, THREE.CanvasTexture>();

export function tileTex(base: THREE.CanvasTexture, rx: number, ry: number, key: string): THREE.CanvasTexture {
  const fullKey = `${key}_${rx}_${ry}`;
  const existing = tiledCache.get(fullKey);
  if (existing) return existing;
  const clone = base.clone();
  clone.wrapS = THREE.RepeatWrapping;
  clone.wrapT = THREE.RepeatWrapping;
  clone.repeat.set(rx, ry);
  clone.magFilter = THREE.NearestFilter;
  clone.minFilter = THREE.NearestFilter;
  clone.needsUpdate = true;
  tiledCache.set(fullKey, clone);
  return clone;
}

export interface MinecraftTexturePack {
  oakPlanks: THREE.CanvasTexture;
  oakPlanksWarm: THREE.CanvasTexture;
  spruceRoof: THREE.CanvasTexture;
  oakLog: THREE.CanvasTexture;
  grassTop: THREE.CanvasTexture;
  grassSide: THREE.CanvasTexture;
  dirtPath: THREE.CanvasTexture;
  cobblestone: THREE.CanvasTexture;
  mossyStoneBrick: THREE.CanvasTexture;
  bamboo: THREE.CanvasTexture;
  lantern: THREE.CanvasTexture;
  moon: THREE.CanvasTexture;
  sun: THREE.CanvasTexture;
  sunsetSun: THREE.CanvasTexture;
  zombieFace: THREE.CanvasTexture;
  zombieSkin: THREE.CanvasTexture;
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
  water: THREE.CanvasTexture;
  hayBale: THREE.CanvasTexture;
  redRug: THREE.CanvasTexture;
  warmGlow: THREE.CanvasTexture;
  cyanGlow: THREE.CanvasTexture;
}

let cachedPack: MinecraftTexturePack | null = null;

export function getMinecraftTextures(): MinecraftTexturePack {
  if (cachedPack) return cachedPack;

  const oakPlanks = makePixelTexture(16, 16, (ctx) => {
    const rnd = mulberry32(101);
    const palette = ["#B68652", "#A87846", "#9D6E3E", "#C08F59"];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        ctx.fillStyle = palette[Math.floor(rnd() * palette.length)];
        ctx.fillRect(x, y, 1, 1);
      }
      if (y % 4 === 0) {
        ctx.fillStyle = "#6B492A";
        ctx.fillRect(0, y, 16, 1);
      }
    }
    ctx.fillStyle = "#6B492A";
    ctx.fillRect(7, 0, 1, 4);
    ctx.fillRect(13, 4, 1, 4);
    ctx.fillRect(4, 8, 1, 4);
    ctx.fillRect(10, 12, 1, 4);
  });

  const oakPlanksWarm = makePixelTexture(16, 16, (ctx) => {
    const rnd = mulberry32(102);
    const palette = ["#E99B44", "#DD8E38", "#D0802C", "#F2A953"];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        ctx.fillStyle = palette[Math.floor(rnd() * palette.length)];
        ctx.fillRect(x, y, 1, 1);
      }
      if (y % 4 === 0) {
        ctx.fillStyle = "#9C5519";
        ctx.fillRect(0, y, 16, 1);
      }
    }
    ctx.fillStyle = "#9C5519";
    ctx.fillRect(6, 0, 1, 4);
    ctx.fillRect(12, 4, 1, 4);
    ctx.fillRect(3, 8, 1, 4);
    ctx.fillRect(10, 12, 1, 4);
  });

  const spruceRoof = makePixelTexture(16, 16, (ctx) => {
    const rnd = mulberry32(103);
    const palette = ["#6A4E36", "#5D432D", "#74573D", "#523B26"];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        ctx.fillStyle = palette[Math.floor(rnd() * palette.length)];
        ctx.fillRect(x, y, 1, 1);
      }
      if (y % 4 === 0) {
        ctx.fillStyle = "#3B2819";
        ctx.fillRect(0, y, 16, 1);
      }
    }
  });

  const oakLog = makePixelTexture(16, 16, (ctx) => {
    const rnd = mulberry32(104);
    const palette = ["#785C3D", "#684E32", "#59422A", "#846646"];
    for (let x = 0; x < 16; x++) {
      for (let y = 0; y < 16; y++) {
        ctx.fillStyle = palette[Math.floor(rnd() * palette.length)];
        ctx.fillRect(x, y, 1, 1);
      }
      if (x % 3 === 0) {
        ctx.fillStyle = "#473420";
        ctx.fillRect(x, 0, 1, 16);
      }
    }
  });

  const grassTop = makePixelTexture(16, 16, (ctx) => {
    const rnd = mulberry32(105);
    const palette = ["#629C58", "#578E4E", "#6FA964", "#4F8347"];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        ctx.fillStyle = palette[Math.floor(rnd() * palette.length)];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  const grassSide = makePixelTexture(16, 16, (ctx) => {
    const rnd = mulberry32(106);
    const dirt = ["#856040", "#775436", "#936B49", "#6C4C30"];
    const grass = ["#629C58", "#578E4E", "#6FA964"];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const overhang = y < 3 || (y === 3 && rnd() > 0.35) || (y === 4 && rnd() > 0.7);
        ctx.fillStyle = overhang
          ? grass[Math.floor(rnd() * grass.length)]
          : dirt[Math.floor(rnd() * dirt.length)];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  const dirtPath = makePixelTexture(16, 16, (ctx) => {
    const rnd = mulberry32(107);
    const palette = ["#A69878", "#9B8D6F", "#B0A282", "#918468"];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        ctx.fillStyle = palette[Math.floor(rnd() * palette.length)];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  const cobblestone = makePixelTexture(16, 16, (ctx) => {
    const rnd = mulberry32(108);
    const palette = ["#898C92", "#777A80", "#9A9EA4", "#686B70"];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        ctx.fillStyle = palette[Math.floor(rnd() * palette.length)];
        ctx.fillRect(x, y, 1, 1);
      }
    }
    ctx.fillStyle = "#56595F";
    ctx.fillRect(0, 4, 16, 1);
    ctx.fillRect(0, 10, 16, 1);
    ctx.fillRect(5, 0, 1, 5);
    ctx.fillRect(11, 4, 1, 7);
    ctx.fillRect(3, 10, 1, 6);
  });

  // Calibrated to ORIG 05_shrine_top: cool blue-gray stone bricks with subtle top moss vines
  const mossyStoneBrick = makePixelTexture(16, 16, (ctx) => {
    const rnd = mulberry32(109);
    const stone = ["#8C97A8", "#7E899B", "#97A2B2", "#747F91"];
    const moss = ["#69A648", "#58913A", "#77B554"];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const isMoss = (y < 2 && rnd() > 0.55) || (rnd() > 0.93);
        ctx.fillStyle = isMoss
          ? moss[Math.floor(rnd() * moss.length)]
          : stone[Math.floor(rnd() * stone.length)];
        ctx.fillRect(x, y, 1, 1);
      }
    }
    ctx.fillStyle = "#5B6678";
    ctx.fillRect(0, 7, 16, 1);
    ctx.fillRect(0, 15, 16, 1);
    ctx.fillRect(7, 0, 1, 8);
    ctx.fillRect(14, 8, 1, 8);
  });

  const bamboo = makePixelTexture(8, 16, (ctx) => {
    const rnd = mulberry32(110);
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = rnd() > 0.45 ? "#7DB566" : "#6AA255";
        ctx.fillRect(x, y, 1, 1);
      }
      if (y === 4 || y === 12) {
        ctx.fillStyle = "#4F803E";
        ctx.fillRect(0, y, 8, 1);
      }
    }
  });

  const lantern = makePixelTexture(8, 8, (ctx) => {
    ctx.fillStyle = "#343948";
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = "#FFA834";
    ctx.fillRect(1, 1, 6, 6);
    ctx.fillStyle = "#FFF8C2";
    ctx.fillRect(2, 2, 4, 4);
  });

  const moon = makePixelTexture(8, 8, (ctx) => {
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
    const map: Record<string, string> = {
      L: "#CFD6E2",
      M: "#A9B4C8",
      D: "#7E8BA5",
    };
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = map[rows[y][x]];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  const sun = makePixelTexture(8, 8, (ctx) => {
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
    const map: Record<string, string> = {
      L: "#E6B65C",
      M: "#C58D3C",
      D: "#8C5926",
    };
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = map[rows[y][x]];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  // Creamy warm-gold sun for 08_sunset_silhouette.png
  const sunsetSun = makePixelTexture(8, 8, (ctx) => {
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
    const map: Record<string, string> = {
      L: "#F2D7AE",
      M: "#DFC097",
      D: "#BFA284",
    };
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = map[rows[y][x]];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  // Bright, clean MoshiLab Baby Zombie skin & expressive face!
  const zombieSkin = makePixelTexture(8, 8, (ctx) => {
    const rnd = mulberry32(111);
    const greens = ["#72B44E", "#69A846", "#7CC058", "#609D40"];
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = greens[Math.floor(rnd() * greens.length)];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  const zombieFace = makePixelTexture(8, 8, (ctx) => {
    const rnd = mulberry32(112);
    const greens = ["#74B850", "#6CAC49", "#7EC259"];
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = greens[Math.floor(rnd() * greens.length)];
        ctx.fillRect(x, y, 1, 1);
      }
    }
    // Clean MoshiLab determined eyebrows & bright white eyes with dark pupils
    ctx.fillStyle = "#3E6B27";
    ctx.fillRect(0, 3, 3, 1);
    ctx.fillRect(5, 3, 3, 1);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(1, 4, 2, 1);
    ctx.fillRect(5, 4, 2, 1);
    ctx.fillStyle = "#141A12";
    ctx.fillRect(2, 4, 1, 1);
    ctx.fillRect(5, 4, 1, 1);
    // Subtle nose / mouth
    ctx.fillStyle = "#4B7F32";
    ctx.fillRect(3, 5, 2, 1);
    ctx.fillStyle = "#355E22";
    ctx.fillRect(3, 6, 2, 1);
  });

  const steveFace = makePixelTexture(8, 8, (ctx) => {
    ctx.fillStyle = "#CE9C7E";
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = "#4E3422";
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
    ctx.fillStyle = "#6E452F";
    ctx.fillRect(2, 6, 1, 2);
    ctx.fillRect(5, 6, 1, 2);
    ctx.fillRect(2, 7, 4, 1);
  });

  const chickenFace = makePixelTexture(8, 8, (ctx) => {
    ctx.fillStyle = "#F6F6F6";
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = "#E6E6E6";
    ctx.fillRect(0, 0, 8, 1);
    ctx.fillStyle = "#161616";
    ctx.fillRect(1, 3, 1, 2);
    ctx.fillRect(6, 3, 1, 2);
  });

  const pigFace = makePixelTexture(8, 8, (ctx) => {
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

  const ghastFace = makePixelTexture(16, 16, (ctx) => {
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

  const ghastGoggles = makePixelTexture(16, 8, (ctx) => {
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

  const creeperFace = makePixelTexture(8, 8, (ctx) => {
    const rnd = mulberry32(113);
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = rnd() > 0.5 ? "#57C048" : "#44A337";
        ctx.fillRect(x, y, 1, 1);
      }
    }
    ctx.fillStyle = "#101610";
    ctx.fillRect(1, 2, 2, 2);
    ctx.fillRect(5, 2, 2, 2);
    ctx.fillRect(3, 4, 2, 2);
    ctx.fillRect(2, 5, 4, 2);
    ctx.fillRect(2, 7, 1, 1);
    ctx.fillRect(5, 7, 1, 1);
  });

  const skeletonFace = makePixelTexture(8, 8, (ctx) => {
    ctx.fillStyle = "#DFDFDF";
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = "#202020";
    ctx.fillRect(1, 3, 2, 1);
    ctx.fillRect(5, 3, 2, 1);
    ctx.fillRect(3, 5, 2, 1);
    ctx.fillRect(1, 6, 6, 1);
  });

  const endermanFace = makePixelTexture(8, 8, (ctx) => {
    ctx.fillStyle = "#151519";
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = "#E07AFF";
    ctx.fillRect(0, 4, 3, 1);
    ctx.fillRect(5, 4, 3, 1);
    ctx.fillStyle = "#B838E6";
    ctx.fillRect(1, 4, 1, 1);
    ctx.fillRect(6, 4, 1, 1);
  });

  const diamond = makePixelTexture(8, 8, (ctx) => {
    ctx.fillStyle = "#01C7DA";
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = "#5CF5FF";
    ctx.fillRect(1, 1, 6, 6);
    ctx.fillStyle = "#D6FFFF";
    ctx.fillRect(2, 2, 3, 3);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(2, 2, 2, 1);
  });

  const chestFront = makePixelTexture(16, 16, (ctx) => {
    ctx.fillStyle = "#2C1D0E";
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = "#D68E23";
    ctx.fillRect(1, 1, 14, 14);
    ctx.fillStyle = "#B57316";
    ctx.fillRect(1, 5, 14, 1);
    ctx.fillStyle = "#2C1D0E";
    ctx.fillRect(1, 6, 14, 1);
    ctx.fillStyle = "#E0E0E0";
    ctx.fillRect(7, 4, 2, 4);
  });

  const water = makePixelTexture(16, 16, (ctx) => {
    const rnd = mulberry32(114);
    const blues = ["#3B649C", "#4672AD", "#34598C", "#517EBA"];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        ctx.fillStyle = blues[Math.floor(rnd() * blues.length)];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  const hayBale = makePixelTexture(16, 16, (ctx) => {
    const rnd = mulberry32(115);
    const yellows = ["#D9B23B", "#C59E2D", "#E4C14F"];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        ctx.fillStyle = yellows[Math.floor(rnd() * yellows.length)];
        ctx.fillRect(x, y, 1, 1);
      }
    }
    ctx.fillStyle = "#B83424";
    ctx.fillRect(0, 4, 16, 2);
    ctx.fillRect(0, 11, 16, 2);
  });

  const redRug = makePixelTexture(24, 14, (ctx) => {
    ctx.fillStyle = "#B81D24";
    ctx.fillRect(0, 0, 24, 14);
    ctx.fillStyle = "#F2E5C6";
    ctx.fillRect(1, 1, 22, 12);
    ctx.fillStyle = "#B81D24";
    ctx.fillRect(2, 2, 20, 10);
  });

  const warmGlow = makeRadialGlowTexture("rgba(255,244,176,0.95)", "rgba(255,168,52,0.38)");
  const cyanGlow = makeRadialGlowTexture("rgba(180,255,255,0.95)", "rgba(1,229,245,0.35)");

  cachedPack = {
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
    lantern,
    moon,
    sun,
    sunsetSun,
    zombieFace,
    zombieSkin,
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
    water,
    hayBale,
    redRug,
    warmGlow,
    cyanGlow,
  };
  return cachedPack;
}
