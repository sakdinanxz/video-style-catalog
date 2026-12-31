---
name: minecraft-hybrid-story-16x9
description: Short-form (<50s) 16:9 60fps Minecraft Hybrid Storytelling Engine in Remotion 4 + @remotion/three — combines BSL 3D Minecraft world/gameplay clips, minimalist White-Canvas Paper Slide transitions, pixel-crisp 3x3 Crafting Grid UI overlays, animated Boss-Death Tooltips with white Minecraft death-smoke puffs (ควันขาว) & mixed English/Thai typography (LINESeedSansTH), and dreamy High-HDR 3D Character Cut-Ins (@lumibon style). MacBook & Windows ready with zero re-tuning.
---

# minecraft-hybrid-story-16x9 — Short-Form (<50s) Minecraft Hybrid Story Engine (60fps)

ชุดเอนจินและ Starter Kit สำหรับสร้างคลิปเล่าเรื่องสั้น Minecraft **ความยาวไม่เกิน 50 วินาที** สไตล์ผสม **Gameplay / 3D BSL World + สไลด์กระดาษขาวเข้าหน้า Crafting 3×3 + Tooltip มอนสเตอร์/บอสตายควันขาว (ภาษาอังกฤษ+ไทย) + คัตอิน 3D แสงฟุ้งสไตล์ `@lumibon`** ด้วย **Remotion 4 + `@remotion/three` + Three.js** ที่จูนค่าพร้อมเปิดทำต่อได้ทันทีทั้งบน **MacBook (macOS)** และ **Windows**

---

## 1. โครงสร้างจังหวะเล่าเรื่อง (<50 วินาที · 5-Beat Hybrid Blueprint)

เหมาะกับคลิปความยาว **18–48 วินาที (60fps)** แบ่งเป็น 5 จังหวะหลักแบบไร้เดดแอร์ (ปรับแต่งทั้งหมดได้ในไฟล์เดียวที่ `src/data/storySpec.ts`):

1. **Beat 1 — World / Gameplay Hook (`0.00s – 4.50s`):**
   - เปิดด้วยคลิปเกมจริง (`<OffthreadVideo />`) หรือฉาก 3D BSL Shader (`GameplayIntro3D.tsx`: แสงพลบค่ำ, ตะเกียง HDR ไม่ขาวโพลน, หญ้า Alpha-Cutout, น้ำสะท้อนแสง, โต๊ะคราฟต์ 3 มิติ และแท่นพีระมิด) พร้อมกล้อง Push-In เข้าหาจุดเริ่มเรื่อง
2. **Beat 2 — White-Canvas Paper Slide + 3×3 Crafting Grid (`3.77s – 9.00s`):**
   - แผ่นกระดาษสีขาวสะอาด (`#F6F5F0` ลายจุดมินิมอล + เงาขอบกระดาษ `PaperSlideTransition.tsx`) สไลด์ปาดจากขวาไปซ้ายด้วย `spring()`
   - โชว์หน้าจอ **Crafting 3×3** ของแท้ (`#C6C6C6` bevel, `#8B8B8B` recessed slots, ไอเทม SVG พิกเซลคมกริบ `shapeRendering="crispEdges"`):
     - ตัวอย่างสูตร **Beacon**: Row 0 `[Glass, Glass, Glass]` · Row 1 `[Glass, Nether Star, Glass]` · Row 2 `[Obsidian, Obsidian, Obsidian]` → Output `[Beacon]`
   - ไอเทมเด้งเข้าช่องทีละชิ้นตามจังหวะเสียง + ลูกศรสีฟ้าวิ่งเต็ม → ไอเทมผลลัพธ์เด้งพร้อมแสงฟุ้ง
3. **Beat 3 — Animated Boss-Death Tooltip (`9.00s – 14.10s`):**
   - หน้า Crafting เลื่อนซ้ายอัตโนมัติ + เคอร์เซอร์พิกเซลเลื่อนมาชี้ไอเทมสำคัญตรงกลาง (`[1,1] Nether Star`)
   - เปิดกล่อง **Minecraft Tooltip ขอบม่วงคู่ (`#100010` + `#5000FF → #28007F`)** แบบ **ผสมอังกฤษ + ไทย**:
     - หัวข้อและแท็กไอเทมภาษาอังกฤษ (`Nether Star` · `Boss Drop`)
     - คำอธิบายภาษาไทยด้วยฟอนต์ `LINESeedSansTH_A_Bd.otf` (`line-height: 1.55` ไม่มีสระ/วรรณยุกต์แหว่ง)
     - **Mini-Stage แอนิเมตสดใน Tooltip (`BossDeathTooltip.tsx`):** บอส **Wither** โดนดาบเพชรฟันคริ → กระพริบแดง → ล้มเอียง 90° แบบเกมแท้ → ระเบิดเป็น **กลุ่มควันสีขาว 16 ก้อน (`ควันขาว`)** → ดรอป **Nether Star** พร้อมเม็ด **XP Orbs** เด้งลอยขึ้น!
