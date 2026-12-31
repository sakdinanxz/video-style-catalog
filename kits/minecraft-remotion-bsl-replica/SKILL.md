---
name: minecraft-remotion-bsl-replica-16x9
description: Strict 16:9 60fps Minecraft 3D Video Replication Engine built with Remotion 4 + @remotion/three + Three.js BSL Ultra-Shader (EffectComposer + UnrealBloomPass + OutputPass, 2K PCFSoftShadowMap, PBR bumpMap + baked Edge AO, Reflective MeshPhysicalMaterial Water, Articulated 2-segment bendable knee/elbow/neck rigs, Alpha-Cutout Minecraft foliage & dust VFX, and mandatory frame-by-frame Visual Diff workflow).
---

# minecraft-remotion-bsl-replica-16x9 — Strict Remotion 3D BSL Replica Engine (60fps)

ชุดเอนจินและเวิร์กโฟลว์ **แกะคลิปและสร้างซ้ำ 1:1 ด้วย Remotion (React + Three.js)** ที่จูนค่า Shader, Rigs, และ Visual Diff มาพร้อมใช้ต่อได้ทันทีทั้งบน **macOS (MacBook)** และ **Windows**

---

## 1. กฎการแกะคลิปและสร้างซ้ำ (Strict Video Replication Rules)

1. **วิเคราะห์ต้นฉบับเป็นตัวเลขจริงใน `spec.json` เสมอ (ห้ามเดา):**
   - ใช้ `watch` (โหมด `--detail efficient`) + `ffprobe` + `ffmpeg` แตกเฟรมทุก **0.50 วินาที** สำหรับช่วง Hook (`0–12s`) และทุกจุดเปลี่ยนฉาก
   - เก็บค่าจริงลง `spec.json`: เวลาเริ่ม-จบ ทศนิยม 2 ตำแหน่ง (`00:01.25 - 00:02.80`), พิกัด X/Y เป็น `%`, ขนาดเป็น `px`, รหัสสี Hex วัดจากพิกเซลจริง, และค่า Camera/Actor Motion (`from -> to`, `duration`, `easing`)
2. **Tech Stack Lock — Remotion (React) + `@remotion/three` เท่านั้น:**
   - ห้ามใช้ `moviepy`, `opencv`, หรือ `ffmpeg` วาดกราฟิก/แอนิเมชัน (ใช้ `ffmpeg` เฉพาะดึงข้อมูล/แยกเสียง)
   - แยก Component ชัดเจน (`ArticulatedRigs`, `MinecraftSets`, `MinecraftVFX`, `UltraShaderPipeline`, `SceneRenderer`, `HookMaster60fps`) คุมแอนิเมชันด้วย `spring()` และ `interpolate()`
3. **Visual Diff บังคับก่อนเรนเดอร์จริงทุกครั้ง:**
   - เรนเดอร์ภาพนิ่งด้วย `npx remotion still` อย่างน้อย **5–8 จุดเปลี่ยนฉากสำคัญ** มาวางเทียบซ้าย-ขวา (`visual_diff_*.png`) กับเฟรมต้นฉบับ
   - แก้ตำแหน่ง, มุมกล้อง, สเกล, ทิศทางดาบ/แขนขา, ความเข้ม Bloom และสี Hex จนตรงก่อนสั่งเรนเดอร์ไฟล์ MP4 จริง

---

## 2. ค่าจูน BSL Ultra-Shader & Articulated Rigs ที่ล็อกไว้แล้ว (ไม่ต้องจูนใหม่!)

ไฟล์ซอร์สโค้ดพร้อมใช้ทั้งหมดอยู่ใน `kits/minecraft-remotion-bsl-replica/remotion-src/src/`:

- **HDR Post-Processing (`UltraShaderPipeline.tsx`):**
  - `EffectComposer + RenderPass + UnrealBloomPass + OutputPass`
  - **Calibrated Threshold:** `1.02` (กัน Bloom ฟุ้งกลบพื้นผิว), `radius: 0.44`, `strength: 0.28–0.42` ตามโหมดท้องฟ้า (`night_moon`, `night_blue`, `interior_warm`, `sunset_silhouette`, `sunrise_gold`)
  - `ACESFilmicToneMapping` (`exposure: 1.08`) + `2048×2048 PCFSoftShadowMap` (`bias: -0.0004`, `normalBias: 0.025`)
  - **Moon / Sun Emissive Lock:** ดวงจันทร์ `0.62`, ดวงอาทิตย์ `0.78` (`toneMapped: true` เพื่อไม่ให้หลุม 8×8 ขาวโพลน)
  - **Diamond / Lantern HDR Lock:** เพชรฟ้า `emissiveIntensity: 2.0`, ตะเกียงกรงเหล็ก `2.35` (`toneMapped: false` เพื่อเปิด HDR Bloom เฉพาะจุดเรืองแสง)
