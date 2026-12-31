---
name: remotion-cartoon-replica
description: Strict frame-accurate 9:16 60fps 2D & 2.5D cartoon story video replication system combining rea-video + watch (1-second 60fps frame-by-frame motion cadence & pixel measurement), Nano Banana (image-generator) painterly Thai clean-plate backgrounds, 3-plane optical Depth-of-Field (blurred BG & foreground bokeh with razor-sharp close-up details), multi-axis 2.5D camera choreography (forward/lateral/diagonal/orbital/crane-tilt + directional motion blur), diegetic Foreground Occlusion Wipe transitions (20–24f blurred crate/pillar/tree sweep with synced clipPath), environment color-bounce & directional cast shadows, authentic 12fps hand-drawn SVG Ink Boil characters with expressive pupil-tracking eyes, purposeful snap gestures, 2-joint running gait & Y-sorted herd scatter + billowing dust VFX, LINE Seed Thai subtitles, and mandatory npx remotion still Visual Diff loops in Remotion (React). Works identically on macOS (MacBook) and Windows without retuning.
---

# `remotion-cartoon-replica` v2.2 — Strict 2D/2.5D Cartoon Cinema Replication System (Production Bible + Remotion + Nano Banana + 12fps Ink Boil + Smooth 2.5D Camera + DOF + Foreground Wipes)

ระบบแกะและผลิตคลิปการ์ตูนเล่าเรื่อง 2D / 2.5D (9:16 · 60fps) ให้ได้คุณภาพระดับสตูดิโอทั้ง **องค์ประกอบภาพ ความชัดลึก (Depth-of-Field) โคลสอัพรายละเอียดคมชัด แสงสีกระทบและเงาตกทอด การมูฟกล้องหลายแกนพร้อม Motion Blur การตัดฉากแบบมีวัตถุบังหน้ากล้อง (Foreground Wipe) การแสดงสีหน้า-ดวงตา ท่าวิ่ง ฝูงสัตว์กระจายตัว ฝุ่นฟุ้ง และจังหวะขยับเฟรมต่อเฟรม** โดยล็อก Tech Stack เป็น **Remotion (React + TypeScript)** 100% พร้อมสเปกและเทมเพลตที่ใช้ได้ทันทีทั้ง **macOS (MacBook)** และ **Windows** ไม่ต้องจูนใหม่

---

## 1. กฎเหล็กการวิเคราะห์ต้นฉบับ (Strict Analysis Rules — ห้ามเดา!)

1. **แกะโครงสร้าง & เวลาคัตด้วย `rea-video` + `watch`:**
   - รัน `watch.py --engine local --detail balanced --no-whisper --resolution 540 --max-frames 40` เพื่อดูภาพรวมทุกฉากและดึงคีย์เฟรมเปลี่ยนฉากสำคัญ
   - รัน `rea-video decompose "<source.mp4>" -o "<out_dir>" --lang en` เพื่อได้ไทม์ไลน์ช็อตระดับมิลลิวินาที (`video/rhythm.md`), แยกสเต็มเสียง (`stems/`), และบรรจุภัณฑ์ (`video/packaging.md`)
2. **บังคับแกะเฟรมต่อเฟรมในกรอบ 1 วินาทีจริง (`rea-video tiles --every 0.05` หรือ `0.08`):**
   - ก่อนเขียนแอนิเมชันตัวละครหรือทรานซิชัน **ห้ามเดาจังหวะเอง!** ต้องสกัดแถบเฟรม 1 วินาทีเพื่อวัดค่าจริง 5 อย่าง:
     - **Animation Cadence:** เดินเฟรมกี่ fps (24fps stepped camera `Math.floor(frame/2)*2`, 12fps hand-drawn Ink Boil `Math.floor(frame/5)`)
     - **Pose Hold vs Gesture:** ตัวละครยืนค้างนิ่งแล้วเปลี่ยนสีหน้า/ดวงตา/ท่าแขนใน `3–6 เฟรม` (`0.05–0.10 วิ`) หรือเดิน/วิ่งต่อเนื่อง
     - **Depth Layers & DOF:** ระยะใดชัดคม (Hero Plane `blur(0px)`), ฉากหลังเบลอกี่ px (`4–9px`), วัตถุหน้ากล้องเบลอกี่ px (`4–12px`)
     - **Camera Path & Motion Blur:** กล้องพุ่งเข้า/แพนข้าง/เฉียง/วน/ยกมุมสูงกี่องศา และช่วง Whip-Pan ใช้ Directional Blur แกน X (`stdDeviation="22 0"`) หรือ Radial Dive Bloom กี่เฟรม
     - **Transition Type & Frame Count:** คัตปกติ / Cross-Dissolve (`16–18f`) / Whip-Pan (`14–27f`) / **Foreground Occlusion Wipe (`20–24f` วัตถุเบลอพาดผ่านหน้าเลนส์พร้อม `clipPath` ซ่อนรอยตัด)**
