---
name: hybrid-25d-camera
description: ระบบผลิตคลิปการ์ตูน 3D Cinema 9:16 60fps ระดับ @treyscalez ด้วย Three.js PBR + ACESFilmicToneMapping + Procedural Studio IBL (PMREM) + Telephoto Diorama Perspective (FOV 34°, Horizon Y=40%, 40% Open Sky, Blurred Foreground Ground Y=65-100%) + Real Depth-Buffer Tilt-Shift Bokeh DOF Shader + Camera-Attached 3D Foreground Occlusion Wipes + 2D Ink-Outline Y-Billboard Characters + 3D Directional Cast Shadows + 100% Script-Matched Acting/Props/Color-Script/3-Act Audio Directing Gate + HyperFrames 60fps Render (macOS & Windows)
version: 3.3
---

# `hybrid-25d-camera` v3.3 — Three.js PBR Telephoto Diorama + 2D Ink-Outline Billboard Cinema Engine (`@treyscalez` Grade + Director's Logic Gate)

เอนจินผลิตคลิปการ์ตูนเล่าเรื่องแนวตั้ง **9:16 (1080×1920 · 60fps)** ที่ผสานมุมกล้อง **Telephoto Diorama Perspective (`fov 33–36°`, เส้นขอบฟ้า `Y = 39–43%`, ท้องฟ้าเปิด + เมฆ 40%, พื้นหน้าเบลอ Bokeh `Y = 65–100%`)** ระดับ **Blender EEVEE / `@treyscalez`** เข้ากับ **Director's Logic, Acting Continuity & 3-Act Audio Gate** (ห้ามคัดลอกพร็อพ/ฉากจากเรฟแบบไร้เหตุผล ทุกฉาก ทุกท่าทาง สีหน้า เสียงพากย์ 1 ตัวเอก และ 3-Act BGM/SFX ต้องตรงบทพูดและบริบทท้องถิ่น 100%) โดยไม่ต้องติดตั้ง Blender บนเครื่องลูกค้า (macOS & Windows)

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

### 1.1 Real Depth-Buffer 3D Tilt-Shift Bokeh DOF (`dofPost.js`) & 3D Occlusion Wipes
- ห้ามใช้รูป 2D แบนๆ เบลอทั้งแผ่น — เรนเดอร์ฉาก 3D ลง `THREE.WebGLRenderTarget` พร้อม `THREE.DepthTexture` แล้วรัน GLSL 16-tap Vogel-disk Bokeh Pass (`CoC = pow(abs(depth - focusDist) / (focusDist * 0.32), 1.18)`):
  - คำนวณระยะโฟกัส `focusDist = distance(camera.position, activeCharacterOrProp)` อัตโนมัติทุกเฟรม
  - **Foreground Near Lens** (พื้นดินแตกระแหงกว้าง `64×64` ช่วง `Y = 65%–100%`, ลังไม้ 3D ที่วางที่ `z = +3.35`, รั้ว/ปลอกกระสุน/พร็อพหน้าเลนส์) จะละลายเป็น **Creamy Foreground Bokeh** อัตโนมัติ
  - **Focal Plane** (ตัวละครและจุดแอ็กชันช่วง `Y = 36%–65%`) คมกริบ 100%
  - **Far Background** (ตึกเตี้ย `z ≤ -12.5`, รถไฟฟ้า, ต้นไม้ไกล, เมฆ) เบลอนุ่มตามระยะลึกจริง
- **True 3D Foreground Occlusion Wipes (`wipeGroup` ติดกับ `camera` ที่ `z = -2.55`):** ระหว่างรอยต่อคัตสำคัญ (`wipeOut` / `wipeIn`: `"crates"` หรือ `"trunk"`) ให้กวาดเสาลังไม้หรือลำต้นไม้ 3D ผ่านหน้าเลนส์จากขวาไปซ้าย (`x: +1.65 → -1.65` ภายใน `0.48s`) ซึ่งจะเบลอด้วย Depth-Buffer Bokeh จริงเหมือนกล้องแพนผ่านวัตถุหน้าเลนส์แบบ `@treyscalez`!