- **PBR Voxel Textures (`ultraTextures.ts`):**
  - `makePBRBlockTex` สร้างทั้ง `SRGB map` + `baked Edge AO` + `linear bumpMap` พร้อม `tilePBR(pair, rx, ry, key)` สเกลบล็อก 1:1
  - น้ำทะเลสาบใช้ `MeshPhysicalMaterial` (`clearcoat: 1.0`, `roughness: 0.08`, procedural `waterNormal`)
- **Articulated Bendable Rigs (`ArticulatedRigs.tsx`):**
  - `<ArticulatedChicken />`: เอนตัว (`bodyPitch`), หมุนคอ/ก้มจิก (`headYaw`, `neckPitch`), ขา 2 ท่อนงอเข่าวิ่งได้จริง, ปีกกาง/ลู่ลม
  - `<ArticulatedBabyZombie />`: แขน 2 ท่อนงอศอก, เอนตัว, คิ้ว 3 มิตินูน, ปรับองศาจับดาบอิสระ (`swordRot`) + ตาขาวเรืองแสงในโหมดเงาดำ
  - `<ArticulatedSteve />` + `<AdultZombie />`: เข่า-ศอก 2 ท่อน, ผมนูน 3 มิติ, ท่าถือ/โยนเมล็ดพืชและตกปลา
- **Authentic Minecraft VFX (`MinecraftVFX.tsx`):**
  - `<LushGrassClump />` & `<VoxelFlower />`: Alpha-Cutout Pixel Texture (`alphaTest: 0.45`) ใบหญ้า/ป๊อปปี้/เดซี่/ทานตะวัน
  - `<DustPuffTrail />`: ก้อนฝุ่นควันฟุ้งหลังเท้าไก่ตอนวิ่งและเบรก

---

## 3. วิธีนำไปรันต่อบน MacBook ทันที (ไม่ต้องจูนใหม่)

```bash
# 1. ดึงชุดล่าสุดจาก Catalog บน MacBook
cd ~/video-style-catalog && git pull

# 2. คัดลอก Remotion Starter Kit ไปสร้างโปรเจกต์ใหม่
cp -R kits/minecraft-remotion-bsl-replica/remotion-src ~/my-mc-replica
cd ~/my-mc-replica
npm install

# 3. วางไฟล์เสียงต้นฉบับที่ public/audio.m4a แล้วทดสอบ Visual Diff (macOS ใช้ Metal/ANGLE อัตโนมัติ)
npx remotion bundle src/index.ts --out-dir=out/bundle
npx remotion still out/bundle TinyZombieHook60fps out/check_01.png --frame=30 --gl=angle

# 4. เรนเดอร์ Hook 60fps หรือ Full Replica
npx remotion render out/bundle TinyZombieHook60fps out/hook_60fps.mp4 --gl=angle --codec=h264 --crf=18
npx remotion render out/bundle TinyZombieReplica out/full_replica.mp4 --gl=angle --codec=h264 --crf=19
```

> **หมายเหตุข้ามระบบ OS:**
> - **macOS (MacBook):** ไม่ต้องใส่ `--browser-executable` ใช้ `npx remotion` และ `--gl=angle` ได้เลย (Apple Silicon เรนเดอร์เร็วมาก)
> - **Windows:** ใช้ `npm.cmd` / `.\node_modules\.bin\remotion.cmd` และระบุ `--browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"`

---

## 4. คำสั่งเรียกใช้งานด่วน (Prompt Template)

```text
<ลิงก์หรือพาธคลิปต้นฉบับ> ใช้สกิล minecraft-remotion-bsl-replica-16x9 (Strict Remotion 3D BSL Replica Engine) แกะสเปกตัวเลขลง spec.json (แตกเฟรมทุก 0.5s ช่วง Hook 0-12s) -> สร้างด้วย Remotion + @remotion/three + BSL Ultra-Shader + Articulated Bendable Rigs (60fps) -> ทำ Visual Diff ด้วย npx remotion still อย่างน้อย 5-8 จุดเทียบต้นฉบับและแก้จนตรงก่อนเรนเดอร์ไฟล์จริงครับ
```