3. **ถอดสเปกเป็นตัวเลขลง `spec.json` เสมอ:**
   - **Timing:** เวลาเริ่ม-จบ ทศนิยม 2 ตำแหน่ง + เลขเฟรมที่ 60fps (`startFrame`, `endFrame`)
   - **Layout & Depth:** พิกัด X/Y (`%`), สเกล (`px`), ระนาบความลึก (`bgParallax`, `fgParallax`, `bgBlurPx`, `fgBlurPx`)
   - **Visuals & Lighting:** รหัสสี Hex ธีมหลัก, สีแสงกระทบ (Color Bounce / Rim Light), มุมและความยาวเงาตกทอด (`castShadowSkew`, `castShadowColor`), ความหนาเส้นหมึก (`#1A1817`, `7–8px`)
   - **Motion & VFX:** ค่าเริ่ม → ค่าจบ + ระยะเวลา + Easing + พารามิเตอร์ฝุ่น/ฝูงสัตว์/ทิศทาง Wipe

---

## 2. สถาปัตยกรรม 5 เลเยอร์ระดับสตูดิโอ (Hybrid 2.5D Studio Pipeline)

> **Tech Stack Lock:** ใช้ **Remotion (React + TypeScript)** เท่านั้น ห้ามใช้ `moviepy`, `opencv` หรือ `ffmpeg` วาดข้อความ/กราฟิก/แอนิเมชัน (ใช้ `ffmpeg`/`ffprobe` เฉพาะดึงข้อมูล วิเคราะห์เฟรม และทำพรีวิว)

### Layer 1 — Multi-Plane Painterly Clean Plates & Crisp Close-Up Details (`image-generator` / Nano Banana)
- เจนฉากหลังภาพวาด 2D/2.5D แบบ **Clean Plates (ไร้ตัวละคร ไร้ซับ ไร้พร็อพที่ขยับ)** โดยอ้างอิงธีมสีและแสงจากต้นฉบับตรงๆ
- **กฎความชัดและรายละเอียดตามธีม (Close-Up Detail & Theme Fidelity):**
  - แยกเลเยอร์ **Far Background** (ท้องฟ้า เมฆ ภูเขา อัฒจันทร์ ตึกไกล — ใส่ `bgBlurPx: 4–9px` ให้มิติลึก) ออกจาก **Hero Midground / Ground Plane** (พื้นดินแตกระแหง ป้ายไม้ ลวดลายไม้ ปลอกกระสุน ลู่วิ่ง — ต้อง **คมชัดละเอียดเห็นพื้นผิว** เหมาะกับธีมและโทนสีฉาก!)
  - เมื่อเข้าช็อต **Close-Up รายละเอียด** (เช่น ป้ายปี 1932, ขนนกอีมู, หน้าปัด/โลโก้รถแข่ง, กองปลอกกระสุน, ดวงตาตัวละคร) รายละเอียดต้องคมกริบ (`blur: 0px`) ในขณะที่ฉากหลังและวัตถุใกล้เลนส์เบลอนุ่มแบบเลนส์กล้องจริง (Tilt-Shift / Shallow DOF)
  - แปลป้ายในฉากเป็นภาษาไทยสะอาดตาในจังหวะเจนภาพเลย (หรือแยกเป็น SVG/React ป้ายที่มีพื้นผิวไม้/โลหะคมชัด) และปรับขนาดเป็น `1080×1920` ลง `public/bg/*.jpg`

