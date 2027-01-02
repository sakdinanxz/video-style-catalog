---
name: hybrid-25d-camera
description: ระบบผลิตคลิปการ์ตูน 3D Cinema 9:16 60fps ระดับ @treyscalez (Emu War 1932) ด้วย Three.js PBR + ACESFilmicToneMapping + Procedural Studio IBL (PMREM) + Bump/Roughness Maps + Real Depth-Buffer Tilt-Shift Bokeh DOF Shader + 2D Ink-Outline Y-Billboard Characters + 3D Directional Cast Shadows + Instanced Ground Stones/Foliage + Organic Multi-Branch Trees + 5-Mode 3D Camera Rig (Spherical Orbit / Dolly / Bird's-Eye 70° Crane / Side Tracking / Multi-Stage) + Physics Drop Crates & Twin 3D Dust + 24-Entity Crowd Scatter + Diegetic 3D Live Counters + Creamy Sunset Magenta Lighting + HyperFrames 60fps Render (macOS & Windows)
version: 3.1
---

# `hybrid-25d-camera` v3.1 — Three.js PBR Blender-Look + 2D Ink-Outline Billboard Cinema Engine (`@treyscalez` Grade)

เอนจินผลิตคลิปการ์ตูนเล่าเรื่องแนวตั้ง **9:16 (1080×1920 · 60fps)** ที่ให้ภาพนุ่มหรูระดับ **Blender EEVEE / `@treyscalez`** โดยไม่ต้องติดตั้ง Blender บนเครื่องลูกค้า: ใช้ **Three.js PBR (`MeshStandardMaterial` + Bump/Roughness Map + `ACESFilmicToneMapping` + Procedural PMREM IBL)**, **Depth-Buffer Tilt-Shift Bokeh DOF**, **Instanced 3D Stones/Tufts & Organic Multi-Branch Trees**, **ตัวละคร 2D ลายเส้น Y-Billboard พร้อมเฉด 3 มิติและเงาตกทอด 3D จริง**, **กล้อง 3D 5 โหมด (รวม Bird's-Eye 70° และ Side Tracking)**, **ลังไม้/พร็อพ 3D หล่นกระแทกพื้นพร้อมฝุ่นฟุ้ง**, และ **ป้าย 3D Diegetic Counter นับเลขสดกลางช็อต** (เรนเดอร์ 40 วิ 60fps ใน ~1.5–2 นาทีผ่าน WebGL GPU ทั้ง macOS & Windows)

---

## 0. Pre-Flight Check & Standalone Bootstrap (Self-Contained Mac & Windows)

ติดตั้งแพ็กเกจเฉพาะในโปรเจกต์ใหม่ (ไม่ลง global เงียบๆ) ใช้ได้ทันทีทั้ง **macOS และ Windows**:

```bash
# 1) ตรวจเครื่องมือพื้นฐาน
node -v        # >= 18
ffmpeg -version

# 2) สร้างโปรเจกต์ใหม่พร้อม Three.js + GSAP + HyperFrames
mkdir -p my-3d-cartoon-short/src/engine my-3d-cartoon-short/src/characters my-3d-cartoon-short/out
cd my-3d-cartoon-short
npm init -y
npm install three gsap hyperframes
```

**โครงสร้างไฟล์ที่แนะนำในโปรเจกต์ (Modular & Portable 100%):**
- `index.html` — Root HyperFrames composition (`1080×1920`, `60fps`, deterministic GSAP/seek timeline + Google Fonts `Noto Sans Thai:wght@700;800` fallback)
- `src/engine/dofPost.js` — **Real Depth-Buffer Tilt-Shift Bokeh DOF Shader** (16-tap Vogel-disk Poisson bokeh, 0 external postprocessing imports!)
- `src/engine/cameraRig.js` — **5-Mode 3D Cinema Camera Rig** (Orbit / Dolly / Bird's-Eye 62–78° / Tracking / Multi-Stage + Impact Shake)
- `src/engine/palette.js` — Lighting Moods (`day`, `smogAmber`, creamy `sunsetMagenta`, `interiorWarm`) + PBR helpers (`makePBRMaterial`, `makePBRBox`)
- `src/engine/textures.js` — Procedural PBR albedo + height/bump maps (sidewalk, cracked earth, road, wood planks, crate stencil), 3-stop 360° sky cylinder, shaded cloud sprites
- `src/engine/props3d.js` — `DiegeticSign3D` (ป้าย 3D นับเลขสด), `DropCrate3D` (ลัง 3D หล่นกระแทก + ฝุ่น 3D 2 ข้าง), `CrowdScatter3D` (ฝูง 24 ตัววิ่งกระจายรอบวงกลม), `addInstancedGroundDetails` (ก้อนหินและกอหญ้าอินสแตนซ์ 3D)
- `src/engine/world3d.js` — `ACESFilmicToneMapping` + Procedural `PMREMGenerator` Studio IBL + Multi-Set 3D World Builder (organic multi-branch trees, detailed buildings/vehicles, glossy metallic debris, glowing interior PointLight) + dual-layer sky mood crossfade
- `src/characters/Character3D.js` — 2D-in-3D Y-Billboard Character (`768×1024` illustrated details + 3D radial head shading), real cast shadows (`customDepthMaterial`), 12fps Pose Hold + 3-frame Snap Pop, and floating 3D comic gags (`!` / sweat / sparkle)
- `src/overlay/subtitles.js` — Compact fast-paced Thai subtitles (`LINESeedSansTH` / `Noto Sans Thai Bold`, `Y ≈ 64%`)
- `src/timeline.js` — Shot list + camera stages + dynamic acting & audio-synced captions

### Starter Core Blueprint — Renderer + Procedural PMREM IBL + 16-Tap Depth-Buffer Bokeh DOF
```js
import * as THREE from "three";

// 1) PBR Blender-Look Renderer + Procedural Studio IBL (zero external HDRI files!)
export function createPBRRenderer(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setSize(1080, 1920, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  return renderer;
}

export function buildStudioIBL(renderer, topHex = 0xffe4d6, bottomHex = 0x4b5563) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.add(new THREE.HemisphereLight(topHex, bottomHex, 2.2));
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(20, 24, 16),
    new THREE.MeshBasicMaterial({ color: topHex, side: THREE.BackSide })
  );
  envScene.add(dome);
  const tex = pmrem.fromScene(envScene, 0.04).texture;
  pmrem.dispose();
  return tex;
}

// 2) 2D-in-3D Y-Billboard Material with REAL 3D Cast Shadows (customDepthMaterial)
export function createBillboardActorMesh(canvasTex, width = 1.85, height = 2.45) {
  canvasTex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: canvasTex, transparent: true, alphaTest: 0.45, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
  mesh.castShadow = true;
  mesh.customDepthMaterial = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    map: canvasTex,
    alphaTest: 0.45,
  });
  return mesh;
}
```

---

## 1. 7 กฎเหล็กที่ทำให้ภาพได้ระดับ `@treyscalez` (Emu War 1932)

### 1.1 Real Depth-Buffer 3D Tilt-Shift Bokeh DOF (`dofPost.js`)
- ห้ามใช้รูป 2D แบนๆ เบลอทั้งแผ่น — เรนเดอร์ฉาก 3D ลง `THREE.WebGLRenderTarget` พร้อม `THREE.DepthTexture` แล้วรัน GLSL 16-tap Vogel-disk Bokeh Pass:
  - คำนวณระยะโฟกัส `focusDist = distance(camera.position, activeCharacterOrProp)` อัตโนมัติทุกเฟรม
  - **Foreground Near Lens** (พื้นดินแตกระแหงด้านหน้า, ลังไม้ 3D ที่วางที่ `z = +2.1`, รั้ว/ปืน/พร็อพหน้าเลนส์) จะเบลอเป็น **Foreground Bokeh** อัตโนมัติ
  - **Focal Plane** (ตัวละครและจุดแอ็กชัน) คมกริบ 100%
  - **Far Background** (ตึก, รถไฟฟ้า, ต้นไม้ไกล, ท้องฟ้า) เบลอนุ่มตามระยะลึกจริง

### 1.2 5-Mode 3D Camera Grammar (`cameraRig.js`) — 9:16 Safe Framing Rules
- **ข้อสำคัญของ 9:16 (Aspect 0.5625):** แนวนอนแคบกว่า 16:9 จึงต้องใช้ **`fov: 46–50°`** และระยะ **`radius: 7.0–9.2`** สำหรับช็อต Wide/Two-Shot (และ `radius: 4.3–5.8` สำหรับ Close-Up) เพื่อให้ **ทั้ง 2 ตัวละครและป้าย 3D อยู่ในเฟรมครบไม่ถูกตัดขอบ**
- **5 โหมดกล้องบังคับใช้สลับกันตลอดคลิป (ห้ามแช่มุมเดิมเกิน 3–4 วินาที):**
  1. **Spherical 3D Orbit (`orbitFrom → orbitTo`):** กวาดวงโคจร 25–45° รอบเป้าหมายเพื่อดึง Parallax ของตึก/รถ/ป้าย 3D ด้านหลัง + ใช้ 360° Curved Sky Cylinder กันขอบฟ้าขาด
  2. **Behind-Prop Foreground Bokeh:** วางลังไม้หรือพร็อพ 3D ไว้ที่ `z = +2.0` หน้าตัวละคร แล้วให้กล้องโคจรผ่านหลังพร็อพเพื่อสร้างมิติหน้าเลนส์เบลอ
  3. **Bird's-Eye 64°–74° Overhead Crane (`elevFrom → elevTo`):** ยกกล้องมุมสูงมองลงพื้น 3D เหนือฝูงตัวละคร 20–30 ตัวที่กำลังวิ่งกระจาย (`CrowdScatter3D`, `radius: 14–18`, `fov: 50–52°`)
  4. **Side Tracking (`camFrom → camTo`):** กล้องวิ่งขนานถนน 3D คู่กับรถ/รถเมล์ 3D และป้าย Counter
  5. **Hero Crane-Up + Pull-Out Finale (`camStages`):** Stage 1 โคจรใกล้ → Stage 2 ดึงออกและยกมุมขึ้น (`radius +3.0`, `camY +1.3`, `fov +4°`) เปิดภาพเมือง 3D เต็มตา

### 1.3 2D-in-3D Billboard Character (`Character3D.js`) — 12fps + 3D Shadows + Visual Gags
- **หัวขาวครีม `#FBFBF2` มีเฉดเงาโค้ง 3 มิติ** (`createRadialGradient`: `#FFFFFF → #FBFBF2 → #DCD4C2`) + เส้นหมึก `#1A1817` คมชัด — ห้ามปล่อยหัวขาวแบนๆ ไร้มิติ
- **MeshBasicMaterial + `customDepthMaterial` (`alphaTest: 0.45`):** สีตัวละครสว่างสดไม่ขุ่นเป็นสีน้ำตาล แต่ **ทอดเงา 3D รูปทรงตัวละครจริงลงพื้นและกำแพง** ผ่าน `PCFSoftShadowMap (2048×2048)`!
- **12fps Pose Hold + 3-frame Snap Pop:** คำนวณ `step12 = Math.floor(localT * 12)`, ห้ามโยกตัวด้วย `Math.sin` ต่อเนื่อง, ใส่ `beatTimes` ให้เด้ง `Snap Pop` เฉพาะจังหวะเปลี่ยนอารมณ์
- **In-World Comic Gags ทุก 1.5–2.5 วินาที:** เครื่องหมาย `!` สีแดงเด้งเหนือหัวตอนช็อก, หยดเหงื่อ, ประกายดาว sparkle, สลับพร็อพในมือ (`redPhone`, `n95`, `tea`) และการสวมหน้ากากสดกลางช็อต
- หลังจัดตำแหน่งกล้องทุกเฟรม เรียก `camera.updateMatrixWorld(true)` แล้วสั่ง `actor.faceCamera(camera)` (Y-billboard) และ `actor.setTintColor(world.currentCharTint)`

### 1.4 Diegetic 3D Props, Physics Drops & Crowd Scatter (`props3d.js`)
- **`DiegeticSign3D`:** ป้ายไม้/โลหะ 3D ปักพื้นจริง (ทอดเงาจริง) ที่เรียก `.setText(line1, line2)` อัปเดตตัวเลขสดกลางช็อตได้ เช่น `AQI 120 → 189` หรือ `ค่าฝุ่นในห้อง AQI 189 → 28`
- **`DropCrate3D`:** ลังไม้ 3D สกรีนลายหล่นจากฟ้ากระแทกพื้นพร้อม bounce + camera shake + ฝุ่นเมฆ 3D พุ่ง 2 ข้าง
- **`CrowdScatter3D`:** ฝูง 24 ตัวพร้อมเงาและก้อนฝุ่นใต้เท้า กระจายตัวเป็นวงกลมสมจริงใต้กล้อง Bird's-Eye 70°

### 1.5 PBR Blender-Look Rendering, IBL & Creamy Mood Lighting (`palette.js` & `world3d.js`)
- **ACES Filmic + Procedural Studio IBL:** ตั้ง `renderer.toneMapping = THREE.ACESFilmicToneMapping` (`toneMappingExposure ≈ 1.06`) และสร้าง Environment Map ในหน่วยความจำด้วย `THREE.PMREMGenerator` (โทนท้องฟ้าอุ่น/ครีม) ให้ผิว `MeshStandardMaterial` รับแสงสะท้อนนุ่มเหมือน Blender EEVEE โดยไม่ต้องโหลดไฟล์ HDRI ภายนอก
- **PBR Bump + Roughness & Instanced Ground Details:** ใช้ `makePBRMaterial` คู่กับ Bump Map (พื้นทางเท้า, ดินแตกระแหง, ถนน, ไม้กระดาน) และกระจายหิน/กอหญ้าทรงโค้งเตี้ยด้วย `addInstancedGroundDetails` (เว้นระยะ `|x| < 2.2 && |z| < 2.2` ไม่บังตัวละคร) + ต้นไม้หลายกิ่งทรงธรรมชาติ (`_makeOrganicTree`)
- **Creamy Sunset Magenta (`sunsetMagenta`):** ท้องฟ้าชมพูพีช-ม่วงอ่อนไล่เฉดนุ่ม (`#9A5686 → #E9A696 → #FCE2B8`), แสงดวงอาทิตย์เอียงต่ำทอดเงายาว, `charTint: 0xffe4ec`
- รองรับ **`moodMorph`** เกลี่ยแสง ท้องฟ้า หมอก และสีตัวละครแบบไร้รอยต่อกลางช็อต (เช่น `day → smogAmber`)

### 1.6 Compact Fast-Paced Thai Subtitles (`subtitles.js`)
- `LINESeedSansTH Bold`, `48px`, ขาวขอบดำ `#141418` (`lineWidth: 14`), วางโซนล่าง-กลาง `Y = 64%` (`y = 1235`), แบ่งสั้น 1–2 คำ ซิงก์เสียงภายใน `0.1s`

### 1.7 Multi-Pass Visual QA Rule (Zero Artifacts)
- ตรวจจุดยอดฮิตใน contact sheet ก่อนเรนเดอร์จริงเสมอ: (1) ห้ามมีเส้นขอบหลงบนแก้ม/หน้าของ `Character3D` (วาด `stroke()` หัวก่อนแล้วค่อย `fill()` แก้มชมพูโดยไม่ `stroke()`), (2) หญ้า/หินบนพื้นต้องเป็นทรงโค้งเตี้ยไม่เป็นกรวยแหลมทิ่มตา, (3) ตัวละครและป้าย 3D ไม่โดนขอบ 9:16 ตัดขาด

---

## 2. ขั้นตอนผลิต & ตรวจคุณภาพบังคับ (Pre/Post-Render QA Gate)

1. **เตรียมเสียงพากย์ 48 kHz AAC** (peak `< -1.5 dBFS`) และคำนวณไทม์ไลน์ `SHOTS` & `CAPTIONS` ใน `src/timeline.js`
2. **ตรวจสัญญา HyperFrames:**
   ```bash
   hyperframes check --json
   ```
   ต้องผ่าน `runtime.ok === true` และ `0 errors`
3. **ถ่าย Snapshot 6–8 มุมสำคัญก่อนเรนเดอร์เต็ม:**
   ```bash
   hyperframes snapshot --at 2.1,3.9,13.5,17.5,20.5,29.5,38.2 --out out/stills
   ```
   เปิดดู `out/stills/contact-sheet.jpg` ตรวจ:
   - ตัวละครและป้าย 3D ไม่ถูกตัดขอบในเฟรม 9:16
   - Depth-Buffer Bokeh DOF เบลอหน้าเลนส์/ฉากหลังชัดเจนและตัวละครคมกริบ
   - Bird's-Eye 70° เห็นวงฝูงครบทั้งวง, เงา 3D ทอดลงพื้นจริง, ซับไม่บังหน้า
4. **เรนเดอร์มาสเตอร์ 1080×1920 · 60fps:**
   ```bash
   hyperframes render --output out/final.mp4 --fps 60 --crf 17
   ```
   ตรวจ `ffprobe` ว่าตรง `1080×1920`, `60fps`, `H.264 yuv420p`, `AAC 48kHz`, และความดัง peak `< -1.0 dBFS` ก่อนส่งมอบครับ
