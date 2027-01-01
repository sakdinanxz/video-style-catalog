---
name: minecraft-horizontal-16x9
description: คู่มือและแม่แบบสกิลฉบับ v2.1 Self-Contained สำหรับสร้างคลิปวิดีโอ Minecraft 3D Shader แนวนอน 16:9 (1920×1080, 60fps) สไตล์ฝูงม็อบนับพัน — ครบทุกขั้นตอนตั้งแต่การวิเคราะห์ต้นฉบับด้วย ffprobe/ffmpeg/Whisper, การเขียน storyboard.md 29 ช็อต, ระบบแสงเงา Sildur's Vibrant v2.03 Extreme-VL WebGL2, ตัวละคร + สต็อกหมวก 3D + ผ้าคลุม 5 ลาย, ฝูงม็อบ 3,000+ ตัว (InstancedMesh), FPV ViewModel, ฟอนต์ JUNGLE SMP 3D, HyperFrames Contract และ 6-Point Pre-Render QA Gate (ใช้ได้ทันทีทั้ง macOS และ Windows)
version: 2.1
---

# Minecraft Horizontal 16:9 Shader Skill — แนวนอนไก่ล้านตัว (v2.1 Self-Contained)

แม่แบบมาตรฐานระดับ Production แบบ **จบในไฟล์เดียว (Self-Contained)** สำหรับสร้างคลิปเล่าเรื่อง **Minecraft 3D Shader แนวนอน 16:9 (`1920×1080`, `60fps`)** — ครบทั้งความอลังการของฝูงม็อบนับพัน (`InstancedMesh`), การสลับมุมกล้อง 29 ช็อตระดับหนัง, แสงเงา Sildur's Vibrant v2.03 Extreme-VL WebGL2 และฟอนต์ 3D Chiseled แบบ JUNGLE SMP รันได้ทันทีทั้งบน **macOS และ Windows** โดยไม่อ้างอิงโฟลเดอร์ส่วนตัวจากเครื่องอื่น

---

## 1. กฎเหล็กและลำดับขั้นตอนบังคับ (5-Stage Strict Pipeline — ห้ามข้ามเด็ดขาด!)

การทำงานทุกครั้งต้องเดินตาม **5 ด่านบังคับ** ตามลำดับนี้ ห้ามกระโดดไปเขียนโค้ดก่อนวิเคราะห์และวางบอร์ด:

### ด่านที่ 1 — วิเคราะห์คลิปต้นฉบับ / สคริปต์และเสียงพากย์ (Audio-First)
1. หากมีคลิปต้นฉบับอ้างอิง ให้รัน `ffprobe` ดึงค่า `duration`, `fps`, `resolution` และแตกเฟรมทุก `0.5 วินาที`:
   ```bash
   ffprobe -v error -show_entries format=duration:stream=width,height,r_frame_rate -of default=noprint_wrappers=1 <ref.mp4>
   ffmpeg -y -i <ref.mp4> -vf "fps=2,scale=640:-1" ref/frame_%04d.jpg
   ```
2. ทำไฟล์เสียงพากย์ให้กระชับ (`silenceremove` + ปรับความดังมาตรฐาน `-14 LUFS`, 48kHz Stereo):
   ```bash
   ffmpeg -y -i raw_vo.mp3 -af "silenceremove=stop_periods=-1:stop_duration=0.18:stop_threshold=-40dB,loudnorm=I=-14:TP=-1.5:LRA=7" -ar 48000 -ac 2 assets/audio/vo_tight.wav
   ```
3. ถอดเสียงพูดเป็นเวลาเป๊ะด้วย Whisper (`--model small` ที่แคชในเครื่อง) เพื่อแมปจังหวะภาพและซับไทย 1–3 คำให้ตรงระดับ **`0.05 วินาที`** ห้ามเดาเวลาเด็ดขาด:
   ```bash
   whisper assets/audio/vo_tight.wav --model small --language th --word_timestamps True --output_format json --output_dir assets/audio
   ```