### Layer 2 — Expressive Characters, Eyes, Running Gait, Herd & Volumetric Dust (`Characters.tsx` + `CinematicFX.tsx`)
- **กฎระยะกล้องแนวตั้ง 9:16:** Medium Shot ตัวละครต้องแน่นเฟรม (`scale: 1.9x–2.65x`), ศีรษะอยู่ที่ `Y = 45%–52%`, เท้าแตะพื้น `Y = 82%–88%`
- **เส้นหมึก & 12fps Hand-Drawn Ink Boil (`filter="url(#inkBoil)"`):**
  - ❌ **ห้ามใส่การโยกหัว/โยกตัวด้วย sine wave ตลอดเวลา** (ตุ๊กตาล้มลุก)
  - ✅ **Pose Hold + Snap Gestures (`3–6 เฟรม`)** + `feTurbulence` 12fps Ink Boil (`scale="2.1"`, `seed` เปลี่ยนทุก 5 เฟรมที่ 60fps)
- **สีหน้าและดวงตาที่เล่าเรื่องได้ (`ExpressiveEyes` ใน `CinematicFX.tsx`):**
  - **Pupil Tracking:** ลูกตาดำเหลือบมองเป้าหมาย/คู่แข่ง/ป้ายก่อนหันหัว
  - **Eyelid & Brow Acting:** เปลือกตาหรี่ครึ่งตาแบบหงุดหงิด/เจ้าเล่ห์ (`eyelidCut: 0.45`), ตาเบิกโพลงตกใจสุดขีด (`wideShock`), คิ้วขมวดเอียงตามอารมณ์ + เส้นเลือดปูดหน้าผาก / หยดเหงื่อ / กะพริบตาธรรมชาติทุก ~3 วิ
- **ท่าทางวิ่งแบบ 2 ข้อต่อ (`computeRunningGait` ใน `CinematicFX.tsx`):**
  - สำหรับคนหรือสัตว์วิ่ง (เช่น นกอีมูวิ่งแซงรถ, ตัวละครวิ่งหนี): ใช้ขา 2 ท่อน (เข่า + ข้อเท้าแบบ Scissor Stride) + ลำตัวโน้มไปข้างหน้า (`+10°–15°`) + คอ/ศีรษะขยับสวนจังหวะก้าว (Counter-Phase Bob) + ขนหาง/แขนแกว่งตามความเร็ว + ใส่ Directional Motion Blur เบาๆ ที่ขา/ล้อช่วงสปีดสูง
- **ฝูงสัตว์/ฝูงชนวิ่งกระจายตัว (`HerdScatterController` ใน `CinematicFX.tsx`):**
  - วาดอินสแตนซ์ 15–30 ตัวพร้อม **เรียงลำดับทับซ้อนตามแกน Y (`Y-Depth Painter's Sort`)** เพื่อให้ตัวหน้าบังตัวหลังสมจริง
  - สุ่ม `phaseOffset` ของแต่ละตัวไม่ให้ก้าวขาพร้อมกันแบบหุ่นยนต์, คำนวณมุมวิ่งกระจาย (`theta`), กลับด้าน `scaleX(-1)` ตามทิศทางวิ่ง, และปล่อย **ฝุ่นใต้ฝีเท้า** ทุกจังหวะเท้าแตะพื้น
- **ฝุ่นฟุ้งมีมิติ (`VolumetricDustSystem` ใน `CinematicFX.tsx`):**
  - ก้อนฝุ่นหลายชั้นสีเข้ากับพื้นดิน (`#E7CFA5` → `#C9A474`) ใช้ขอบเมฆออร์แกนิก ขยายตัว (`scale 0.4 → 1.9`) ลอยขึ้นและพัดตามลมแล้วจางหายใน `18–35 เฟรม` วางซ้อนทั้งหลังและหน้าขา/ล้อรถ (`mode="radialBurst"` สำหรับฝูงแตกกระจาย และ `mode="trail"` สำหรับรถ/สัตว์วิ่งไล่ล่า)

