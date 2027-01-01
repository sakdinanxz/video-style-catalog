---
name: minecraft-remotion-bsl-replica-16x9
description: Strict 16:9 60fps Minecraft 3D Video Replication Engine v2.0 (Self-Contained) built with Remotion 4 + @remotion/three + Three.js BSL Ultra-Shader (EffectComposer + UnrealBloomPass + OutputPass, 2K PCFSoftShadowMap, PBR bumpMap + baked Edge AO, Reflective MeshPhysicalMaterial Water, Articulated 2-segment bendable knee/elbow/neck rigs, Alpha-Cutout Minecraft foliage & dust VFX, and mandatory frame-by-frame Visual Diff workflow). 100% portable for macOS & Windows.
version: 2.0
---

# minecraft-remotion-bsl-replica-16x9 (v2.0 Self-Contained) — Strict Remotion 3D BSL Replica Engine (60fps)

ชุดสกิลและเอนจินแบบ **จบในไฟล์เดียว (Self-Contained)** สำหรับ **แกะคลิปและสร้างซ้ำ 1:1 ด้วย Remotion (React + Three.js)** ที่ฝังค่า BSL Ultra-Shader, PBR Edge-AO Texture Generator, Articulated Rigs และสคริปต์ Visual Diff ไว้พร้อมใช้ทันทีทั้งบน **macOS (MacBook)** และ **Windows** โดยไม่ต้องมีโฟลเดอร์ต้นฉบับจากเครื่องอื่น

---

## 1. กฎการแกะคลิปและสร้างซ้ำ (Strict Video Replication Rules)

1. **วิเคราะห์ต้นฉบับเป็นตัวเลขจริงใน `spec.json` เสมอ (ห้ามเดา):**
   - ใช้ `watch` (หากติดตั้ง) **หรือใช้ `ffprobe` + `ffmpeg` โดยตรง** (Fallback มาตรฐานทุกเครื่อง) แตกเฟรมทุก **0.50 วินาที** สำหรับช่วง Hook (`0–12s`) และแยกเสียงต้นฉบับ:
     ```bash
     ffprobe -v error -show_entries format=duration:stream=width,height,r_frame_rate -of default=noprint_wrappers=1 source.mp4
     ffmpeg -y -i source.mp4 -t 12 -vf "fps=2,scale=640:-1" ref/hook_%03d.jpg
     ffmpeg -y -i source.mp4 -vn -c:a aac -b:a 192k -ar 48000 public/audio.m4a
     ```
   - เก็บค่าจริงลง `spec.json`: เวลาเริ่ม-จบ ทศนิยม 2 ตำแหน่ง (`00:01.25 - 00:02.80`), พิกัด X/Y เป็น `%`, ขนาดเป็น `px`, รหัสสี Hex วัดจากพิกเซลจริง, และค่า Camera/Actor Motion (`from -> to`, `duration`, `easing`)
2. **Tech Stack Lock — Remotion (React) + `@remotion/three` เท่านั้น:**
   - ห้ามใช้ `moviepy`, `opencv`, หรือ `ffmpeg` วาดกราฟิก/แอนิเมชัน (ใช้ `ffmpeg` เฉพาะดึงข้อมูล/แยกเสียง)
   - แยก Component ชัดเจน (`ArticulatedRigs`, `MinecraftSets`, `MinecraftVFX`, `UltraShaderPipeline`, `SceneRenderer`, `HookMaster60fps`) คุมแอนิเมชันด้วย `spring()` และ `interpolate()`
3. **Visual Diff บังคับก่อนเรนเดอร์จริงทุกครั้ง:**
   - เรนเดอร์ภาพนิ่งด้วย `npx remotion still` อย่างน้อย **5–8 จุดเปลี่ยนฉากสำคัญ** มาวางเทียบซ้าย-ขวา (`visual_diff_*.png`) กับเฟรมต้นฉบับ
   - แก้ตำแหน่ง, มุมกล้อง, สเกล, ทิศทางดาบ/แขนขา, ความเข้ม Bloom และสี Hex จนตรงก่อนสั่งเรนเดอร์ไฟล์ MP4 จริง

---

## 2. ค่าจูน BSL Ultra-Shader & PBR Voxel Textures ที่ฝังพร้อมใช้ (Self-Contained Code)

- **HDR Post-Processing (`src/UltraShaderPipeline.tsx`):**
  - `EffectComposer + RenderPass + UnrealBloomPass + OutputPass`
  - **Calibrated Threshold:** `1.02` (กัน Bloom ฟุ้งกลบพื้นผิว), `radius: 0.44`, `strength: 0.28–0.42` ตามโหมดท้องฟ้า (`night_moon`, `night_blue`, `interior_warm`, `sunset_silhouette`, `sunrise_gold`)
  - `ACESFilmicToneMapping` (`exposure: 1.08`) + `2048×2048 PCFSoftShadowMap` (`bias: -0.0004`, `normalBias: 0.025`)
  - **Moon / Sun Emissive Lock:** ดวงจันทร์ `0.62`, ดวงอาทิตย์ `0.78` (`toneMapped: true` เพื่อไม่ให้หลุม 8×8 ขาวโพลน)
  - **Diamond / Lantern HDR Lock:** เพชรฟ้า `emissiveIntensity: 2.0`, ตะเกียงกรงเหล็ก `2.35` (`toneMapped: false` เพื่อเปิด HDR Bloom เฉพาะจุดเรืองแสง)