### ด่านที่ 2 — เขียน `storyboard.md` แยกครบ 25–30 ช็อตก่อนเขียนโค้ด
- ต้องเขียน `storyboard.md` แยกทุกช่วงเวลาเป็นช็อต (มาตรฐาน 80–90 วินาที = **25–30 ช็อต**, เปลี่ยนมุมกล้องทุก **`1.1–4.5 วินาที`**)
- ทุกช็อตต้องระบุครบทั้ง 6 คอลัมน์:
  1. `Shot` & `เวลาเริ่ม–จบ (start – end)` + `Duration`
  2. `มุมกล้องและการเคลื่อนกล้อง` (Crane Pull-Back / Back-of-Hero Orbit / Low-Angle Dolly / Close-Up / FPV / Isometric Timelapse / Top-Down Tactical Map / Western Standoff)
  3. `Transition` (Hard Cut / Swirl Flashback / Impact Flash / Portal Flash)
  4. `แอ็กชันตัวละครและม็อบ` (ท่าทาง, อารมณ์หน้า, พร็อพ, เอฟเฟกต์)
  5. `ข้อความบนจอ` (ซับไทย 1–3 คำ + Chapter Card / Counter / Nametag / Timer)
  6. `Speech / Audio & SFX Sync` (อิงเวลาจริงจาก Whisper)

### ด่านที่ 3 — โครงสร้างเอ็นจิ้น 16:9 (`Three.js WebGL2 + HyperFrames + GSAP`)
ใช้สถาปัตยกรรม 2 แคนวาสซ้อนกัน (`#gl-canvas` + `#hud-canvas`) ที่ `1920×1080 @ 60fps` ขับแบบ Deterministic 100%:
- **ห้ามใช้ `Math.random()`, `Date.now()`, `performance.now()` หรือ `requestAnimationFrame` อิสระเด็ดขาด!**
- ใช้ PRNG `mulberry32(seed)` เท่านั้น และขับทุกเฟรมผ่าน `gsap.timeline({ paused: true })` ลงทะเบียนที่ `window.__timelines["main"]` (รับค่า `t` จาก `onUpdate` เพื่อประเมินซีนทั้งหมดอย่างแม่นยำไม่ว่าจะ seek ไปเฟรมไหน)

| ไฟล์หลัก | หน้าที่และสเปกมาตรฐาน |
|---|---|
| `index.html` | คอนเทนเนอร์ HyperFrames (`1920×1080`, `60fps`) + Audio Tracks แยกแทร็กไม่ซ้อนทับ |
| `src/shader/mcShaders.js` | **Sildur's Vibrant v2.03 Extreme-VL WebGL2 Port** (2-Pass HDR `HalfFloatType` RenderTarget) |
| `src/world/mcWorld.js` | โลก Minecraft Voxel แท้ (ป่า Oak/Birch/Spruce + เนินเขาขั้นบันได 360° + แม่น้ำ Sildur + หาดทราย + ดอกไม้ 400+ กอ + โต๊ะคราฟต์/กองฟาง + Nether Portal + อนุภาคดิน/ควัน) |
| `src/actors/mcActors.js` | ตัวละครประจำช่อง (`streetwear_king`) + `FPVViewModel` + `HeroMob3D` (เช่น `HeroChicken3D`) + `MobSwarm3D` (3,000+ `InstancedMesh`) |
| `src/engine/cameraRig.js` | ระบบกล้อง Multi-Stage รองรับ Dolly, Orbit, FOV Zoom, Easing และ Procedural Impact Shake |
| `src/overlay/hudOverlay.js` | ระบบฟอนต์ JUNGLE SMP Chiseled 3D + HUD + Chapter Card (`#1 #2 #3`) + Tactical Map + Live Counter + Timer + Speed-Lines + Vortex Swirl + Death Screen |
| `src/timeline.js` | ไทม์ไลน์หลัก 29 ช็อต ซิงค์ 100% กับเสียงพากย์และ SFX |

### ด่านที่ 4 — ตรวจสอบคุณภาพก่อนเรนเดอร์ (6-Point Visual QA + `hyperframes check`)
- รัน `npx hyperframes check <project_dir> --json` ต้องได้ **`errorCount: 0`**
- สแนปช็อตเฟรมตัวแทนทุกโหมดกล้องด้วย `npx hyperframes snapshot` แล้วเปิดดูภาพด้วยตาจริงเช็กครบ 6 จุด (ดูรายละเอียดในหัวข้อ 7)