### Layer 3 — Lighting, Color Bounce & Directional Cast Shadows (`CameraStage.tsx` + `CinematicFX.tsx`)
- ❌ **ห้ามวางตัวละครสีขาวแบนๆ เหมือนสติกเกอร์แปะทับฉากหลัง!**
- ✅ **บังคับใส่ 3 องค์ประกอบแสงเงาทุกช็อต:**
  1. **Environment Color Bounce & Rim Light:** ผิวหน้าและเสื้อผ้าตัวละครต้องสะท้อนโทนแสงฉากจริง เช่น ฉากอาทิตย์ตกสีชมพูม่วง (`sunsetMagenta`) มีแสงอมชมพู/แดงตกกระทบขอบหน้า, ฉากออฟฟิศไซเบอร์ (`cyberNeon`) มีแสงริมฟ้าอมเขียวจากลูกโลกโฮโลแกรม + อุ่นจากกระจก, ฉากกลางแจ้งทะเลทราย (`outbackWarm`) มีแสงแดดอุ่นจัดด้านบนและเงาอุ่นด้านล่าง
  2. **Directional Ground Cast Shadow (`DirectionalCastShadow`):** เงาตกทอดเอียงตามทิศทางดวงอาทิตย์/สปอตไลต์ (`skewX(-28deg..-38deg) scaleY(0.32..0.42)`, สีเงาตามโทนฉากเช่น `#300C12` ช่วงเย็น หรือ `#1A1410` ช่วงกลางวัน + `blur(4px)`)
  3. **Tight Contact AO Shadow:** เงาเข้มชิดใต้ฝ่าเท้า/ล้อรถ (`opacity: 0.35–0.50`) ให้ตัวละครเหยียบพื้นดินจริงไม่ลอย

### Layer 4 — Multi-Axis 2.5D Dynamic Camera Choreography (`evaluateCameraPath`), Motion Blur & Foreground Occlusion Wipes (`CameraStage.tsx` + `CinematicFX.tsx`)
ใช้สเต็ปเฟรม 24fps (`Math.floor(frame / 2) * 2`) ควบคู่ CSS 3D `perspective(1200px)`, เลเยอร์ Parallax 3 ระดับ (`bgParallax: 0.48`, `hero: 1.0`, `fgParallax: 1.85`), **Auto-Overscan กันขอบดำ 100%**, และฟังก์ชัน **`evaluateCameraPath(frame, keyframes)`**:

1. **กฎการมูฟกล้องแบบนุ่มนวลมีชีวิต (Smooth Wide ↔ Medium ↔ Close-Up & Edge-Peek — ห้ามมูฟไว/ถี่จนเวียนหัว!):**
   - ในช็อตเล่าเรื่องความยาว 3–6 วินาที ใช้เพียง **2–3 จังหวะนุ่มๆ** (แต่ละจังหวะไหลช้าๆ นาน **`1.5–2.6 วินาที` (`90–155 เฟรม`)** ด้วย `Easing.inOut(Easing.sin)` และปิดการส่ายเลข 8 `orbitAmpX=0, orbitAmpY=0`):
     - **Wide Shot (`scale: 1.00–1.05`, `focusX: 540`)** →
     - **Gentle Medium-Left (`scale: 1.28–1.38`, `focusX: 460–485`, `rotateYDeg: -1.8`)** โฟกัสตัวละครซ้ายโดยให้ **ตัวละครฝั่งขวาโผล่ขอบเฟรมสวยๆ ไม่หั่นหัว (Edge-Peek)** →
     - **Smooth Glide Right (`scale: 1.28–1.38`, `focusX: 600–625`, `rotateYDeg: +1.8`)** แพนรับตัวละครขวาโดยให้ **ตัวละครฝั่งซ้ายโผล่ขอบเฟรม** →
     - **Calm Pullback Wide (`scale: 1.04–1.08`, `focusX: 540`)** ดึงกลับกว้างเห็นทั้งสองคน
     - **Close-Up Face (`scale: 1.44–1.56`)** ใช้เฉพาะจังหวะอารมณ์สำคัญ (เช่น สีหน้าหม่นลง, โคลสอัพกระเป๋า, พี่ยามซับตาในศาล, ผู้พิพากษาทุบค้อน)
   - **กฎกันบัคช็อตแบ่งครึ่ง (`localFrame` — CRITICAL!):** ทุกช็อตที่มีการสลับครึ่งแรก/ครึ่งหลังภายในคอมโพเนนต์เดียว (`if (!isPart2) ... else ...`) **ต้องส่ง `localFrame={subFrame}`** เข้า `<CameraStage>` เสมอ ไม่อย่างนั้น `whipOut` จะอ่านเฟรมรวมแล้วเหวี่ยงฉากหลุดจอตั้งแต่เฟรมแรกของครึ่งหลัง!
   - **กฎกันป้ายซ้อนเวลา Parallax:** ห้ามวางสติกเกอร์/ป้ายบนฉากหลัง (เช่น ป้ายประตูอัตโนมัติ) เป็น SVG ลอยบน Hero Plane (`1.0x`) ทับรูปฉากหลัง (`0.45x`) เพราะจะเลื่อนหลุดจากกัน ให้เพนต์/เจนลงบนรูป Clean Plate + `public/bg_blur/` โดยตรง!
   - **กฎกัน Fade ดำแวบ & เสียงเหลื่อม:** เมื่อใช้ `ForegroundWipeTransition` (`22f`) หรือ `fadeInFrames` (`16–18f`) ให้คงเวลาเริ่มช็อตใหม่ที่ `shot.from` เป๊ะ (0ms drift) แล้วขยายความยาวช็อตเก่าซ้อนใต้ด้านล่างแทน!