### 1.2 Telephoto Diorama Perspective & 5-Mode 3D Camera Grammar (`cameraRig.js`)
- **สูตรตรีโกณมิตินิ่งเป๊ะระดับ `@treyscalez` (ห้ามใช้เลนส์มุมกว้าง `48°+` เด็ดขาด เพราะจะทำให้พื้นแบนและฉากอึดอัด!):**
  - **Telephoto Miniature Lens:** ใช้ **`fov: 33–36°`** (Two-Shot/Wide: **`radius: 11.4–14.2`**, **`camY: 2.45–3.05`**, **`targetY: 1.15–1.35`**; Close-Up: `radius: 6.6–9.2`, `fov: 33–34°`)
  - **สัดส่วนเฟรมแนวตั้ง 9:16 ที่ล็อกไว้:**
    - **`Y = 0%–41%`** ท้องฟ้าเปิด + เมฆ 3D นุ่มๆ (`cy = 4.1–6.8, cz = -24..-30`) — ตึกฉากหลังต้องถอยไป `z ≤ -12.5` และคุมความสูง `h ≤ 3.2` เพื่อไม่บังท้องฟ้า!
    - **`Y = 39%–43%`** เส้นขอบฟ้า (Horizon)
    - **`Y = 36%–65%`** ตัวละคร (~29% ของความสูงจอ) + ป้ายไม้ 3D (`x = +1.05..+1.15, z = -1.65..-2.15`, ใช้ `fillText(..., maxWidth)` กันข้อความล้นกรอบ)
    - **`Y = 65%–100%`** พื้นหน้ากว้าง (`64×64` + ก้อนหิน/กอหญ้าอินสแตนซ์ `spreadZ: 15`) ทอดยาวเข้าหาเลนส์พร้อมละลายเป็น Bokeh นุ่ม
- **5 โหมดกล้องบังคับใช้สลับกันตลอดคลิป (ห้ามแช่มุมเดิมเกิน 3–4 วินาที):**
  1. **Telephoto Spherical 3D Orbit (`orbitFrom → orbitTo`):** กวาดวงโคจร 20–35° ที่ `fov 34° / radius 12.0` ดึง Parallax ของตึก/รถ/ป้าย 3D ด้านหลัง + ใช้ 360° Curved Sky Cylinder กันขอบฟ้าขาด
  2. **Behind-Prop Foreground Bokeh (`DropCrate3D` ที่ `z = +3.35`):** วางลังไม้ 3D ทรงกว้างเตี้ย (`2.35 × 0.86 × 1.12`, สกรีนเฉพาะหน้าด้านหน้า) ในโซนล่าง `Y = 66%–84%` เพื่อไม่บังตัวละครด้านหลังและซับไทยวางขอบบนลังได้พอดี
  3. **45° Overhead Crane (`elevFrom: 42° → elevTo: 48°`):** ยกกล้องมุมสูงเอียง ~45° (`radius: 16.5–19.5`, `fov: 35–37°`) เหนือฝูง 24 ตัว (`CrowdScatter3D`) ให้เห็นทั้งวงฝูงและโคนต้นไม้/เงายาวด้านบนเฟรม (ไม่กดตั้งฉาก 75° จนแบน)
  4. **Side Tracking (`camFrom → camTo`):** กล้องวิ่งขนานถนน 3D (`z ≈ 13.5–14.2`, `fov 35°`) คู่กับรถ 3D และป้าย Counter
  5. **Hero Crane-Up + Pull-Out Finale (`camStages`):** Stage 1 โคจรใกล้ (`radius 12.2 → 13.4`) → Stage 2 ดึงออกและยกมุมขึ้น (`radius 13.4 → 16.5`, `camY 2.85 → 4.2`) เปิดภาพเมือง 3D เต็มตา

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