4. **Beat 4 — High-HDR 3D Character Cut-In สไตล์ `@lumibon` + In-Game Mod Stack (`13.80s – 18.50s`):**
   - กระดาษขาวปาดออกเผยฉากคัตอิน 3D ที่จูนจากคลิปเกมจริงและม็อด 5 ตัว (`skinlayers3d`, `cape-provider`, `iris`, `punchy`, `zoomify`):
     - **3D Skin Layers & Expressive Rig (`HybridProps3D.tsx`):** ชั้นเสื้อกั๊ก ปกเสื้อ เนกไท แว่นก๊อกเกิลบนหน้าผาก ปลายแขนเสื้อ และผมยื่นนูน 3 มิติจริง (+0.035m) รับเงาตกทอดบนหน้า, ผ้าคลุม 2 ท่อนมีตรา Beacon เต็มผืน, ดวงตาพิกเซลกรอกซ้าย-ขวาได้ (`pupilX/pupilY`) และคิ้ว 3 มิติขยับแยกอิสระ
     - **Iris / Bare-Bones Lighting & Optical BokehPass DOF (`GameplayIntro3D.tsx` & `LumibonCutIn3D.tsx`):** ฉากกลางวันใช้ท้องฟ้า `#447CD0 → #CBE7FF` + เมฆบล็อก 3D + หญ้า `#52A826` + ทางทราย `#D4B47C` ขอบหิน + ต้นไม้ทรงบล็อกขั้นบันไดและเงาแดด 45°; ฉากคัตอินกลางคืนใช้ท้องฟ้า `#16234D` + ป่าซากุระชมพู + แสงตะเกียงส้ม `#FF9C38` สะท้อนข้างแก้ม + `BokehPass` โฟกัสล็อกระยะหน้าตัวละคร + `UnrealBloomPass` (`threshold: 1.08`, `strength: 0.22–0.32`) ไม่ล้างสีตัวละคร
     - **Zoomify + Punchy Motion:** กล้อง Zoomify บีบระยะเทเลโฟโต้ (`FOV 48 → 33` และ `44 → 29`) + Dutch Tilt อ่อนๆ + Squash-and-Stretch ตอนเปิดลำแสง Beacon
5. **Beat 5 — Minimal Paper Outro Card (`18.20s – 20.00s`):**
   - สไลด์การ์ดกระดาษขาวปิดท้ายแบบมินิมอลคลีนๆ พร้อมไอคอนไอเทมหลัก (วนลูปเนียนหรือต่อ CTA ได้ทันที)

---

## 2. การปรับแต่งสูตรคราฟต์ / มอนสเตอร์ / บทเล่าเรื่อง (ทำได้ใน 2 นาที)

- **แก้เนื้อหาทั้งหมดในไฟล์เดียว:** `src/data/storySpec.ts`
  - เปลี่ยน `crafting.grid` เป็นสูตร 3×3 อะไรก็ได้ (Beacon, Enchanting Table, Ender Chest, Diamond Pickaxe ฯลฯ)
  - เปลี่ยน `tooltip.itemName`, `tooltip.bossName`, `tooltip.thaiLines`, `tooltip.metaStats`
  - เปลี่ยน `captions` (รองรับสลับธีม `dark` บนฉาก 3D และ `light` บนกระดาษขาวอัตโนมัติ)
- **สลับฉากเปิดเป็นคลิปเกมเพลย์จริง:** เปลี่ยน `<ThreeCanvas><GameplayIntro3D /></ThreeCanvas>` ใน `HybridStoryMaster60fps.tsx` เป็น `<OffthreadVideo src={staticFile("gameplay.mp4")} />` ได้ทันที!
- **เสียง SFX & BGM:** ใช้สคริปต์ `node scripts/generate_sfx.mjs` สร้างเสียงซิงก์ทุกคัต (หรือแทนที่ `public/audio.m4a` ด้วยเสียงพากย์ ElevenLabs / เสียงคนพูดจริง)