2. **ท่ากล้องพิเศษอื่น ๆ:**
   - **Forward Speed Dive-In + White Bloom (`diveBloom`):** เร่งพุ่งทะลุประตู/วัตถุพร้อมแสงขาวจ้า `6–8 เฟรม`
   - **Crane-Up / Crane-Down Tilt (`rotateXDeg`):** ก้มมุมสูงลงพื้นเปิดมุมมองกว้าง (เช่น โต๊ะโรงอาหาร / ฝูงสัตว์กระจายตัว)
   - **Directional Whip-Pan + True Directional Motion Blur:** สไลด์เร็วใน `14–26 เฟรม` พร้อม **SVG Directional Blur (`feGaussianBlur stdDeviation="24 0"`)**
3. **Signature Transition — Foreground Occlusion Wipe (`ForegroundWipeTransition`):**
   - จบช็อตด้วย **วัตถุในฉากขนาดใหญ่และเบลอพาดผ่านหน้าเลนส์** (กองลังไม้, กระสอบทราย/ปลอกกระสุน, ลำต้นไม้, เสาประตู/เสาเหล็ก) ภายใน **`20–24 เฟรม` (`0.33–0.40 วิ`)**
   - ใช้วิธี **`clipPath` ซิงก์ติดขอบหลังวัตถุที่กำลังพาดผ่าน**: ด้านหนึ่งของวัตถุเผยฉากใหม่ทันทีในขณะที่อีกด้านยังเป็นฉากเก่า พร้อม `blur(11–12px)` ทำให้เปลี่ยนฉากเนียน 100% แบบหนังใหญ่!
4. **Performance Lock (เรนเดอร์เร็ว 8–9 นาที ไม่ช้าเป็นชั่วโมง):**
   - พรีเบลอฉากหลัง Clean Plate ลง `public/bg_blur/*.jpg` ด้วย Python PIL (`GaussianBlur`) เพื่อใช้ Crossfade แทน CSS `blur()` สดทุกเฟรม (`CameraStage.tsx` สลับใช้ `/bg_blur/` ให้อัตโนมัติ!), ใช้ SVG `<radialGradient>` แทน `filter: blur()` บนเงาพื้น, และเรนเดอร์ด้วย `--gl=angle` (Windows GPU) หรือ Apple Silicon Hardware Acceleration!