### ด่านที่ 5 — เรนเดอร์จริง & ตรวจไฟล์ MP4 ปลายทาง
- เรนเดอร์ที่ `1920×1080 @ 60fps` (`H.264 High`, `yuv420p`, AAC 48kHz)
- รัน `ffprobe` ตรวจสเปกไฟล์ + สกัดภาพ 6 เฟรมจากไฟล์ MP4 จริงมายืนยันว่าภาพและเสียงสมบูรณ์ 100% ก่อนส่งมอบ

---

## 2. สเปกแสงเงา Sildur's Vibrant v2.03 Extreme-VL (WebGL2)

ต้องรันแบบ **2-Pass HDR Post-Processing** (`WebGLRenderTarget` แบบ `HalfFloatType`) เพื่อได้โทนสีและบรรยากาศ Shader Minecraft แท้:
1. **Sky & Volumetric Clouds (`deferred.fsh`):**
   - ท้องฟ้าไล่เฉด Rayleigh + Mie Scattering (`sky_color = 0.05, 0.32, 1.0`)
   - ดวงอาทิตย์เรืองแสงแบบ `exp(-angle^3)`
   - เมฆ 3 มิติ fBM มีขอบเงินรับแสงแดด (Silver Lining)
2. **Animated Shader Water (`gbuffers_water.fsh`):**
   - คลื่นแทรกสอดหมุน 3 ชั้น ใช้ความถี่ละเอียด **`p = worldPos.xz * 2.15`** (ป้องกันไม่ให้มุมสูง Tactical Map และมุมสายตาแตกเป็นดวงขาวใหญ่)
   - สีน้ำทะเลทรอปิคอล (`0.1, 0.4, 0.6`), Caustics ใต้น้ำ และ Fresnel สะท้อนท้องฟ้า
3. **Bloom + Volumetric Godrays (`composite.fsh`):**
   - 7-Tap Gaussian Bloom + Radial Sun Godrays พุ่งผ่านยอดไม้และตัวละคร
4. **Balanced Uncharted2 Tonemap (`final.fsh`):**
   - ใช้สูตร `Uncharted2Tonemap` (`A=0.28, B=0.29, C=0.10, D=0.20, E=0.025, F=0.35`)
   - **กฎบาลานซ์สี:** ยก Shadow Toe เล็กน้อยเพื่อไม่ให้เสื้อสตรีทสีชาร์โคลจมดำสนิท, กดพีคสีเขียวส่วนเกิน (`col.g` rolloff) เพื่อไม่ให้ทุ่งหญ้าดูเขียวนีออนหลอกตา และรักษาโทนผิวพีชธรรมชาติ (`#FBC696`)
5. **Shadow Map & Vertex AO:**
   - `PCFSoftShadowMap` (`2048×2048` ถึง `4096×4096`), `bias: -0.0003`, `normalBias: 0.02`
   - ใช้ Vertex Ambient Occlusion (`createAOVoxelBoxGeometry`) บนทุกบล็อกและม็อบเพื่อให้ขอบรอยต่อมีมิติจริง

---

## 3. สเปกตัวละครประจำช่อง & สต็อกอุปกรณ์ (`streetwear_king`)

ล็อกเอกลักษณ์ตัวละครให้เหมือนกันทุกคลิป 100%:
- **ใบหน้า & ผิว:** พิกเซล 16×16 โทนผิวพีชธรรมชาติ (`#FBC696`), **ฝ่ามือสีพีชอุ่น (`palmBottomMat = 0xfbc696`)** ห้ามปล่อยดำคล้ำเวลาชูมือ/ยักไหล่, รองรับสีหน้าหลายอารมณ์ (`normal`, `happy`, `grin`, `shock`, `panic`)
- **ทรงผม (กฎเหล็ก!):** **ผมสั้นสีดำสไตล์ผู้ชายคลีนๆ เท่านั้น — ห้ามมีปอยผมยาวข้างหูเด็ดขาด!**
- **หูฟัง 3D:** หูฟังครอบหูสีดำด้าน (`matte-black`) วงแหวนไทเทเนียมเมทัลลิก
- **ชุด:** เสื้อสเวตเตอร์คอกลม + กางเกงคาร์โก้สีชาร์โคลมีดีเทลกระเป๋าและรอยพับชัด + รองเท้าผ้าใบ Panda ขาว-ดำ
- **ผ้าคลุม 3D (Minecon 2015 Official):** ลาย **หน้าโกเล็มเหล็ก (`iron_golem`)** ผูกแกนหมุนพลิ้วตามความเร็วการวิ่ง/กระโดด (พร้อมสต็อกสำรองอีก 4 ลายใน `CAPE_LIST`: `mc_lever`, `mc_piston`, `mc_pickaxe`, `mc_migrator`)
- **สต็อกหมวก 3D สวมจริงบนหัว (`HAT_LIST`):**
  - `royal_crown`: มงกุฎทอง 3 มิติทรงปริมาตร บุผ้ากำมะหยี่แดง ประดับอัญมณีเรืองแสง
  - `christmas_hat`: หมวกซานต้า 3 มิติ ขอบขนปุย ประดับใบฮอลลี และปอมปอมเด้งแกว่งตามการเคลื่อนไหว
  - **กฎ Headroom:** ทุกช็อต Close-Up / โต๊ะอาหาร ต้องเว้นพื้นที่บนยอดหมวกอย่างน้อย 8–10% ของความสูงเฟรม ห้ามขอบบนตัดยอดมงกุฎหรือปอมปอม!

