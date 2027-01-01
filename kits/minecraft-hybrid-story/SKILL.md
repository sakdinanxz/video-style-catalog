---
name: minecraft-hybrid-story-16x9
description: Short-form (<50s) 16:9 60fps Minecraft Hybrid Storytelling Engine v3.1 (Self-Contained) in Remotion 4 + @remotion/three — calibrated from real in-game mods (skinlayers3d, cape-provider, iris, punchy, zoomify) with Bare-Bones daylight village & Villager ECU BokehPass DOF, White-Canvas Paper Slide 3x3 Crafting Grid UI, animated Boss-Death White-Smoke Tooltip (EN+TH), deadpan two-lantern cabin staging, and Cherry Blossom Night Zoomify DOF Cut-In. 100% portable for MacBook & Windows.
version: 3.1
---

# minecraft-hybrid-story-16x9 (v3.1 Self-Contained) — Short-Form (<50s) Minecraft Hybrid Story Engine (60fps)

ชุดสกิลและเอนจินแบบ **จบในไฟล์เดียว (Self-Contained)** สำหรับสร้างคลิปเล่าเรื่องสั้น Minecraft ความยาวไม่เกิน 50 วินาที (16:9 60fps) ด้วย Remotion 4 + `@remotion/three` + Three.js ที่จูนจากคลิปในเกมจริงและม็อด 5 ตัว (`skinlayers3d`, `cape-provider`, `iris`, `punchy`, `zoomify`) ลูกค้าโหลดไปสร้างโปรเจกต์ใหม่และเรนเดอร์ได้ทันทีทั้งบน **macOS (MacBook)** และ **Windows** โดยไม่ต้องมีโฟลเดอร์ต้นฉบับจากเครื่องอื่น

---

## 1. โครงสร้าง 6 ช่วงเล่าเรื่อง (<50 วินาที · 26s Showcase Blueprint)

ปรับแต่งบท สูตรคราฟต์ และจังหวะทั้งหมดได้ใน `src/data/storySpec.ts`:

1. **Beat 1 — Bare-Bones Daylight Village + Villager ECU Shallow DOF (`VillageRaidIntro3D.tsx`, 0.00s–4.87s):**
   - **Shot 1A (หมู่บ้านกลางวัน):** ฟ้าใส `#447CD0 → #CBE7FF`, เมฆบล็อก 3D สีขาว, หญ้า `#52A826`, ทางดินทราย `#D4B47C` ขอบหินคอบเบิล, เป้า Target Block, รั้วไม้, ต้นไม้ทรงบล็อกขั้นบันไดใบมีช่องเงาเข้ม และแดดเฉียง 45° เงาชัด (หรือสลับเป็นคลิปเกมจริง `<OffthreadVideo />` ได้ทันที)
   - **Shot 1B (Villager ECU):** ตัดเข้าโคลสอัปชัดตื้น (`BokehPass`, `FOV 28 → 25`) เงาแดดพาดจากจมูก 3 มิติ และลูกตาสีเขียวกลอกซ้าย-ขวา
2. **Beat 2 — White-Canvas Paper Slide + 3×3 Crafting Grid (`PaperSlideTransition.tsx`, `CraftingGridUI.tsx`, 4.27s–8.90s):**
   - กระดาษขาว `#F6F5F0` ลายจุดมินิมอลสไลด์ปาดจากขวาไปซ้ายด้วย `spring()`
   - หน้าจอ **Crafting 3×3** ของแท้ ไอเทม SVG พิกเซล 16×16 (`shapeRendering="crispEdges"`) เด้งเข้าช่องทีละชิ้นตรงสูตรเกมจริง (เช่น Beacon: `Glass ×5`, `Obsidian ×3`, `Nether Star` ตรงกลาง → `Beacon`)
3. **Beat 3 — Animated Boss-Death Tooltip (`BossDeathTooltip.tsx`, 8.90s–14.13s):**
   - เคอร์เซอร์พิกเซลชี้ช่องกลาง เปิดกล่อง Tooltip ขอบม่วงคู่ (`#100010` / `#5000FF → #28007F`) หัวข้อภาษาอังกฤษ + คำอธิบายไทยฟอนต์ `LINESeedSansTH_A_Bd.otf`
   - Mini-Stage สดในกล่อง: บอส Wither โดนดาบเพชรฟันคริ กระพริบแดง ล้มเอียง 90° ระเบิดเป็นควันสีขาว 16 ก้อนแล้วดรอป Nether Star กับเม็ด XP Orbs