### Layer 5 — Thai Subtitles & Audio (`AnimatedSubtitle.tsx`)
- โหลดฟอนต์ไทย `public/fonts/LINESeedSansTH_A_Bd.otf` ผ่าน `new FontFace(...)` + `staticFile(...)` + `delayRender/continueRender`
- สเปกซับมาตรฐาน: ตำแหน่ง `top: "69.5%"` (`Y = 70.7%`, `X = 50%`), `fontSize: 54`, `color: "#FFFFFF"`, `WebkitTextStroke: "13px #141414"`, `paintOrder: "stroke fill"`, `textShadow: "0px 4px 10px rgba(0, 0, 0, 0.72)"` (สระ/วรรณยุกต์ไทยไม่แตก)
- แอนิเมชันเข้า: `spring({ damping: 18, stiffness: 260, mass: 0.6 })` scale `0.92 → 1.0`, opacity `0 → 1` ใน `0.12s`
- วาง `<Audio src={staticFile("audio/master_mix.mp3")} />` ซิงก์กับ `src/data/captions.json` (เสียงพูด + BGM + Whoosh ทุก Foreground Wipe/Whip-Pan + Footstep/Dust/Engine SFX)

---

## 3. โครงสร้างเทมเพลตพร้อมใช้ในชุดสกิล (`templates/`)

ใน `video-style-catalog/skills/remotion-cartoon-replica/templates/` มีไฟล์พร้อมก๊อปลง `src/components/` ทันที:
- **`CameraStage.tsx`** — กล้อง 2.5D 3 เลเยอร์ (DOF `bgBlurPx`/`fgBlurPx`, Parallax, 3D `rotateX`/`rotateY`, Directional Motion Blur `feGaussianBlur stdDeviation="x y"`, Dive Bloom, และ 9 Lighting/Color-Bounce Presets)
- **`CinematicFX.tsx`** — ครบชุด `ForegroundWipeTransition` (synced `clipPath` + ลังไม้/กระสอบ/ต้นไม้/เสา), `DirectionalCastShadow`, `VolumetricDustSystem`, `computeRunningGait`, `HerdScatterController`, และ `ExpressiveEyes`
- **`Characters.tsx`** & **`Props.tsx`** — ตัวละครลายเส้น 12fps Ink Boil + Pose Hold & Snap Gestures
- **`AnimatedSubtitle.tsx`** — ซับไทย `LINESeedSansTH_A_Bd` ไม่ตัดสระ
- **`remotion.config.ts`** — ตรวจ Chrome อัตโนมัติทั้ง macOS & Windows

---

## 4. ตั้งค่าข้ามระบบ macOS (MacBook) & Windows (Zero-Friction Setup)

```ts
import fs from "node:fs";
import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);

const chromeCandidates = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", // macOS
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",  // Windows 64-bit
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
];
const foundChrome = chromeCandidates.find((p) => fs.existsSync(p));
if (foundChrome) {
  Config.setBrowserExecutable(foundChrome);
}
```

- **Windows PowerShell:** เรียก `npm.cmd` และ `npx.cmd` แทน `npm`/`npx`
- **macOS (MacBook):** เรียก `npm` และ `npx` ได้ตามปกติ, ใช้ `--concurrency=8` หรือ `10` บน Apple Silicon

---

## 5. ขั้นตอนบังคับทำทุกครั้ง (Mandatory Workflow)

1. **แกะสเปก & แกะ 1 วินาทีเฟรมต่อเฟรม:** รัน `watch` + `rea-video decompose` + `rea-video tiles --every 0.05` (ทั้งช็อตแอ็กติ้งและช็อต Wipe/Whip Transition) → สร้าง `spec.json`
2. **สร้าง Production Bible (Character Turnaround + Expression Range + Action Poses + Storyboard Sheet) ก่อนลงมือทำ:**
   - สั่ง `image-generator` (Nano Banana) สร้างแผ่น **Character & Storyboard Production Bible** เก็บไว้ใน `production_bible/` (6-View Turnaround: Front / 3/4 Front / Left / Right / Back / 3/4 Back + 9–10 Expression Range + 6 Action Poses + Color Palette + 10-Panel Storyboard) เพื่อล็อกดีไซน์ตัวละครและสีหน้าให้คงที่ทุกฉากและนำไปต่อยอดได้ตลอด