---

## 4. โครงสร้างการเล่าเรื่อง 29 ช็อต (Benchmark Grammar จาก `1225`)

คลิปแนวนอน 16:9 ระดับไวรัลต้องผสม **9 รูปแบบช็อตหลัก** สลับกันตลอดเรื่อง (เฉลี่ย `2.0–3.5 วิ/ช็อต`) เพื่อให้คนดูติดหนึบไม่กดข้าม:

| ช่วงเรื่อง (Act) | ช็อตมาตรฐาน (`1225` Reference) | ภาษากล้อง & ลูกเล่นบังคับ |
|---|---|---|
| **Hook (0–8.7s)** | Shot 01–06 (6 ช็อต) | **Crane Pull-Back** เปิดทะเลม็อบ 3,000+ ตัว → **Back-of-Hero 3/4 Orbit** โชว์ผ้าคลุมโกเล็ม → **Low-Angle Row Dolly** แถวม็อบจ้องกล้อง → **FPV Look Down** → ไอคอน 3 ด่าน → **FPV Horde Rush → Red Death Screen (`คุณตายแล้ว!`)** |
| **Origin Flashback (8.7–17.8s)** | Shot 07–10 (4 ช็อต) | ตัวละครยักไหล่หันหน้าเข้ากล้อง → **Vortex Swirl Transition** → **Golden-Hour Flashback (`เมื่อเช้า 07:00`)** โต๊ะคราฟต์ + จานไข่เจียวพิกเซล (ขอบกรอบ + ต้นหอม + ซอสพริก) → แพนไปหาม็อบแอบมองข้างกองฟาง → **Boss Close-Up (`นั่นลูกฉัน!!`)** → ตัวละครกะพริบตาแล้ววิ่งหนี |
| **Mission #1 (17.8–30.9s)** | Shot 11–15 (5 ช็อต) | **Chapter Card `#1 หาอาหาร`** + แถบ 3 ด่าน → **FPV + Giant Floating Hearts เหลือครึ่งหลอด** → **Crane Zoom-Out `1,000,000`** → **FPV ยิงเห็นแสงปากกระบอก + เส้นกระสุน + ม็อบกะพริบแดงล้มตะแคง + ควันขาวตาย** → ม็อบทั้งทุ่งหันจ้องพร้อมกัน (`...สังเกตแฮะ`) |
| **Mission #2 (30.9–47.7s)** | Shot 16–21 (6 ช็อต) | **Chapter Card `#2 สร้างที่หลบ`** → **FPV ขุดดินพร้อมเศษดินกระเด็น** → **Isometric Timelapse Build (`00:01 → 00:10`)** สร้างกำแพงทีละบล็อก → ม็อบชนกำแพง → **FPV หมุน 360° ติดข้างใน** → เงยหน้าขึ้นฟ้าเจอม็อบชะโงกขอบหลังคา (`สวัสดีครับพี่!`) แล้วกระโจนใส่เลนส์ |
| **Mission #3 & Climax (47.7–72.1s)** | Shot 22–26 (5 ช็อต) | **Chapter Card `#3 ด่านสุดท้าย`** → **Obsidian Nether Portal** หมุนวนสีม่วง → **Top-Down Tactical Map** แม่น้ำ Sildur + เส้นประ `100 ก้อน` + ป้าย Nametag (`ผม`, `ประตูมิติ`) → วางแผนล่อซ้ายวิ่งขวา → **Live Counter วิ่งสด (`957,849 → 999,998 ตัว`)** + ภูเขาม็อบ → **Western Standoff Quick Cuts** ตาสู้ตา → **FPV Countdown (`3 → 2 → 1`) + Speed-Lines** พุ่งเข้าประตูมิติ |
| **Plot Twist & Outro (72.1–84.2s)** | Shot 27–29 (3 ช็อต) | บอสยิ้มมุมปาก (`แกไม่สงสัยเหรอว่าอีกฝั่งมีอะไร`) → โผล่ **Crimson Nether** ม็อบโผล่ต้อนรับ (`ยินดีต้อนรับครับพี่`) → **Crane Pull-Back `อีก 2,000,000 ตัว`** → **Red Death Screen** → **Bright Sunlit Outro** ชูน่องไก่ทอดพิกเซลตบมุกปิดท้าย! |