### 1.8 Mandatory Director's Logic, Acting Continuity & 3-Act Audio Audit Gate (NEW v3.3!)
ห้ามคัดลอกพร็อพ ฉาก หรือมุกจากคลิปเรฟมาแปะแบบไร้เหตุผลเด็ดขาด — ก่อนลงมือโค้ดและก่อนเรนเดอร์ ต้องตรวจผ่าน **5 กฎเหล็กผู้กำกับ** ครบ 100%:
1. **No Spoiler Props & Exact Visual-Script Alignment:** หากบทเปิดแบบหลอกตา (เช่น "หมอกสวยจัง → เอ๊ะไม่ใช่หมอก!") ห้ามตั้งป้ายเฉลยไว้ตั้งแต่เฟรมแรก และต้องสร้างหมอกขาวจริง (`morningHaze`) แล้วค่อยย้อมเป็นหมอกพิษ (`toxicHaze`) เมื่อถึงจังหวะเฉลย
2. **100% Authentic Local Context (Zero Foreign Prop Clutter):** เล่าเรื่องไทยต้องใช้ฉากไทยจริง (รถติดแท็กซี่ชมพู/เขียว-เหลือง + รถเมล์พ่นควัน, เผาไร่นาชานเมืองพร้อมเปลวไฟ 3D, ฝาแก้วใส 3D ครอบเมืองสื่อคำว่า "หม้ออบ", รถไถกลบตอซัง, รถไฟฟ้า BTS) — ห้ามเอาทะเลทรายดินแดง ต้นอะคาเซีย หรือลังไม้ปริศนาที่บทไม่ได้พูดถึงมาใส่!
3. **Real Physical Acting & Continuity:**
   - ยึด **ตัวเอก 1 คน + เสียงพากย์ 1 เสียงตลอดเรื่อง** (อย่าใส่ตัวละครเสริมมายิ้มร่าหน้าฉากวิกฤต หรือสลับเสียงพากย์ไปมาจนคนดูสับสน)
   - บทพูดอาการไหนต้องแสดงอาการนั้นจริง (แสบตา → ขยี้ตาแดงน้ำตาคลอ, คัดจมูก → ถือทิชชู่จามจมูกแดง, ไอ → ปิดปากไอพร้อมตัวสั่น `coughShake`)
   - บทสั่งทำอะไรต้องเห็นการกระทำจริงตามลำดับเหตุผล (ใส่หน้ากากผ้าฝุ่นลอดเข้าได้ ❌ → สลับใส่ N95 กดสันจมูกฝุ่นกระเด้งออก ✅ → ปิดหน้าต่างกระจกเลื่อนจริง → เปิดเครื่องฟอกอากาศ AQI ลดจริง → ถอดหน้ากากได้เมื่ออากาศในห้องสะอาดแล้ว + เช็กแอปมือถือจริง)
4. **4-Stage Color Script:** วางโทนสีไล่ตามอารมณ์เรื่อง (เช่น `morningHaze` ขาวขุ่น → `toxicHaze` ส้มแดงอึดอัด → `safeClean` ขาว-ฟ้าคลีน → `hopeBlue` ฟ้าใส-เขียวสด)
5. **3-Act Audio & SFX Arc (ห้ามใช้เพลงชิลล์ทั้งคลิป!):**
   - **Act 1 (Hook):** บรรยากาศเริ่มต้น (เช่น นกร้องยามเช้า) → ตัดฉับด้วย Record Scratch / Alert Beep ตอนหักมุม
   - **Act 2 (Crisis):** เปลี่ยนเป็นดนตรีโทนจริงจัง/ชีพจรเต้น (Tense Pulse / Minor Lo-Fi) + SFX ตรงเหตุการณ์ (แตรรถติด, ไฟปะทุ, เสียงฝาแก้วครอบ ฟุ่บ!, ไอเบาๆ, Buzz ผิด)
   - **Act 3 (Solution & Hope):** เสียง Ding! ปลดล็อก → เปลี่ยนเป็นดนตรีสดใสมีพลัง (Upbeat Acoustic/Pop) + SFX ปิดหน้าต่าง กริ๊ก!, เครื่องฟอก ปิ๊บ!, ลมสะอาด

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