3. **สร้าง Clean Plates แยกความลึก + พรีเบลอ:** สั่ง `image-generator` เจนฉากหลังภาพวาดป้ายภาษาไทย (ฝังป้ายประตู/ป้ายร้านลงรูปตรงๆ ไม่ให้ลอยหลุด Parallax) → รีไซส์ `1080×1920` ลง `public/bg/` และพรีเบลอลง `public/bg_blur/` ด้วย PIL
4. **ประกอบฉาก Remotion 2.5D:** ใช้ `CameraStage` (`evaluateCameraPath` แบบนุ่มนวล 2–3 จังหวะ/ช็อต, `localFrame` กันบัคช็อตแบ่งครึ่ง, 3-Plane DOF, Color Bounce) + `CinematicFX` (`ForegroundWipeTransition`, `DirectionalCastShadow` radialGradient, `VolumetricDustSystem`, `HerdScatterController`, `ExpressiveEyes`) + `Characters` (12fps Ink Boil) + `AnimatedSubtitle`
5. **ตรวจ Visual Diff 2 มิติ (Layout/Lighting + Full Audit):**
   - เรนเดอร์ `npx remotion still` จุดหลัก (รวมช็อต Close-Up, ช็อตครึ่งหลังที่ใช้ `localFrame`, ช็อตกลาง Wipe Transition) → ตรวจความคมชัดและกันขอบดำ
   - หลังเรนเดอร์ตรวจ Contact Sheet ตลอดทั้งคลิป (ทุก 1.5 วิ) เพื่อยืนยันว่าไม่มีช็อตใดหลุดเฟรมหรือบัค
6. **เรนเดอร์มาสเตอร์ 60fps (`--gl=angle`):**
   ```bash
   npx remotion render MainComposition "<output_path.mp4>" --codec=h264 --crf=18 --gl=angle --concurrency=10
   ```
   ตรวจไฟล์ปลายทางด้วย `ffprobe` (`1080×1920`, `60fps`, `AAC`, เฟรมครบ) — **และให้ผู้ใช้ตรวจดูก่อนเสมอ อย่าเพิ่ง push ขึ้น Catalog จนกว่าผู้ใช้จะสั่ง!**

---

## 6. คำสั่งเรียกใช้งานด่วน (Copy-Paste Prompt สำหรับ MacBook & Windows)

```text
ใช้สกิล remotion-cartoon-replica (v2.0 Cinema-Depth) แกะ/สร้างคลิปการ์ตูน 2.5D 9:16 60fps จาก "<พาธไฟล์ต้นฉบับ.mp4>" (พร้อมเสียง/ซับไทยใน "<พาธโฟลเดอร์ assets>") แบบเข้มงวด:
1. วิเคราะห์ด้วย watch + rea-video decompose + rea-video tiles ทุก 0.05–0.08 วิ เพื่อจับจังหวะกล้อง ความเบลอฉากหลัง-หน้ากล้อง (DOF) และเฟรม Wipe Transition แล้วสร้าง spec.json
2. ใช้ image-generator (Nano Banana) เจนฉากหลัง Clean Plate แยกเลเยอร์คมชัดตามธีมสีและแสงของเรื่อง พร้อมป้ายภาษาไทย
3. สร้างโปรเจกต์ Remotion (React) ด้วย CameraStage (3-Plane DOF ฉากหลังเบลอ + โคลสอัพคมชัด + กล้องมูฟหน้า/ข้าง/เฉียง/วน/ยกมุมสูง + Directional Motion Blur + แสงกระทบสีฉากและเงาตกทอด) + ForegroundWipeTransition (วัตถุเบลอพาดบังหน้ากล้องแล้วเปลี่ยนฉากเนียนใน 20–24 เฟรม) + 12fps Ink Boil + ExpressiveEyes + ท่าวิ่ง 2 ข้อต่อ/ฝูงสัตว์วิ่งกระจายตัว + ฝุ่นฟุ้งมีมิติ + ซับ LINESeedTH
4. ตรวจ Visual Diff ทั้งช็อตโคลสอัพ ช็อตกลาง Wipe และเรียงเฟรม 1 วินาทีด้วย npx remotion still แก้จนเป๊ะก่อนเรนเดอร์ 1080×1920 60fps ลงโฟลเดอร์ renders ครับ
```