---

## 5. ระบบฟอนต์ JUNGLE SMP Chiseled 3D & กฎการขึ้นข้อความ

- **ฟอนต์หลัก:** `LINESeedSansTH` (Heavy 900) สำหรับภาษาไทย + `MonaDisplay` (Black 900) สำหรับตัวเลข/แฮชแท็ก `#1 #2 #3`
- **สไตล์อักษร:** **JUNGLE SMP 3D Beveled Block** — ไล่เฉดหน้าตัวอักษร + ขอบเงาบน Specular Bevel + มิติความหนา 3D Extrusion ไล่สีเข้มด้านล่าง + เส้นขอบดำเอสเพรสโซหนา + เงานุ่มตกกระทบพื้น
- **กฎซับไตเติล:** ขึ้นข้อความพูดครั้งละ **1–3 คำเท่านั้น** (ห้ามยาวเป็นประโยค!) ซิงค์เป๊ะตามคำพูด ปรับสีตามอารมณ์:
  - `stone` = พูดปกติ
  - `gold` = มุกตลก / ตัวเลข / ตื่นเต้น
  - `crimson` = อันตราย / บอส / ดาเมจ
  - `emerald` = สำเร็จ / แผนฉลาด
  - `purple` = ประตูมิติ Nether
- **แถบภารกิจ (Chapter Card):** ขึ้นหัวข้อใหญ่ `#1 หาอาหาร` / `#2 สร้างที่หลบ` / `#3 ประตูมิติ` พร้อมแถบไอคอน 3 ช่องด้านล่างมีเครื่องหมายถูก `✓` ทีละด่าน

---

## 6. สถาปัตยกรรมไฟล์, Standalone Setup (macOS & Windows) & HyperFrames Contract

สร้างโปรเจกต์ใหม่แบบ **Standalone 100%** (ไม่อิงไฟล์หรือพาธภายนอก):
```bash
mkdir mc-horizontal-16x9 && cd mc-horizontal-16x9
npm init -y && npm install three gsap
# คัดลอก three.module.min.js & gsap.min.js ลง assets/vendor/ เพื่อเรนเดอร์ออฟไลน์ 100%
```
- `assets/vendor/`: `three.module.min.js`, `gsap.min.js` (โหลดออฟไลน์ 100% ห้ามพึ่ง CDN!)
- `assets/fonts/`: `LINESeedSansTH_Bd.ttf` / `LINESeedSansTH_He.ttf` (หากเครื่องลูกค้าไม่มี ใช้ **Noto Sans Thai Black/Bold** จาก Google Fonts แทนได้ทันที)
- **Procedural Voxel Textures & Audio Fallback:** หากลูกค้าไม่มีไฟล์ PNG/WAV ของ Mojang ให้เจนเท็กซ์เจอร์บล็อก 16×16 (`NearestFilter`, `SRGBColorSpace`) ด้วย Canvas 100%, เสียงพากย์รองรับทั้ง **ElevenLabs** และ **`edge-tts` ฟรี**, และสังเคราะห์เสียง BGM/SFX ด้วย Python 48kHz WAV เพื่อให้โปรเจกต์รันผ่านทุกเครื่องไร้ 404
- **Uncharted2 Tonemap + Sildur Water GLSL Reference (ฝังพร้อมใช้):**
  ```glsl
  vec3 uncharted2(vec3 x) {
    float A=0.28, B=0.29, C=0.10, D=0.20, E=0.025, F=0.35;
    return ((x*(A*x+C*B)+D*E)/(x*(A*x+B)+D*F)) - E/F;
  }
  // Water ripples (fine frequency so overhead tactical map never blooms into white blobs):
  vec2 p = worldPos.xz * 2.15;
  ```