4. **Beat 4 — Night Red-Underlit Reveal → Deadpan Cabin Staging (`CabinStaging3D.tsx`, 13.80s–18.40s):**
   - **Shot 4A:** มุมเงยแสงส้มแดงใต้คางตัดกับฟ้ากลางคืน `#0B1442` โชว์ตัวละครชูดาว Nether Star 3 มิติ
   - **Shot 4B:** ตัดเข้ามุมกว้างสมมาตรหน้าบ้านไม้ตะเกียงคู่ ซ้ายตัวละคร ขวาลุงวิลลาเจอร์ชุดหิมะพยักหน้าบนทางเดินกลางหิมะ
5. **Beat 5 — Cherry Blossom Night + Zoomify Shallow-DOF Beacon Ignition + Chicken Head-Hop (`LumibonCutIn3D.tsx`, 18.40s–24.47s):**
   - ป่าซากุระชมพูกลางคืนใต้ฟ้า `#16234D` มีดาวและเมฆบล็อก 3D + เสาตะเกียงส้ม `#FF9C38` ตกกระทบข้างแก้ม
   - จุดลำแสง Beacon สีฟ้าใสด้วย `UnrealBloomPass(threshold: 1.08, strength: 0.22–0.32)` ไม่ล้างสีตัวละคร + กล้อง Zoomify บีบระยะ (`FOV 44 → 29`) เข้าโคลสอัปชัดตื้น (`BokehPass`) ปิดมุกด้วยไก่ 3 มิติ (`HoppingChicken3D`) กระโดดลงมาเกาะบนแว่นก๊อกเกิลจนตัวละครเหลือกตาขึ้นมอง
6. **Beat 6 — Minimal Paper Outro Card (`HybridStoryMaster60fps.tsx`, 24.20s–26.00s):**
   - การ์ดกระดาษขาวปิดท้ายพร้อมไอคอน Beacon และเสียง SFX ซิงก์ครบทุกช่วง (`scripts/generate_sfx.mjs`)

---

## 2. สเปกตัวละคร 3D ที่จูนไว้แล้ว (`HybridProps3D.tsx` & `StoryCharacters3D.tsx`)

- **3D Skin Layers (`skinlayers3d`):** ชั้นนูน 3 มิติ (+0.035m) ทั้งผมหน้าม้า, แว่นก๊อกเกิลและสายรัด, เสื้อกั๊ก, เนกไท, ข้อมือเสื้อ, ถุงมือ และรองเท้า รับเงาตกทอดจริง
- **Seamless 2-Segment Cape (`cape-provider`):** ผ้าคลุม 2 ท่อนพับตามการเคลื่อนไหว UV เต็มผืนลาย Beacon
- **Expressive Eyes & Brows:** ตาขาวคู่ลูกตากลอกได้ (`pupilX`, `pupilY`) + คิ้ว 3 มิติขยับแยกอิสระ + Squash-and-Stretch (`punchy`)

---

## 3. กฎ Visual QA บังคับก่อนเรนเดอร์จริงทุกครั้ง

1. รัน `npx tsc --noEmit` ต้อง 0 errors
2. เรนเดอร์ภาพนิ่งด้วย `npx remotion still` ครบ 6 จังหวะ (หมู่บ้านกลางวัน, โคลสอัปชัดตื้น, Crafting 3×3 + บอสควันขาว, แสงส้มใต้คาง, หน้าบ้านตะเกียงคู่, ป่าซากุระ Zoomify DOF)
3. ตรวจ 4 ข้อ: สระ/วรรณยุกต์ไทยไม่แหว่ง, ช่อง Crafting 3×3 ตรงสูตรเกม, แสง Bloom ไม่ขาวโพลนกลบสีตัวละคร (`threshold >= 1.08`), และระยะโฟกัส `BokehPass` ชัดตรงหน้าตัวละคร

---

## 4. วิธีสร้างโปรเจกต์ใหม่แบบ Standalone (macOS & Windows — ไม่อิงไฟล์ภายนอก)

### 4.1 สร้างโปรเจกต์และติดตั้งแพ็กเกจเฉพาะในโปรเจกต์ (ห้ามลง global เงียบๆ)
```bash
mkdir my-mc-hybrid-story && cd my-mc-hybrid-story
npm init -y
npm install react react-dom remotion @remotion/cli @remotion/three three @react-three/fiber
npm install -D typescript @types/react @types/three
```
- **ฟอนต์ไทย:** ใช้ `LINESeedSansTH` หากมีในเครื่อง หรือโหลด **Noto Sans Thai Bold** จาก Google Fonts อัตโนมัติ (แจ้งผู้ใช้เมื่อใช้ฟอนต์สำรอง)
- **เสียง SFX (`scripts/generate_sfx.mjs`):** หากผู้ใช้ไม่ได้ส่งไฟล์เสียง Mojang มา ให้สังเคราะห์ Procedural UI Click / Sword Crit / Smoke Poof / Beacon Hum ด้วย Node/Python (48kHz WAV, peak `< -1.5 dBFS`) เพื่อไม่ให้ติดไฟล์หาย