---

## 3. กฎ Visual QA บังคับก่อนเรนเดอร์จริงทุกครั้ง

1. รัน `npx tsc --noEmit` ต้อง **0 errors**
2. เรนเดอร์ภาพนิ่งด้วย `npx remotion still` อย่างน้อย **4–6 จุดสำคัญ** (ฉาก 3D เปิด, จังหวะสไลด์กระดาษ, หน้า Crafting 3×3 ครบช่อง, จังหวะบอสโดนฟัน/ระเบิดควันขาวใน Tooltip, และฉาก `@lumibon` HDR Cut-In)
3. ตรวจ 4 ข้อหลัก:
   - สระ/วรรณยุกต์ภาษาไทย (`LINESeedSansTH`) ต้องไม่แหว่งหรือชนขอบ
   - ตำแหน่งช่อง Crafting 3×3 ตรงสูตรเกมจริง 100%
   - ฉาก 3D แสง Bloom ต้องไม่ขาวโพลนกลบหน้าตัวละครหรือบล็อก (`threshold >= 1.02`, ตะเกียง `lightIntensity <= 4.5`)
   - ก้อนควันขาว (`ควันขาว`) ใน Tooltip ชัดเจนก่อนดาว/ไอเทมดรอป

---

## 4. วิธีดึงไปทำต่อบน MacBook ทันที (ไม่ต้องจูนใหม่)

```bash
# 1. ดึงชุดล่าสุดจาก Catalog บน MacBook
cd ~/video-style-catalog && git pull

# 2. ติดตั้งสกิลลงเครื่อง MacBook
mkdir -p ~/.agents/skills/minecraft-hybrid-story-16x9
cp kits/minecraft-hybrid-story/SKILL.md ~/.agents/skills/minecraft-hybrid-story-16x9/SKILL.md

# 3. คัดลอก Starter Kit ไปเริ่มโปรเจกต์ใหม่ทันที
cp -R kits/minecraft-hybrid-story/remotion-src ~/my-mc-hybrid-story
cd ~/my-mc-hybrid-story
npm install

# 4. ทดสอบภาพนิ่ง QA และเรนเดอร์ 60fps บน macOS (ใช้ Metal/ANGLE อัตโนมัติ)
npx remotion bundle src/index.ts --out-dir=out/bundle
npx remotion still out/bundle MinecraftHybridStory60fps out/qa_tooltip.png --frame=666 --gl=angle
npx remotion render out/bundle MinecraftHybridStory60fps out/final_60fps.mp4 --gl=angle --codec=h264 --crf=18
```

> **Cross-OS Ready (`remotion.config.ts`):**
> - **macOS (MacBook):** รัน `npx remotion` ได้เลย ไม่ต้องตั้ง `--browser-executable` และเรนเดอร์ WebGL ผ่าน Apple Silicon ANGLE ได้เร็วมาก
> - **Windows:** ตั้ง `chrome.exe` อัตโนมัติเมื่อ `process.platform === "win32"` และใช้ `.\node_modules\.bin\remotion.cmd`

---

## 5. คำสั่งเรียกใช้งานด่วน (Prompt Template)

```text
ใช้สกิล minecraft-hybrid-story-16x9 สร้างคลิปเล่าเรื่องสั้น Minecraft ไม่เกิน 50 วินาที (16:9 60fps Remotion + @remotion/three) ผสมฉากเกม/3D BSL -> สไลด์กระดาษขาวเข้าหน้า Crafting 3×3 (หัวข้อ UI/ชื่อไอเทมภาษาอังกฤษ + คำอธิบายภาษาไทย LINESeedSansTH) -> Tooltip บอส/มอนสเตอร์แอนิเมตตายระเบิดควันขาวดรอปไอเทม -> คัตอิน 3D แสงฟุ้งสไตล์ @lumibon (Calibrated HDR Bloom threshold 1.04) โดยเริ่มต่อยอดจาก Starter Kit kits/minecraft-hybrid-story/remotion-src/ และตรวจ Visual QA ด้วย npx remotion still ครบทุกจังหวะก่อนเรนเดอร์ไฟล์จริง เรื่อง: "<หัวข้อหรือไอเทม/สูตรคราฟต์ที่ต้องการ>"
```