- **HyperFrames Audio Track Rule:** แยก `<audio class="clip" data-start="..." data-duration="..." data-track-index="N" data-volume="...">` ออกเป็นแทร็กอิสระ (Track 1: Voiceover, Track 2: Mob SFX, Track 3: Action SFX, Track 4: BGM, Track 5: Meme SFX) **ห้ามวางคลิปเสียงซ้อนทับช่วงเวลากันบน `data-track-index` เดียวกันเด็ดขาด!**

```bash
# 1) ตรวจความถูกต้องทั้งหมดก่อนเรนเดอร์ (ต้องได้ errorCount: 0)
npx hyperframes check . --json

# 2) สแนปช็อตเฟรมสำคัญไปตรวจตาจริง
npx hyperframes snapshot --at 0.5,4,13,27,35,51,70 --out review_snaps

# 3) เรนเดอร์จริง 1920x1080 60fps
npx hyperframes render --output out/final_16x9_60fps.mp4 --fps 60 --crf 17

# 4) ตรวจไฟล์ MP4 ปลายทางด้วย ffprobe + สกัดภาพ 6 เฟรมยืนยัน
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,pix_fmt,r_frame_rate,sample_rate -of default=noprint_wrappers=1 out/final_16x9_60fps.mp4
```

---

## 7. ด่านตรวจคุณภาพ 6 จุดก่อนเรนเดอร์ (Mandatory 6-Point Visual QA Gate)

ก่อนสั่ง `npx hyperframes render` ความละเอียดเต็ม `1920×1080 60fps` **ต้องผ่านทุกข้อต่อไปนี้:**
1. รัน `npx hyperframes check <project_dir> --json` ต้องได้ `errorCount: 0` (ทั้ง lint, runtime, layout, contrast, audio)
2. สแนปช็อตเฟรมสำคัญด้วย `npx hyperframes snapshot` และเปิดดูภาพด้วยตาจริงทุกเฟรม เช็กครบ 6 จุด:
   - [ ] **สี & แสง Sildur:** เสื้อชาร์โคลเห็นลายชัด หญ้าเขียวสดธรรมชาติไม่นีออน เงาสัตว์ไม่ฟ้าจัด
   - [ ] **สีผิว & ฝ่ามือ:** ใบหน้าและฝ่ามือเป็นสีพีชธรรมชาติ (`#FBC696`) ไม่ดำคล้ำเวลาชูมือ/ยักไหล่
   - [ ] **Headroom หมวก 3D:** ช็อต Close-Up / โต๊ะอาหาร เว้นพื้นที่บนยอดมงกุฎ/หมวกคริสต์มาสไม่ให้โดนตัดขอบจอ
   - [ ] **ริ้วคลื่นน้ำ Sildur:** ช็อตแผนที่มุมสูงคลื่นน้ำละเอียดสมจริง (`worldPos.xz * 2.15`) ไม่แตกเป็นดวงขาวใหญ่
   - [ ] **Zero Geometry Clipping:** ไม่มีต้นไม้แทงทะลุภูเขาม็อบหรือสิ่งก่อสร้าง และมีแนวป่า+ภูเขา Voxel ปิดขอบฟ้า 360° สมบูรณ์
   - [ ] **ความคมของซับ & HUD:** ตัวอักษร 1–3 คำคมกริบ อ่านง่าย ไม่ทับหน้าตัวละครหรือทับ HUD
3. หลังเรนเดอร์ MP4 เสร็จ (`1920×1080`, `60fps`, `H.264 High`) ให้เช็กด้วย `ffprobe` และสกัดภาพ 6 เฟรมจากไฟล์ MP4 จริงมายืนยันคุณภาพก่อนส่งมอบทุกครั้ง