### 4.2 โครงสร้างไฟล์หลัก + ค่า Shader/UI ที่ล็อกไว้แล้ว
```tsx
// remotion.config.ts — Cross-Platform Auto-Chrome (macOS & Windows)
import { Config } from "@remotion/cli/config";
import fs from "node:fs";
Config.setVideoImageFormat("jpeg");
const chromePaths = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
];
const found = chromePaths.find((p) => fs.existsSync(p));
if (found) Config.setBrowserExecutable(found);
```

```ts
// src/data/storySpec.ts — Portable 6-Beat Blueprint Schema (<50s @ 60fps)
export interface HybridStorySpec {
  fps: 60;
  width: 1920;
  height: 1080;
  titleEn: string;
  titleTh: string;
  craftingRecipe: (string | null)[]; // 9 slots (3x3) -> resultItem
  resultItem: string;
  beats: {
    villageIntroFrames: number;   // Beat 1A+1B (FOV 28->25 Villager ECU BokehPass)
    craftingSlideFrames: number;  // Beat 2 (Paper Slide #F6F5F0 + 3x3 crispEdges SVG)
    bossTooltipFrames: number;    // Beat 3 (Tooltip #100010/#5000FF + 16 white smoke puffs)
    cabinStagingFrames: number;   // Beat 4 (Red underlit reveal + symmetric lantern cabin)
    cherryZoomifyFrames: number;  // Beat 5 (Bloom threshold >= 1.08 + FOV 44->29 + HoppingChicken3D)
    outroCardFrames: number;      // Beat 6 (Minimal Paper Outro)
  };
}
```
- **กฎ Post-Processing (`EffectComposer`):** ตั้ง `UnrealBloomPass` ที่ `threshold >= 1.08`, `strength: 0.22–0.32`, `radius: 0.42` + `BokehPass` เปิดเฉพาะ Beat 1B และ Beat 5 (คำนวณ `focus = distance(camPos, targetHead)` อัตโนมัติ)
- **กฎ Pixel UI (`CraftingGridUI` & `BossDeathTooltip`):** ใช้ SVG `shapeRendering="crispEdges"`, กรอบ Tooltip สี `#100010` ขอบไล่เฉด `#5000FF → #28007F`, และอนิเมชันสไลด์กระดาษด้วย `spring({ fps: 60, config: { damping: 16, stiffness: 200 } })`

### 4.3 คำสั่งตรวจ QA & เรนเดอร์ (macOS & Windows)
```bash
npx tsc --noEmit
npx remotion bundle src/index.ts --out-dir=out/bundle
npx remotion still out/bundle MinecraftHybridStory60fps out/qa_check.png --frame=1345 --gl=angle
npx remotion render out/bundle MinecraftHybridStory60fps out/final_60fps.mp4 --gl=angle --codec=h264 --crf=18 --pixel-format=yuv420p
```
> **Windows:** ใช้ `npx.cmd` หรือ `.\node_modules\.bin\remotion.cmd` พร้อม `--gl=angle`

---

## 5. คำสั่งเรียกใช้งานด่วน (Prompt Template)

```text
ใช้สกิล minecraft-hybrid-story-16x9 (v3.1 Self-Contained: 3D Skin Layers + Cape + Iris/Bare-Bones + BokehPass DOF + Zoomify + Punchy) สร้างคลิปเล่าเรื่องสั้น Minecraft ไม่เกิน 50 วินาที (16:9 60fps Remotion + @remotion/three) แบบ Standalone ผสมหมู่บ้านกลางวัน + โคลสอัปชัดตื้น -> สไลด์กระดาษขาวเข้า Crafting 3×3 และ Tooltip บอสระเบิดควันขาว -> ซีนหน้าบ้านตะเกียงคู่ -> ป่าซากุระ Zoomify DOF เปิดลำแสง Beacon พร้อมตรวจ Visual QA ด้วย npx remotion still ครบทั้ง 6 ช่วงและเรนเดอร์ H.264 yuv420p เรื่อง: "<หัวข้อหรือไอเทม/สูตรคราฟต์ที่ต้องการ>"
```