- **PBR Voxel Textures (`src/ultraTextures.ts` — 100% Procedural Offline):**
```ts
// src/ultraTextures.ts — Procedural 16x16 Voxel Albedo + Baked Edge AO + Linear BumpMap
import * as THREE from "three";

export function makePBRBlockTex(baseHex: string, noiseAmp = 14, seed = 1) {
  const c = document.createElement("canvas");
  const b = document.createElement("canvas");
  c.width = c.height = b.width = b.height = 16;
  const ctx = c.getContext("2d")!;
  const bctx = b.getContext("2d")!;
  const col = new THREE.Color(baseHex);
  let s = seed >>> 0;
  const rand = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);

  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const edge = (x === 0 || y === 0 || x === 15 || y === 15) ? 0.84 : 1.0; // Baked Edge AO
      const n = (rand() - 0.5) * (noiseAmp / 255);
      const r = Math.min(1, Math.max(0, (col.r + n) * edge));
      const g = Math.min(1, Math.max(0, (col.g + n) * edge));
      const bl = Math.min(1, Math.max(0, (col.b + n) * edge));
      ctx.fillStyle = `rgb(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(bl * 255)})`;
      ctx.fillRect(x, y, 1, 1);
      const bv = Math.round(Math.min(255, Math.max(0, (0.5 + n * 2.5) * edge * 255)));
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.fillRect(x, y, 1, 1);
    }
  }
  const map = new THREE.CanvasTexture(c);
  map.magFilter = map.minFilter = THREE.NearestFilter;
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.magFilter = bumpMap.minFilter = THREE.NearestFilter;
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  return { map, bumpMap };
}
```
- **Reflective Water:** น้ำทะเลสาบใช้ `MeshPhysicalMaterial` (`clearcoat: 1.0`, `roughness: 0.08`, procedural normal wave)
- **Articulated Bendable Rigs (`src/ArticulatedRigs.tsx`):**
  - แยกข้อต่อบน-ล่าง (`upperLimb -> pivot -> lowerLimb`) สำหรับเข่า, ศอก, คอ, ปีกไก่ (`bodyPitch`, `headYaw`, `neckPitch`, `swordRot`) และใบหญ้า/ดอกไม้แบบ Alpha-Cutout (`alphaTest: 0.45`) + ก้อนฝุ่น `<DustPuffTrail />`

---

## 3. วิธีสร้างโปรเจกต์และรันบน macOS & Windows ทันที (Standalone)

```bash
# 1. สร้างโปรเจกต์ใหม่และติดตั้งเฉพาะในโปรเจกต์
mkdir my-mc-bsl-replica && cd my-mc-bsl-replica
npm init -y
npm install react react-dom remotion @remotion/cli @remotion/three three @react-three/fiber
npm install -D typescript @types/react @types/three

# 2. วาง remotion.config.ts (ตรวจหา Chrome อัตโนมัติทั้ง macOS และ Windows)
# 3. วางไฟล์เสียงต้นฉบับที่ public/audio.m4a แล้วทดสอบ Visual Diff
npx tsc --noEmit
npx remotion bundle src/index.ts --out-dir=out/bundle
npx remotion still out/bundle TinyZombieHook60fps out/check_01.png --frame=30 --gl=angle

# 4. เรนเดอร์จริง 1920x1080 60fps H.264 yuv420p
npx remotion render out/bundle TinyZombieHook60fps out/hook_60fps.mp4 --gl=angle --codec=h264 --crf=18 --pixel-format=yuv420p
```

> **หมายเหตุข้ามระบบ OS:**
> - **macOS (MacBook):** ใช้ `npx remotion` + `--gl=angle` (Apple Silicon เรนเดอร์เร็วมาก)
> - **Windows:** ใช้ `npm.cmd` / `.\node_modules\.bin\remotion.cmd` + `--gl=angle` และให้ `remotion.config.ts` ตรวจหา Chrome จาก `C:\Program Files\Google\Chrome\Application\chrome.exe` อัตโนมัติ (ไม่ต้องพิมพ์ path ยาวทุกครั้ง)

---

## 4. คำสั่งเรียกใช้งานด่วน (Prompt Template)

```text
<ลิงก์หรือพาธคลิปต้นฉบับ> ใช้สกิล minecraft-remotion-bsl-replica-16x9 (v2.0 Self-Contained BSL Replica Engine) แกะสเปกตัวเลขลง spec.json (แตกเฟรมทุก 0.5s ช่วง Hook 0-12s ด้วย ffmpeg) -> สร้างโปรเจกต์ Remotion + @remotion/three + BSL Ultra-Shader + Procedural PBR Edge-AO + Articulated Bendable Rigs (60fps) -> ทำ Visual Diff ด้วย npx remotion still อย่างน้อย 5-8 จุดเทียบต้นฉบับและแก้จนตรงก่อนเรนเดอร์ไฟล์ H.264 yuv420p จริงครับ
```
