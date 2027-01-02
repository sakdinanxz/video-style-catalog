---
name: diorama-25d-cinema
description: ระบบผลิตคลิปการ์ตูน 2D-in-3D Diorama Cinema แนวตั้ง 9:16 60fps ฉบับ Self-Contained (macOS & Windows, ไม่ต้องลง Blender) ด้วย Three.js PBR + Depth-Buffer Bokeh DOF + Directional Whip-Pan + Passing-Lens 3D Occlusion Wipes + หุ่นตัวละคร Rubber-Hose 2D-in-3D ปรับชุด-ทรงผม-หมวก-สถานที่ได้ทุกแนว (Disney Anticipation + Squash & Stretch + สีหน้า Deadpan/กัดฟัน/ฟิน/Lip-Sync) + คัตเอาต์พร็อพวาดเส้น 2D-in-3D + ซับไทยคำต่อคำตัวใหญ่คม 72px ซิงก์เสียงพากย์ (รองรับทั้ง ElevenLabs และ edge-tts ฟรี) + ระบบสังเคราะห์เสียง BGM 3 องก์ & Foley ในตัว
version: 1.1
---

# Diorama 2.5D Cinema Engine (v1.1 Full-Code Self-Contained — macOS & Windows)

เอนจินสร้างวิดีโอเล่าเรื่องการ์ตูน **2D Cutout Characters in a 3D PBR Miniature World** ความละเอียด `1080×1920` (9:16) `60fps` ที่ทำงานจบในโปรเจกต์เดียวด้วย **Three.js + HyperFrames + GSAP + FFmpeg** — **ไม่ต้องติดตั้ง Blender ไม่ต้องโหลดไฟล์ HDRI ภายนอก และมีโค้ดแกนหลักตัวละคร + กล้อง + โบเก้ + คัตเอาต์พร็อพ + เสียงครบทุกไฟล์ในตัว** สามารถเปลี่ยน **เสื้อผ้า หน้า ผม หมวก สถานที่ พร็อพ และเนื้อเรื่อง** ได้อิสระทุกแนวทั้งบน **macOS และ Windows**

---

## 0. กฎเหล็ก 5 ข้อ (ห้ามข้ามเด็ดขาด!)

1. **VO-First Timeline Sync:** สร้างเสียงพากย์ก่อน (หรือทำภาพตรวจ 0 เครดิตก่อนแล้วค่อยใส่เสียง) ตัดช่วงเงียบให้กระชับ (`1.10–1.14x`) แล้วใช้ความยาวเสียงจริงกำหนดขอบเขตของแต่ละซีน ห้ามเร่งเสียงจนแหลม และห้ามให้ภาพนิ่งค้างเกิน `3.0 วินาที` ต่อช็อต
2. **Dynamic Camera & Passing-Lens Wipes:** สลับระยะกล้องตลอดเรื่อง (Close-Up / Side 45° / Fast Zoom + Shake / Macro Pan / Crane Pull-Back) พร้อม **Directional Whip-Pan Blur** และ **Passing-Lens 3D Occlusion Wipes** (วัตถุเบลอระยะหน้าปาดผ่านเลนส์ `0.28 วิ` เช่น เสาไม้ กิ่งต้นไม้ เสาอาคาร)
3. **2D-in-3D Visual Harmony (Show, Don't Tell):**
   - ตัวละครใช้คลาส **`LivingCharacter3D`** ด้านล่าง (หัวกลมสีขาวบริสุทธิ์ไล่เงาทรงกลม 2.5D + เส้นขอบ `#2B2832` + แขน Rubber-Hose ไร้รอยต่อหัวไหล่ + มือการ์ตูนสีขาว 4 นิ้ว + ขาเรียวบู๊ตหนัง + ขอบกระดาษ 3D & เงา AO) โดย **ปรับพารามิเตอร์ `wardrobe` (ชุด/หมวก/ผม/สี)** ให้เข้ากับเรื่องของลูกค้า 100%
   - ฉากเปรียบเทียบ สินค้า ถุงวัตถุดิบ ป้ายประกาศ หรือกราฟิกเล่าเรื่อง ให้สร้างด้วย **`makeCutoutStandee()`** (วาดเส้น 2D `#2B2832` ตั้งเป็นสแตนดี้ 3D บนฉากจริง) ห้ามใช้ก้อนทรงกลมหรือกล่อง 3D แข็งทื่อที่ขัดสไตล์
4. **Style A Bold Mobile Subtitles (`72px`):** ซับไตเติ้ลขึ้นทีละ **1–2 คำสั้นๆ** ตรงจังหวะคำพูดจริง (จับเวลาด้วย Whisper หรือสัดส่วนคำ) ฟอนต์หนา `72px` สีขาว/ทองครีม `#FDE68A` ขอบดำคม `20px` เด้ง Pop-in `0.065 วิ` วางโซนปลอดภัย `Y = 1455`
5. **Visual QA Gate Before Full Render:** ต้องรัน `npx hyperframes snapshot` ตรวจภาพนิ่งครบทุกช็อตสำคัญก่อนสั่งเรนเดอร์ 60fps เสมอ (เช็กกรอบ 9:16 ไม่ตัดตัวละคร/ป้าย, แขนไม่ทะลุพร็อพ, ซับไม่ทับแอ็กชันสำคัญ)

---

## 1. Pre-Flight & Standalone Bootstrap (macOS & Windows)

ติดตั้งแพ็กเกจเฉพาะในโฟลเดอร์โปรเจกต์ใหม่เท่านั้น (ห้ามลง global เงียบๆ):

```bash
# 1. สร้างโฟลเดอร์โปรเจกต์ใหม่และติดตั้งแพ็กเกจที่จำเป็น
mkdir diorama-project && cd diorama-project
npm init -y
npm install hyperframes three gsap

# 2. คัดลอกไฟล์ vendor สำหรับโหลดใน HTML แบบ Offline 100% (ใช้ได้ทั้ง macOS & Windows)
node -e "
const fs = require('fs');
for (const d of ['assets/vendor', 'src/engine', 'src/characters', 'src/overlay', 'out']) {
  fs.mkdirSync(d, { recursive: true });
}
fs.copyFileSync('node_modules/three/build/three.module.min.js', 'assets/vendor/three.module.min.js');
fs.copyFileSync('node_modules/gsap/dist/gsap.min.js', 'assets/vendor/gsap.min.js');
console.log('Vendor assets ready!');
"
```

### สิ่งที่ลูกค้าต้องมีในเครื่อง (ฟรีทั้งหมด)
- **Node.js 18+** (สำหรับ `hyperframes`, `three`, `gsap`)
- **FFmpeg + Python 3** (สำหรับรวมเสียงและสังเคราะห์ BGM/Foley อัตโนมัติ)
- **เสียงพากย์:** เลือกได้ 2 แบบ — ใช้ฟรี 0 เครดิตด้วย `edge-tts` (`pip install edge-tts`) หรือใช้ ElevenLabs (`eleven_v3`) + ใช้ `whisper-cli` (ถ้ามี) หรือคำนวณสัดส่วนเวลาคำอัตโนมัติ

---

## 2. โค้ดแกนหลักครบทุกไฟล์ (100% Runnable & Customizable!)

### 2.1 `index.html` (HyperFrames Contract + Google Fonts Noto Sans Thai)

```html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>Diorama 2.5D Cinema 60fps</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@700;900&display=swap" rel="stylesheet" />
    <script src="assets/vendor/gsap.min.js"></script>
    <script type="importmap">
      { "imports": { "three": "./assets/vendor/three.module.min.js" } }
    </script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body, #root {
        width: 1080px; height: 1920px; overflow: hidden; background: #261812;
        font-family: "Noto Sans Thai", system-ui, sans-serif;
      }
      .layer-canvas { position: absolute; inset: 0; width: 1080px; height: 1920px; display: block; }
      #gl-canvas { z-index: 1; }
      #hud-canvas { z-index: 2; pointer-events: none; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="root" data-width="1080" data-height="1920" data-fps="60" data-duration="36.0">
      <div id="main-stage" class="clip" data-start="0" data-duration="36.0" data-track-index="0" data-track-kind="graphics" style="position:absolute;inset:0;width:1080px;height:1920px;">
        <canvas id="gl-canvas" class="layer-canvas" width="1080" height="1920"></canvas>
        <canvas id="hud-canvas" class="layer-canvas" width="1080" height="1920"></canvas>
      </div>
    </div>
    <script type="module">
      import { DioramaWorld } from "./src/engine/worldStage.js";
      import { applyCameraStage } from "./src/engine/cameraRig.js";
      import { LivingCharacter3D } from "./src/characters/LivingCharacter3D.js";
      import { HudOverlay } from "./src/overlay/hudOverlay.js";
      import { STAGES, CAPTIONS, TOTAL_DURATION, LEAD_WARDROBE, sampleCharacterRig } from "./src/timeline.js";

      const world = new DioramaWorld(document.getElementById("gl-canvas"));
      const hud = new HudOverlay(document.getElementById("hud-canvas"), CAPTIONS);
      const lead = new LivingCharacter3D(world.scene, LEAD_WARDROBE);

      function getStageAt(t) {
        for (const s of STAGES) if (t >= s.start && t < s.end) return s;
        return STAGES[STAGES.length - 1];
      }
      function renderAt(t) {
        const ct = Math.max(0, Math.min(TOTAL_DURATION - 0.001, t));
        const st = getStageAt(ct);
        world.updateWorld(ct);
        const { focusDist, whipAmt, whipDir } = applyCameraStage(world.camera, st, ct - st.start, ct);
        world.camera.updateMatrixWorld(true);
        lead.update(ct, sampleCharacterRig(ct));
        lead.setTint(world.charTint);
        lead.faceCamera(world.camera);
        world.render({ focusDist, aperture: st.aperture ?? 7.5, maxBlur: st.maxBlur ?? 15.0, whipAmt, whipDir });
        hud.render(ct);
      }

      window.__timelines = window.__timelines || {};
      const state = { t: 0 };
      const tl = gsap.timeline({ paused: true });
      tl.to(state, { t: TOTAL_DURATION, duration: TOTAL_DURATION, ease: "none", onUpdate: () => renderAt(state.t) });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => renderAt(0));
      else renderAt(0);
      window.__timelines["root"] = tl;
      window.__renderAt = renderAt;
    </script>
  </body>
</html>
```

---

### 2.2 `src/characters/LivingCharacter3D.js` (ตัวละคร 2D-in-3D ฉบับเต็ม ปรับเสื้อผ้า/หมวก/ผม/พร็อพถือได้ทุกอาชีพ!)

> **ปรับแต่งได้ทันทีผ่าน `wardrobe` object:** แค่เปลี่ยน `hat` (`"cap" | "beanie" | "felt" | "chef" | "none"`), `hairStyle` (`"sideFlaps" | "bob" | "spiky"`), `hairColor`, `shirtColor`, `outfitStyle` (`"apron" | "jacket" | "suit" | "overalls" | "sweater"`), `outfitColor`, `accentColor`, `sleeveColor`, `pantsColor`, `mustache` (`false` / `true`) ก็เปลี่ยนอาชีพและคาแรกเตอร์ได้ไม่จำกัด โดยยังคงความน่ารัก สัดส่วน แขนยาง Rubber-Hose ไร้รอยต่อหัวไหล่ และสีหน้า 100% เหมือนต้นฉบับ!

```javascript
import * as THREE from "three";

const CW = 896, CH = 1024, CX = CW / 2, INK = "#2B2832";

function makeContactShadowTex() {
  const c = document.createElement("canvas"); c.width = 256; c.height = 256;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(128, 128, 14, 128, 128, 118);
  g.addColorStop(0.0, "rgba(26,16,10,0.56)"); g.addColorStop(0.55, "rgba(26,16,10,0.25)"); g.addColorStop(1.0, "rgba(26,16,10,0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const CONTACT_SHADOW_TEX = makeContactShadowTex();

function solve2BoneIK(sx, sy, tx, ty, L1, L2, bendDir = 1) {
  const dx = tx - sx, dy = ty - sy, rawDist = Math.hypot(dx, dy);
  const dist = Math.max(18, Math.min(L1 + L2 - 2, rawDist));
  const a = Math.atan2(dy, dx);
  const cosA = Math.max(-1, Math.min(1, (L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist)));
  const eA = a + bendDir * Math.acos(cosA);
  const ex = sx + Math.cos(eA) * L1, ey = sy + Math.sin(eA) * L1;
  const hx = sx + (dx / Math.max(1, rawDist)) * dist, hy = sy + (dy / Math.max(1, rawDist)) * dist;
  return { ex, ey, hx, hy, wristAngle: Math.atan2(hy - ey, hx - ex) };
}

// Disney 12 Principles: Anticipation (-0.065s crouch) -> OutBack Elastic Squash & Stretch
function computeDisneySquash(t, beatTimes = []) {
  let sx = 1.0, sy = 1.0;
  for (const bt of beatTimes) {
    const dt = t - bt;
    if (dt >= -0.065 && dt < 0.0) {
      const k = 1.0 - Math.abs(dt / 0.065); sx = 1.0 + 0.055 * k; sy = 1.0 - 0.055 * k; break;
    } else if (dt >= 0.0 && dt < 0.30) {
      if (dt < 0.055) { const k = dt / 0.055; sx = 1.0 + 0.14 * k; sy = 1.0 - 0.14 * k; }
      else { const u = (dt - 0.055) / 0.245; const sp = Math.exp(-u * 4.8) * Math.cos(u * Math.PI * 2.1); sx = 1.0 + 0.14 * sp; sy = 1.0 - 0.14 * sp; }
      break;
    }
  }
  return { sx, sy };
}

export function drawCartoonHand(ctx, hx, hy, ang, shape = "openPalm", sideSign = 1) {
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang);
  ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = INK; ctx.lineWidth = 5.6; ctx.lineJoin = "round"; ctx.lineCap = "round";
  if (shape === "point") {
    ctx.beginPath(); ctx.ellipse(-2, 2, 16, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(7, -7, 29, 12, 6); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(1, -14 * sideSign, 10, 5.5, -0.45 * sideSign, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (shape === "thumbsUp") {
    ctx.rotate(-ang);
    ctx.beginPath(); ctx.roundRect(-15, -11, 30, 26, 10); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-5, -36, 13, 27, 6.5); ctx.fill(); ctx.stroke();
  } else if (shape === "grip" || shape === "fist") {
    ctx.beginPath(); ctx.roundRect(-15, -14, 30, 28, 11); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 4.2; ctx.beginPath(); ctx.moveTo(-6, -3); ctx.lineTo(9, -3); ctx.moveTo(-6, 5); ctx.lineTo(9, 5); ctx.stroke();
  } else {
    for (const [fx, fy, fa, rx, ry] of [[15,-11,-0.38,12,5],[20,-2,-0.05,13,5],[17,7,0.28,12,4.8],[4,-16*sideSign,-0.82*sideSign,10,4.8]]) {
      ctx.save(); ctx.translate(fx, fy); ctx.rotate(fa);
      ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
    }
    ctx.beginPath(); ctx.ellipse(-1, 0, 15, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.ellipse(3, -1, 13, 11, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawRubberHoseArm(ctx, sx, sy, cx, cy, hx, hy, sleeveMain, cuffCol) {
  ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.strokeStyle = INK; ctx.lineWidth = 25; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(cx, cy, hx, hy); ctx.stroke();
  ctx.strokeStyle = sleeveMain; ctx.lineWidth = 15.5; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(cx, cy, hx, hy); ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.lineWidth = 4.2; ctx.beginPath(); ctx.moveTo(sx - 2, sy - 2); ctx.quadraticCurveTo(cx - 2, cy - 2, hx - 2, hy - 2); ctx.stroke();
  const ang = Math.atan2(hy - cy, hx - cx);
  ctx.translate(hx - Math.cos(ang) * 8, hy - Math.sin(ang) * 8); ctx.rotate(ang);
  ctx.fillStyle = cuffCol; ctx.strokeStyle = INK; ctx.lineWidth = 4.5;
  ctx.beginPath(); ctx.roundRect(-6, -11.5, 11, 23, 4.5); ctx.fill(); ctx.stroke();
  ctx.restore();
}

function drawBoot(ctx, fx, fy, dir, colLight = "#7C5238", colDark = "#3D2518") {
  ctx.save(); ctx.translate(fx, fy); ctx.scale(dir >= 0 ? 1 : -1, 1);
  const bg = ctx.createLinearGradient(-16, -12, 28, 14);
  bg.addColorStop(0, colLight); bg.addColorStop(1, colDark);
  ctx.fillStyle = bg; ctx.strokeStyle = INK; ctx.lineWidth = 6.2;
  ctx.beginPath();
  ctx.moveTo(-16, -11); ctx.lineTo(8, -11); ctx.quadraticCurveTo(22, -6, 30, 4);
  ctx.quadraticCurveTo(32, 13, 22, 14); ctx.lineTo(-14, 14); ctx.quadraticCurveTo(-19, 13, -18, 4); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "rgba(255,220,185,0.24)"; ctx.beginPath(); ctx.ellipse(9, -3, 11, 4.5, 0.22, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#261710"; ctx.beginPath(); ctx.roundRect(-16, 8, 45, 6, 3); ctx.fill();
  ctx.restore();
}

function drawHeadwear(ctx, fcX, yOff, w) {
  if (!w.hat || w.hat === "none") return;
  ctx.save(); ctx.translate(fcX * 0.24, yOff);
  if (w.hat === "cap") {
    ctx.fillStyle = "#26201D"; ctx.strokeStyle = INK; ctx.lineWidth = 6.5;
    ctx.beginPath(); ctx.ellipse(fcX * 0.45, -36, 112, 22, 0, -0.05, Math.PI + 0.05); ctx.fill(); ctx.stroke();
    const g = ctx.createLinearGradient(-115, -130, 115, -45);
    g.addColorStop(0, w.hatLight || "#5C504A"); g.addColorStop(0.55, w.hatColor || "#3E3531"); g.addColorStop(1, w.hatDark || "#241E1C");
    ctx.fillStyle = g; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(-104, -50); ctx.quadraticCurveTo(-116, -98, -82, -118); ctx.quadraticCurveTo(0, -142, 82, -118);
    ctx.quadraticCurveTo(116, -98, 104, -50); ctx.quadraticCurveTo(0, -32, -104, -50); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = w.accentColor || "#C47E3E"; ctx.lineWidth = 5.5;
    ctx.beginPath(); ctx.moveTo(-103, -50); ctx.lineTo(-105, -69); ctx.quadraticCurveTo(0, -52, 105, -69); ctx.lineTo(103, -50); ctx.quadraticCurveTo(0, -33, -103, -50); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F5D061"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(fcX * 0.52, -56, 11.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (w.hat === "beanie") {
    const g = ctx.createLinearGradient(-95, -125, 95, -35);
    g.addColorStop(0, w.hatLight || "#E5AE54"); g.addColorStop(0.6, w.hatColor || "#C88C32"); g.addColorStop(1, w.hatDark || "#8F5F1A");
    ctx.fillStyle = g; ctx.strokeStyle = INK; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(-98, -44); ctx.quadraticCurveTo(-102, -124, 0, -130); ctx.quadraticCurveTo(102, -124, 98, -44); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-106, -58, 212, 30, 14); ctx.fill(); ctx.stroke();
  } else if (w.hat === "felt") {
    const g = ctx.createLinearGradient(-130, -110, 130, -30);
    g.addColorStop(0, w.hatLight || "#C9A57C"); g.addColorStop(0.55, w.hatColor || "#A88157"); g.addColorStop(1, w.hatDark || "#785836");
    ctx.fillStyle = g; ctx.strokeStyle = INK; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(-126, -54); ctx.quadraticCurveTo(0, -24, 126, -54); ctx.quadraticCurveTo(132, -40, 112, -33);
    ctx.quadraticCurveTo(0, -10, -112, -33); ctx.quadraticCurveTo(-132, -40, -126, -54); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-84, -44); ctx.quadraticCurveTo(-82, -112, 0, -116); ctx.quadraticCurveTo(82, -112, 84, -44); ctx.quadraticCurveTo(0, -28, -84, -44); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (w.hat === "chef") {
    ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = INK; ctx.lineWidth = 6.5;
    ctx.beginPath(); ctx.arc(-44, -106, 44, 0, Math.PI * 2); ctx.arc(0, -122, 50, 0, Math.PI * 2); ctx.arc(44, -106, 44, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-84, -84, 168, 44, 10); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

export class LivingCharacter3D {
  constructor(scene, wardrobe = {}) {
    this.w = {
      hat: "cap", hatColor: "#3E3531", hatLight: "#5C504A", hatDark: "#241E1C",
      hairStyle: "sideFlaps", hairColor: "#694326",
      outfitStyle: "apron", // "apron" | "jacket" | "suit" | "overalls" | "sweater"
      shirtColor: "#F5EDE0", outfitColor: "#386346", outfitLight: "#4E825E", outfitDark: "#1B3323",
      accentColor: "#A45E2B", sleeveColor: "#F6EFE4", cuffColor: "#D9C3A3",
      pantsColor: "#263345", pantsHighlight: "#4D6380",
      mustache: false,
      drawHeldProp: null, // Optional custom callback: (ctx, hx, hy, heldId, t) => void
      ...wardrobe,
    };
    this.canvas = document.createElement("canvas"); this.canvas.width = CW; this.canvas.height = CH;
    this.ctx = this.canvas.getContext("2d");
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.minFilter = THREE.LinearFilter; this.texture.magFilter = THREE.LinearFilter;

    this.material = new THREE.MeshStandardMaterial({
      map: this.texture, transparent: true, alphaTest: 0.10, roughness: 0.85,
      emissive: new THREE.Color(0xffffff), emissiveMap: this.texture, emissiveIntensity: 0.72, side: THREE.DoubleSide,
    });
    this.backingMat = new THREE.MeshStandardMaterial({
      map: this.texture, color: 0xd8dce8, transparent: true, alphaTest: 0.12, roughness: 0.95, side: THREE.DoubleSide,
    });

    const planeH = 2.86, planeW = planeH * (CW / CH);
    this.planeH = planeH;
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(planeW, planeH), this.material);
    this.mesh.castShadow = true; this.mesh.receiveShadow = true;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.texture, alphaTest: 0.45 });
    this.mesh.position.y = planeH * 0.5;

    this.backLayer = new THREE.Mesh(new THREE.PlaneGeometry(planeW * 1.006, planeH * 1.003), this.backingMat);
    this.backLayer.position.set(0, planeH * 0.5, -0.020);

    this.contactShadow = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 0.50), new THREE.MeshBasicMaterial({ map: CONTACT_SHADOW_TEX, transparent: true, depthWrite: false, opacity: 0.85 }));
    this.contactShadow.rotation.x = -Math.PI / 2; this.contactShadow.position.y = 0.015;

    this.group = new THREE.Group();
    this.group.add(this.contactShadow, this.backLayer, this.mesh);
    scene.add(this.group);
  }

  setVisible(v) { this.group.visible = v; }
  setTint(col) { this.material.color.copy(col); }
  faceCamera(cam) {
    if (!this.group.visible) return;
    this.group.rotation.y = Math.atan2(cam.position.x - this.group.position.x, cam.position.z - this.group.position.z) * 0.85;
  }

  update(t, rig = {}) {
    const {
      x = 0, y = 0, z = 0, scale = 1, visible = true,
      headTurn = 0.15, headTilt = 0, torsoLean = 0, walkAmt = 0,
      lHand = [-150, 650], lHandShape = "openPalm", lBend = -1,
      rHand = [150, 650],  rHandShape = "openPalm", rBend = 1,
      eyeX = 0, eyeY = 0, lidTop = 0, browL = 0, browR = 0,
      mouth = "smile", speaking = false, shudder = false,
      sparkle = false, bitterVfx = false, aromaVfx = false, curiousVfx = false,
      heldLeft = "none", heldRight = "none", beatTimes = [],
    } = rig;

    this.group.visible = visible;
    if (!visible) return;
    const breathe = Math.sin(t * Math.PI) * 5.2;
    const talkNod = speaking ? Math.sin(t * 11.2) * 0.044 : Math.sin(t * 2.2) * 0.015;
    const blinkAmt = (t % 2.9 > 2.80 && t % 2.9 < 2.87) ? 1.0 : 0.0;
    const { sx, sy } = computeDisneySquash(t, beatTimes);
    const shudderX = shudder ? Math.sin(t * 72) * 0.046 : 0;
    const shudderTilt = shudder ? Math.sin(t * 62) * 0.090 : 0;
    const walkBob = walkAmt > 0.01 ? Math.abs(Math.sin(t * 10.5)) * 0.055 * walkAmt : 0;

    this.group.position.set(x + shudderX, y + walkBob, z);
    this.contactShadow.position.y = 0.015 - walkBob;
    this.contactShadow.scale.setScalar(1.0 - walkBob * 2.2);
    this.group.scale.set(scale * sx, scale * sy, scale);

    this._draw({ t, headTurn, headTilt: headTilt + talkNod + shudderTilt, torsoLean, walkAmt, lHand, lHandShape, lBend, rHand, rHandShape, rBend, eyeX, eyeY, lidTop: Math.max(lidTop, blinkAmt), browL, browR, mouth, speaking, sparkle, bitterVfx, aromaVfx, curiousVfx, heldLeft, heldRight, breathe });
    this.texture.needsUpdate = true;
  }

  _draw(p) {
    const ctx = this.ctx, w = this.w;
    ctx.clearRect(0, 0, CW, CH); ctx.lineCap = "round"; ctx.lineJoin = "round";
    const dir = p.headTurn >= 0 ? 1 : -1, absT = Math.min(1, Math.abs(p.headTurn));
    const leanPx = p.torsoLean * 30, hipX = CX, hipY = 736 + p.breathe * 0.35;
    const shX = CX + leanPx, shY = 508 + p.breathe, headX = shX + leanPx * 0.22, headY = 398 + p.breathe * 1.1;

    // 1. Tall Slender Rubber-Hose Legs + 3D Shaded Boots
    const stride = Math.sin(p.t * 10.5) * 44 * p.walkAmt;
    const liftL = Math.max(0, Math.sin(p.t * 10.5)) * 22 * p.walkAmt;
    const liftR = Math.max(0, -Math.sin(p.t * 10.5)) * 22 * p.walkAmt;
    for (const [hx, fx, fy, bow] of [[hipX - 32, hipX - 34 - stride, 966 - liftL, -8], [hipX + 32, hipX + 34 + stride, 966 - liftR, 8]]) {
      const kx = (hx + fx) * 0.5 + bow + dir * 12 * (0.35 + p.walkAmt * 0.65), ky = (hipY + fy) * 0.5;
      ctx.strokeStyle = INK; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(hx, hipY - 8); ctx.quadraticCurveTo(kx, ky, fx, fy); ctx.stroke();
      ctx.strokeStyle = w.pantsColor; ctx.lineWidth = 17.5; ctx.beginPath(); ctx.moveTo(hx, hipY - 8); ctx.quadraticCurveTo(kx, ky, fx, fy); ctx.stroke();
      ctx.strokeStyle = w.pantsHighlight; ctx.lineWidth = 4.2; ctx.beginPath(); ctx.moveTo(hx - 2, hipY - 4); ctx.quadraticCurveTo(kx - 2, ky, fx - 2, fy - 4); ctx.stroke();
      drawBoot(ctx, fx, fy + 4, dir);
    }

    // 2. Seamless Back-Layered Rubber-Hose Arms (drawn behind torso when not holding prop!)
    const shL = [shX - 50, shY + 24], shR = [shX + 50, shY + 24];
    const ikL = solve2BoneIK(shL[0], shL[1], CX + p.lHand[0], p.lHand[1], 108, 102, p.lBend);
    const ikR = solve2BoneIK(shR[0], shR[1], CX + p.rHand[0], p.rHand[1], 108, 102, p.rBend);
    const drawArmUnit = (sh, ik, shape, held, side) => {
      drawRubberHoseArm(ctx, sh[0], sh[1], ik.ex, ik.ey, ik.hx, ik.hy, w.sleeveColor, w.cuffColor);
      if (held && held !== "none" && typeof w.drawHeldProp === "function") w.drawHeldProp(ctx, ik.hx + side * 8, ik.hy - 8, held, p.t);
      drawCartoonHand(ctx, ik.hx, ik.hy, ik.wristAngle, shape, side);
    };
    const lInFront = p.heldLeft && p.heldLeft !== "none", rInFront = p.heldRight && p.heldRight !== "none";
    if (!lInFront) drawArmUnit(shL, ikL, p.lHandShape, p.heldLeft, -1);
    if (!rInFront) drawArmUnit(shR, ikR, p.rHandShape, p.heldRight, 1);

    // 3. Bell-Bean Shaded Torso (Adapts to apron / jacket / suit / overalls / sweater!)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(shX - 54, shY + 6); ctx.quadraticCurveTo(shX, shY - 20, shX + 54, shY + 6);
    ctx.quadraticCurveTo(shX + 92, (shY + hipY) * 0.56, hipX + 86, hipY - 10);
    ctx.quadraticCurveTo(hipX + 84, hipY + 18, hipX + 50, hipY + 22); ctx.lineTo(hipX - 50, hipY + 22);
    ctx.quadraticCurveTo(hipX - 84, hipY + 18, hipX - 86, hipY - 10);
    ctx.quadraticCurveTo(shX - 92, (shY + hipY) * 0.56, shX - 54, shY + 6); ctx.closePath();

    const baseG = ctx.createLinearGradient(shX - 90, shY, shX + 90, hipY);
    if (w.outfitStyle === "apron" || w.outfitStyle === "overalls") {
      baseG.addColorStop(0, "#FFFDF9"); baseG.addColorStop(0.6, w.shirtColor); baseG.addColorStop(1, "#D8C6AE");
    } else {
      baseG.addColorStop(0, w.outfitLight); baseG.addColorStop(0.55, w.outfitColor); baseG.addColorStop(1, w.outfitDark);
    }
    ctx.fillStyle = baseG; ctx.fill();

    ctx.save(); ctx.clip();
    const cs = p.headTurn * 22, midX = (shX + hipX) * 0.5 + cs;
    // V-Collar
    ctx.strokeStyle = INK; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(shX + cs * 0.8 - 22, shY - 8); ctx.lineTo(shX + cs * 0.8, shY + 26); ctx.lineTo(shX + cs * 0.8 + 22, shY - 8); ctx.stroke();

    if (w.outfitStyle === "apron" || w.outfitStyle === "overalls") {
      const ovG = ctx.createLinearGradient(shX - 95, shY + 30, shX + 95, hipY);
      ovG.addColorStop(0, w.outfitLight); ovG.addColorStop(0.55, w.outfitColor); ovG.addColorStop(1, w.outfitDark);
      ctx.fillStyle = ovG; ctx.strokeStyle = INK; ctx.lineWidth = 5.2;
      ctx.beginPath(); ctx.moveTo(shX - 46 + cs * 0.4, shY + 34); ctx.lineTo(shX + 46 + cs * 0.4, shY + 34);
      ctx.lineTo(hipX + 96, hipY - 30); ctx.lineTo(hipX + 96, hipY + 32); ctx.lineTo(hipX - 96, hipY + 32); ctx.lineTo(hipX - 96, hipY - 30); ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Straps + Pocket + Belt
      ctx.fillStyle = w.accentColor; ctx.lineWidth = 4;
      for (const sgn of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(shX + sgn * 40 + cs * 0.4, shY + 38); ctx.lineTo(shX + sgn * 24 + cs * 0.5, shY - 12);
        ctx.lineTo(shX + sgn * 38 + cs * 0.5, shY - 12); ctx.lineTo(shX + sgn * 54 + cs * 0.4, shY + 38); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = w.outfitDark; ctx.beginPath(); ctx.roundRect(midX - 42, shY + 104, 84, 54, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = w.accentColor; ctx.fillRect(hipX - 102, hipY - 30, 204, 20); ctx.strokeRect(hipX - 102, hipY - 30, 204, 20);
      ctx.fillStyle = "#F0C848"; ctx.beginPath(); ctx.roundRect(midX - 12, hipY - 33, 24, 26, 4); ctx.fill(); ctx.stroke();
    } else if (w.outfitStyle === "suit") {
      // Crisp shirt V + necktie
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.moveTo(shX + cs * 0.8 - 26, shY - 8); ctx.lineTo(midX, shY + 68); ctx.lineTo(shX + cs * 0.8 + 26, shY - 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = w.accentColor; ctx.beginPath(); ctx.moveTo(midX - 8, shY + 14); ctx.lineTo(midX + 8, shY + 14); ctx.lineTo(midX + 12, shY + 95); ctx.lineTo(midX, shY + 114); ctx.lineTo(midX - 12, shY + 95); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (w.outfitStyle === "jacket") {
      // Cross-strap + belt + brass buckle
      ctx.fillStyle = w.accentColor; ctx.strokeStyle = INK; ctx.lineWidth = 4.6;
      ctx.beginPath(); ctx.moveTo(shX - 50, shY + 4); ctx.lineTo(shX - 28, shY - 6); ctx.lineTo(hipX + 78, hipY - 34); ctx.lineTo(hipX + 58, hipY - 14); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7F4119"; ctx.fillRect(hipX - 102, hipY - 26, 204, 22); ctx.strokeRect(hipX - 102, hipY - 26, 204, 22);
      ctx.fillStyle = "#F0C848"; ctx.beginPath(); ctx.roundRect(midX - 13, hipY - 29, 26, 28, 4); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    ctx.lineWidth = 7.0; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();

    // 4. Pure-White Shaded Round Head + Hair + Expressions + Headwear
    ctx.save(); ctx.translate(headX, headY); ctx.rotate(p.headTilt);
    const rx = 112, ry = 104;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    const hg = ctx.createRadialGradient(-28, -32, 16, 12, 14, 152);
    hg.addColorStop(0, "#FFFFFF"); hg.addColorStop(0.68, p.bitterVfx ? "#F2FCE2" : "#FDFDFE");
    hg.addColorStop(0.90, p.bitterVfx ? "#D8B4FE" : "#E3E6F0"); hg.addColorStop(1, p.bitterVfx ? "#C084FC" : "#C9CEDE");
    ctx.fillStyle = hg; ctx.fill();

    // Hair (clipped inside head circle)
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, rx - 3, ry - 3, 0, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = w.hairColor; ctx.strokeStyle = INK; ctx.lineWidth = 6.2;
    ctx.beginPath();
    if (absT > 0.28) {
      ctx.moveTo(-dir * 130, -120); ctx.lineTo(dir * 130, -120); ctx.lineTo(dir * 130, -40);
      ctx.lineTo(-dir * 16, -40); ctx.quadraticCurveTo(-dir * 12, -2, -dir * 38, 12); ctx.lineTo(-dir * 130, 6);
    } else {
      ctx.moveTo(-130, -120); ctx.lineTo(130, -120); ctx.lineTo(130, 4);
      ctx.quadraticCurveTo(86, 8, 72, -32); ctx.lineTo(-72, -32); ctx.quadraticCurveTo(-86, 8, -130, 4);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.lineWidth = 7.0; ctx.strokeStyle = INK; ctx.stroke();

    const fcX = p.headTurn * 38, eyeSep = 34 * (1 - absT * 0.20), eL = fcX - eyeSep, eR = fcX + eyeSep, ey = -4;
    // Eyes
    if (p.mouth === "bitter") {
      ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = INK; ctx.lineWidth = 6.2;
      for (const ex of [eL, eR]) {
        ctx.beginPath(); ctx.ellipse(ex, ey, 20, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(ex + p.eyeX * 5, ey + 2, 6, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#FFFFFF";
      }
      ctx.lineWidth = 7.2; ctx.beginPath(); ctx.moveTo(eL - 20, ey - 16); ctx.lineTo(eL + 16, ey - 5); ctx.moveTo(eR + 20, ey - 16); ctx.lineTo(eR - 16, ey - 5); ctx.stroke();
    } else if (p.mouth === "dreamy" || p.lidTop > 0.88) {
      ctx.strokeStyle = INK; ctx.lineWidth = 7.8; ctx.beginPath();
      ctx.moveTo(eL - 17, ey + 4); ctx.quadraticCurveTo(eL, ey - 16, eL + 17, ey + 4);
      ctx.moveTo(eR - 17, ey + 4); ctx.quadraticCurveTo(eR, ey - 16, eR + 17, ey + 4); ctx.stroke();
    } else {
      for (const [idx, ex] of [[0, eL], [1, eR]]) {
        const fs = (idx === 1 && dir > 0) || (idx === 0 && dir < 0) ? (1 - absT * 0.14) : 1.0;
        const wide = p.mouth === "amazed" || p.curiousVfx, erx = (wide ? 22 : 20) * fs, ery = wide ? 22 : 16;
        ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = INK; ctx.lineWidth = 6.0;
        ctx.beginPath(); ctx.ellipse(ex, ey, erx, ery, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(ex + (p.eyeX * 7 + p.headTurn * 3) * fs, ey + p.eyeY * 5 + (wide ? 0 : 2), wide ? 7.5 : 6.0, 0, Math.PI * 2); ctx.fill();
        const lid = wide ? p.lidTop : Math.max(0.32, p.lidTop);
        if (lid > 0.04) {
          const drop = ery * 2 * lid;
          ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, erx + 2, ery + 2, 0, 0, Math.PI * 2); ctx.clip();
          ctx.fillStyle = "#FFFFFF"; ctx.fillRect(ex - erx - 4, ey - ery - 4, (erx + 4) * 2, drop + 2);
          ctx.strokeStyle = INK; ctx.lineWidth = 5.5; ctx.beginPath(); ctx.moveTo(ex - erx - 4, ey - ery + drop); ctx.lineTo(ex + erx + 4, ey - ery + drop); ctx.stroke(); ctx.restore();
        }
      }
      ctx.strokeStyle = INK; ctx.lineWidth = 7.0; ctx.beginPath();
      ctx.moveTo(eL - 16, ey - 25 - p.browL * 8); ctx.quadraticCurveTo(eL, ey - 30 - p.browL * 10, eL + 14, ey - 25 - p.browL * 3);
      ctx.moveTo(eR - 14, ey - 25 - p.browR * 3); ctx.quadraticCurveTo(eR, ey - 30 - p.browR * 10, eR + 16, ey - 25 - p.browR * 8); ctx.stroke();
    }

    // Mouth (Gritted Teeth / Sip / Amazed / Dreamy / Lip-Sync / Smile)
    const my = 38, talkCycle = p.speaking ? Math.floor(p.t * 11.0) % 4 : -1;
    ctx.strokeStyle = INK; ctx.lineWidth = 6.5;
    if (p.mouth === "bitter") {
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.roundRect(fcX - 30, my - 10, 60, 34, 14); ctx.fill(); ctx.stroke();
      ctx.lineWidth = 4.2; ctx.beginPath();
      ctx.moveTo(fcX - 28, my + 7); ctx.lineTo(fcX + 28, my + 7);
      for (const gx of [-14, 0, 14]) { ctx.moveTo(fcX + gx, my - 9); ctx.lineTo(fcX + gx, my + 23); }
      ctx.stroke();
    } else if (p.mouth === "dreamy") {
      ctx.fillStyle = "#2C242B"; ctx.beginPath(); ctx.moveTo(fcX - 28, my - 2); ctx.quadraticCurveTo(fcX, my + 34, fcX + 28, my - 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E87B7B"; ctx.beginPath(); ctx.ellipse(fcX, my + 14, 12, 6, 0, 0, Math.PI * 2); ctx.fill();
    } else if (p.mouth === "amazed" || p.mouth === "sip") {
      ctx.fillStyle = "#2E191B"; ctx.beginPath(); ctx.ellipse(fcX, my + 6, p.mouth === "sip" ? 10 : 18, p.mouth === "sip" ? 11 : 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (talkCycle > 0) {
      ctx.fillStyle = talkCycle === 3 ? "#FFFFFF" : "#2C242B";
      ctx.beginPath();
      if (talkCycle === 3) ctx.roundRect(fcX - 22, my - 2, 44, 16, 8);
      else ctx.ellipse(fcX, my + 6, talkCycle === 1 ? 20 : 12, 14, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(fcX - 22, my + 4); ctx.quadraticCurveTo(fcX, my + 18, fcX + 22, my + 4); ctx.stroke();
    }

    drawHeadwear(ctx, fcX, p.mouth === "bitter" ? 4 : -14, w);
    ctx.restore();

    // 5. Front-layered arms (only when holding prop!)
    if (lInFront) { drawArmUnit(shL, ikL, p.lHandShape, p.heldLeft, -1); ctx.fillStyle = w.sleeveColor; ctx.beginPath(); ctx.arc(shL[0], shL[1], 8.5, 0, Math.PI * 2); ctx.fill(); }
    if (rInFront) { drawArmUnit(shR, ikR, p.rHandShape, p.heldRight, 1); ctx.fillStyle = w.sleeveColor; ctx.beginPath(); ctx.arc(shR[0], shR[1], 8.5, 0, Math.PI * 2); ctx.fill(); }
  }
}
```

---

### 2.3 `src/engine/worldBase.js` (ตัวช่วยสร้างฉาก 3D PBR + คัตเอาต์พร็อพ 2D-in-3D + ปาดหน้าเลนส์ 3D สำหรับทุกสถานที่!)

ใช้ตัวช่วยนี้สร้างฉากได้ทุกสถานที่ (ร้านกาแฟ, ออฟฟิศ, ห้องครัว, คลินิก, กลางแจ้ง, ถนนเมืองไทย) โดยไม่ต้องโหลด HDRI หรือโมเดลภายนอก:

```javascript
import * as THREE from "three";

export function makeTex(w, h, fn, rx = 1, ry = 1) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  fn(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry); t.anisotropy = 8; return t;
}

export function buildProceduralIBL(renderer, skyHex = 0xfff0d8, groundHex = 0x8a5b3c) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const env = new THREE.Scene(); env.background = new THREE.Color(skyHex);
  env.add(new THREE.HemisphereLight(skyHex, groundHex, 2.6));
  const tex = pmrem.fromScene(env, 0.04).texture;
  pmrem.dispose(); return tex;
}

// สร้างคัตเอาต์พร็อพ/ถุงสินค้า/ป้ายเปรียบเทียบ 2D-in-3D ลายเส้นเดียวกับตัวละคร + ความหนากระดาษ 3D + เงาจริง!
export function makeCutoutStandee(wPx, hPx, worldW, worldH, drawFn) {
  const cv = document.createElement("canvas"); cv.width = wPx; cv.height = hPx;
  drawFn(cv.getContext("2d"), wPx, hPx);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter;
  const mat = new THREE.MeshStandardMaterial({
    map: tex, transparent: true, alphaTest: 0.08, roughness: 0.85,
    emissive: new THREE.Color(0xffffff), emissiveMap: tex, emissiveIntensity: 0.74, side: THREE.DoubleSide,
  });
  const backMat = new THREE.MeshStandardMaterial({ map: tex, color: 0xd8d2c8, transparent: true, alphaTest: 0.12, roughness: 0.96, side: THREE.DoubleSide });
  const grp = new THREE.Group();
  const front = new THREE.Mesh(new THREE.PlaneGeometry(worldW, worldH), mat);
  front.position.y = worldH * 0.5; front.castShadow = true;
  front.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.45 });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(worldW * 1.008, worldH * 1.005), backMat);
  back.position.set(0, worldH * 0.5, -0.022);
  grp.add(back, front); return grp;
}

// สร้างระบบ Passing-Lens 3D Foreground Occlusion Wipe (เสาไม้/กิ่งไม้เบลอปาดหน้าเลนส์ 0.28 วิ ตรงจุดเปลี่ยนซีน)
export function attachOcclusionWipes(camera) {
  const wipeGroup = new THREE.Group();
  const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.38, 2.2, 0.16), new THREE.MeshStandardMaterial({ color: 0x5c381e, roughness: 0.72 }));
  pillar.position.set(1.6, 0, -0.82);
  const branch = new THREE.Group();
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x265c36, roughness: 0.75, flatShading: true });
  for (let i = 0; i < 7; i++) {
    const lf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.16 + (i % 2) * 0.04, 0), leafMat);
    lf.position.set((i - 3) * 0.13, Math.sin(i * 1.4) * 0.12, 0); branch.add(lf);
  }
  branch.position.set(0, -1.5, -0.82);
  wipeGroup.add(pillar, branch); wipeGroup.visible = false; camera.add(wipeGroup);
  return {
    update(t, hWipes = [], vWipes = []) {
      let active = false; pillar.visible = false; branch.visible = false;
      for (const [wt, dir] of hWipes) {
        const dt = t - (wt - 0.14);
        if (dt >= 0 && dt <= 0.28) { pillar.visible = true; pillar.position.set(dir * (-1.15 + (dt / 0.28) * 2.30), 0, -0.82); active = true; }
      }
      for (const wt of vWipes) {
        const dt = t - (wt - 0.14);
        if (dt >= 0 && dt <= 0.28) { branch.visible = true; branch.position.set(0, -1.25 + (dt / 0.28) * 2.50, -0.82); active = true; }
      }
      wipeGroup.visible = active;
    },
  };
}
```

---

### 2.4 `src/engine/dofPost.js` (16-Tap Depth-Buffer Bokeh + Whip-Pan Blur + Film Grain)

```javascript
import * as THREE from "three";

const VERT = `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const FRAG = `
  precision highp float;
  uniform sampler2D tColor, tDepth;
  uniform vec2 uResolution, uWhipDir;
  uniform float uCameraNear, uCameraFar, uFocusDist, uAperture, uMaxBlur, uWhipAmt, uWarmBoost, uTime;
  varying vec2 vUv;

  float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float linearizeDepth(float d) { float z = d * 2.0 - 1.0; return (2.0 * uCameraNear * uCameraFar) / (uCameraFar + uCameraNear - z * (uCameraFar - uCameraNear)); }

  void main() {
    vec2 texel = 1.0 / uResolution;
    vec3 col = texture2D(tColor, vUv).rgb;
    float centerDepth = linearizeDepth(texture2D(tDepth, vUv).r);
    float coc = clamp(pow(abs(centerDepth - uFocusDist) / max(0.75, uFocusDist * 0.35), 1.2) * uAperture, 0.0, uMaxBlur);

    if (coc > 0.3) {
      float wSum = 1.0; const float GA = 2.39996323;
      for (int i = 1; i <= 16; i++) {
        float fi = float(i); float r = sqrt(fi / 16.0) * coc; float th = fi * GA;
        vec2 suv = clamp(vUv + vec2(cos(th), sin(th)) * r * texel, vec2(0.001), vec2(0.999));
        float sDepth = linearizeDepth(texture2D(tDepth, suv).r);
        float sCoc = clamp(pow(abs(sDepth - uFocusDist) / max(0.75, uFocusDist * 0.35), 1.2) * uAperture, 0.0, uMaxBlur);
        float w = (sDepth < centerDepth) ? smoothstep(0.0, 2.2, sCoc) : 1.0;
        vec3 sCol = texture2D(tColor, suv).rgb;
        w *= (1.0 + smoothstep(0.75, 1.0, max(sCol.r, max(sCol.g, sCol.b))) * 0.85);
        col += sCol * w; wSum += w;
      }
      col /= wSum;
    }

    if (uWhipAmt > 0.02) {
      vec3 acc = col * 0.18; float wt = 0.18; vec2 stepUv = uWhipDir * (uWhipAmt * 42.0) * texel;
      for (int k = -6; k <= 6; k++) {
        if (k == 0) continue; float fk = float(k); float w = 1.0 - abs(fk) * 0.12;
        acc += texture2D(tColor, clamp(vUv + stepUv * (fk * 0.45), vec2(0.001), vec2(0.999))).rgb * w; wt += w;
      }
      col = mix(col, acc / wt, clamp(uWhipAmt * 1.15, 0.0, 0.94));
    }

    col *= vec3(1.03 + uWarmBoost * 0.07, 1.00 + uWarmBoost * 0.035, 0.94 - uWarmBoost * 0.025);
    col = mix(vec3(dot(col, vec3(0.299, 0.587, 0.114))), col, 1.08 + uWarmBoost * 0.07);
    col += vec3((hash12(vUv * uResolution + fract(uTime * 17.3) * 120.0) - 0.5) * 0.022);
    col *= 1.0 - smoothstep(0.45, 0.98, length((vUv - 0.5) * vec2(1.0, 1.15))) * (0.17 - uWarmBoost * 0.04);
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

export class CinemaDofComposer {
  constructor(renderer, w = 1080, h = 1920) {
    this.renderer = renderer;
    const depthTexture = new THREE.DepthTexture(w, h);
    depthTexture.type = THREE.UnsignedIntType; depthTexture.format = THREE.DepthFormat;
    this.target = new THREE.WebGLRenderTarget(w, h, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat, depthBuffer: true, depthTexture });
    this.postScene = new THREE.Scene(); this.postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.material = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, depthTest: false, depthWrite: false,
      uniforms: {
        tColor: { value: this.target.texture }, tDepth: { value: depthTexture },
        uResolution: { value: new THREE.Vector2(w, h) }, uCameraNear: { value: 0.2 }, uCameraFar: { value: 120.0 },
        uFocusDist: { value: 6.0 }, uAperture: { value: 7.5 }, uMaxBlur: { value: 15.0 },
        uWhipAmt: { value: 0.0 }, uWhipDir: { value: new THREE.Vector2(1, 0) }, uWarmBoost: { value: 0.0 }, uTime: { value: 0.0 },
      },
    });
    this.postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.material));
  }
  render(scene, camera, opts = {}) {
    this.renderer.setRenderTarget(this.target); this.renderer.clear(); this.renderer.render(scene, camera);
    const u = this.material.uniforms;
    u.uCameraNear.value = camera.near; u.uCameraFar.value = camera.far;
    u.uFocusDist.value = opts.focusDist ?? 6.0; u.uAperture.value = opts.aperture ?? 7.5; u.uMaxBlur.value = opts.maxBlur ?? 15.0;
    u.uWhipAmt.value = opts.whipAmt ?? 0.0; const wd = opts.whipDir || [1, 0]; u.uWhipDir.value.set(wd[0], wd[1]);
    u.uWarmBoost.value = opts.warmBoost ?? 0.0; u.uTime.value = opts.time ?? 0.0;
    this.renderer.setRenderTarget(null); this.renderer.render(this.postScene, this.postCam);
  }
}
```

---

### 2.5 `src/engine/cameraRig.js` (Dynamic Cinema Camera + Shake + Whip-Pan Pulses)

```javascript
import * as THREE from "three";

const _target = new THREE.Vector3(), _focus = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
function ease(u, mode = "inOut") {
  const t = Math.max(0, Math.min(1, u));
  if (mode === "linear") return t;
  if (mode === "expoOut") return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
  if (mode === "cubicOut") return 1 - Math.pow(1 - t, 3);
  if (mode === "outBack") { const c1 = 1.4, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}
function lerp(a, b, t) { return a + (b - a) * t; }

export function applyCameraStage(camera, st, localT, globalT) {
  const dur = Math.max(0.001, st.end - st.start);
  const p = ease(localT / dur, st.ease || "inOut");
  let cx = lerp(st.camFrom[0], st.camTo[0], p), cy = lerp(st.camFrom[1], st.camTo[1], p), cz = lerp(st.camFrom[2], st.camTo[2], p);
  let lx = lerp(st.lookFrom[0], st.lookTo[0], p), ly = lerp(st.lookFrom[1], st.lookTo[1], p), lz = lerp(st.lookFrom[2], st.lookTo[2], p);
  const fov = lerp(st.fovFrom ?? 35, st.fovTo ?? st.fovFrom ?? 35, p);
  if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }

  const hb = st.handheld ?? 0.55;
  cx += Math.sin(globalT * 1.55) * 0.018 * hb; cy += Math.cos(globalT * 1.20) * 0.015 * hb;

  let shakeRoll = 0;
  if (st.shake) {
    const dt = localT - st.shake.at;
    if (dt >= 0 && dt < st.shake.dur) {
      const env = Math.pow(1 - dt / st.shake.dur, 1.6), amp = (st.shake.amp ?? 0.08) * env;
      const sx = Math.sin(globalT * 74) * amp, sy = Math.cos(globalT * 88) * amp * 0.85;
      cx += sx; cy += sy; lx += sx * 0.6; ly += sy * 0.6; shakeRoll = Math.sin(globalT * 64) * 2.2 * env;
    }
  }
  camera.position.set(cx, cy, cz); _target.set(lx, ly, lz);
  const rollRad = THREE.MathUtils.degToRad(lerp(st.rollFrom ?? 0, st.rollTo ?? st.rollFrom ?? 0, p) + Math.sin(globalT * 0.9) * 0.18 * hb + shakeRoll);
  _up.set(Math.sin(rollRad), Math.cos(rollRad), 0).normalize(); camera.up.copy(_up); camera.lookAt(_target);

  const fpt = st.focusPoint || [lx, ly, lz]; _focus.set(fpt[0], fpt[1], fpt[2]);
  const focusDist = Math.max(0.8, camera.position.distanceTo(_focus));

  let whipAmt = 0, whipDir = [1, 0];
  for (const bp of (Array.isArray(st.blurPulses) ? st.blurPulses : [])) {
    const dt = localT - bp.at;
    if (dt >= 0 && dt < bp.dur) {
      const a = Math.sin((dt / bp.dur) * Math.PI) * (bp.amt ?? 0.92);
      if (a > whipAmt) { whipAmt = a; whipDir = bp.dir || [1, 0]; }
    }
  }
  return { focusDist, whipAmt, whipDir };
}
```

---

### 2.6 `src/overlay/hudOverlay.js` (Style A — ซับไทย 1–2 คำใหญ่คม 72px)

```javascript
export class HudOverlay {
  constructor(canvas, captions) {
    this.ctx = canvas.getContext("2d");
    this.captions = captions;
  }
  render(t) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, 1080, 1920);
    const cap = this.captions.find((c) => t >= c.startSec && t < c.endSec);
    if (!cap) return;
    const u = Math.min(1, (t - cap.startSec) / 0.065);
    const sc = u >= 1 ? 1.0 : 0.84 + 0.16 * (1 + 1.8 * Math.pow(u - 1, 3) + 0.8 * Math.pow(u - 1, 2));
    ctx.save();
    ctx.translate(540, 1455); ctx.scale(sc, sc);
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
    ctx.font = "900 72px 'Noto Sans Thai', sans-serif";
    ctx.shadowColor = "rgba(18, 12, 8, 0.78)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 7;
    ctx.strokeStyle = "#141216"; ctx.lineWidth = 20;
    ctx.strokeText(cap.text, 0, 0);
    ctx.fillStyle = cap.accent ? "#FDE68A" : "#FFFFFF";
    ctx.fillText(cap.text, 0, 0);
    ctx.restore();
  }
}
```

---

### 2.7 `build_audio.py` (ระบบเสียง 100% Self-Contained — สังเคราะห์ BGM 3 องก์ & Foley ในตัว + รองรับทั้ง ElevenLabs & `edge-tts` ฟรี)

```python
import os, math, wave, struct, random, subprocess

OUT_DIR = "out"
RAW_VO = os.path.join(OUT_DIR, "vo_raw.mp3")
DUR = 36.0
SR = 48000
os.makedirs(OUT_DIR, exist_ok=True)

def write_stereo_wav(path, samples):
    buf = bytearray(len(samples) * 4)
    for i, v in enumerate(samples):
        s16 = max(-32767, min(32767, int(v * 32767)))
        struct.pack_into("<hh", buf, i * 4, s16, s16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes(buf)

def make_proc_sfx(kind, out_path):
    rng = random.Random(42)
    if kind == "whoosh":
        n = int(0.32 * SR); lp = 0.0; out = []
        for i in range(n):
            lp = lp * 0.86 + rng.uniform(-1, 1) * 0.14
            out.append(lp * (math.sin((i / n) * math.pi) ** 1.6) * 0.65)
    elif kind == "impact":
        n = int(0.35 * SR); out = [math.sin(2 * math.pi * (140 * math.exp(-(i/SR)*14) + 38) * (i/SR)) * math.exp(-(i/SR)*10) * 0.85 for i in range(n)]
    elif kind == "pop":
        n = int(0.14 * SR); out = [math.sin(2 * math.pi * (320 + (i/SR)*2400) * (i/SR)) * math.exp(-(i/SR)*28) * 0.75 for i in range(n)]
    elif kind == "ding":
        n = int(0.75 * SR); out = [(math.sin(2*math.pi*1318.5*(i/SR))*0.6 + math.sin(2*math.pi*2637*(i/SR))*0.25) * math.exp(-(i/SR)*5.5) * 0.65 for i in range(n)]
    else:
        n = int(0.06 * SR); out = [math.sin(2 * math.pi * 1800 * (i / SR)) * math.exp(-(i / SR) * 90) * 0.75 for i in range(n)]
    write_stereo_wav(out_path, out); return out_path

bgm_wav = os.path.join(OUT_DIR, "bgm_3act.wav")
chords = [
    (0.0, 4.0, [261.63, 329.63, 392.00, 493.88]), (4.0, 8.8, [293.66, 349.23, 440.00, 523.25]),
    (8.8, 13.0, [261.63, 329.63, 392.00, 587.33]), (13.0, 20.3, [196.00, 246.94, 293.66, 392.00]),
    (20.3, 27.3, [220.00, 277.18, 329.63, 440.00]), (27.3, 36.0, [261.63, 329.63, 392.00, 523.25]),
]
bgm = []
for i in range(int(DUR * SR)):
    t = i / SR; notes, cs = chords[-1][2], chords[-1][0]
    for s0, e0, ns in chords:
        if s0 <= t < e0: notes, cs = ns, s0; break
    lt = t - cs; env = min(1.0, lt / 0.08) * math.exp(-lt * 0.40) * 0.72 + 0.28 * min(1.0, lt / 0.12)
    bp = t % 0.5; kick = math.sin(2 * math.pi * (62 * math.exp(-bp * 18)) * bp) * math.exp(-bp * 24) * 0.20
    sig = sum(math.sin(2 * math.pi * f * t + idx * 0.3) * (0.20 if idx == 0 else 0.12) for idx, f in enumerate(notes))
    genv = min(1.0, t / 0.5) * (min(1.0, (DUR - t) / 1.4) if t > DUR - 1.4 else 1.0)
    bgm.append((sig * env + kick) * 0.24 * genv)
write_stereo_wav(bgm_wav, bgm)

sfx_cache = {k: make_proc_sfx(k, os.path.join(OUT_DIR, f"proc_{k}.wav")) for k in ["whoosh", "impact", "pop", "ding", "click"]}
sfx_cues = [(1.62, "whoosh", 0.26), (5.05, "impact", 0.34), (7.20, "pop", 0.28), (10.48, "ding", 0.26), (12.92, "whoosh", 0.28), (20.95, "click", 0.35), (23.55, "ding", 0.30), (27.20, "whoosh", 0.26)]

inputs, chains, labels = [], [], []
if os.path.exists(RAW_VO):
    inputs += ["-i", RAW_VO]
    chains.append(f"[0:a]highpass=f=85,equalizer=f=3200:t=q:w=1.2:g=2.2,volume=1.18,atrim=0:{DUR:.2f}[vo]")
    labels.append("[vo]")
bgm_idx = len(labels); inputs += ["-i", bgm_wav]
chains.append(f"[{bgm_idx}:a]volume={'0.22' if os.path.exists(RAW_VO) else '0.80'},atrim=0:{DUR:.2f}[bgm]")
labels.append("[bgm]")
for idx, (st, kind, vol) in enumerate(sfx_cues):
    in_i = len(labels); inputs += ["-i", sfx_cache[kind]]; ms = int(round(st * 1000))
    chains.append(f"[{in_i}:a]aformat=sample_rates={SR}:channel_layouts=stereo,volume={vol:.2f},adelay={ms}|{ms}[s{idx}]")
    labels.append(f"[s{idx}]")

fc = ";".join(chains) + ";" + "".join(labels) + f"amix=inputs={len(labels)}:duration=first:normalize=0,loudnorm=I=-14:TP=-1.0:LRA=8[aout]"
out_wav = os.path.join(OUT_DIR, "soundtrack_final.wav")
subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error"] + inputs + ["-filter_complex", fc, "-map", "[aout]", "-ar", str(SR), "-ac", "2", "-t", f"{DUR:.2f}", out_wav], check=True)
print("READY:", out_wav)
```

### ทางเลือกเสียงพากย์ฟรี 0 เครดิต (ถ้าไม่ได้ใช้ ElevenLabs)
```bash
pip install edge-tts
edge-tts --voice th-TH-NiwatNeural --rate="+8%" --text "<บทพากย์ภาษาไทย>" --write-media out/vo_raw.mp3
```

---

## 3. Pre-Render & Post-Render Visual QA Gate (บังคับตรวจทุกครั้ง!)

```bash
# 1. แคปภาพนิ่งตรวจทุกช็อตสำคัญก่อนเรนเดอร์ 60fps จริง
npx hyperframes snapshot . --at 0.5,2.2,5.8,8.0,11.5,14.5,21.5,24.0,29.0,34.0 --no-end --output out/qa_stills

# 2. เรนเดอร์ 60fps เมื่อภาพนิ่งผ่านครบทุกเฟรม
npx hyperframes render . -o out/video_raw.mp4 --quality high --workers 4 --fps 60 --quiet

# 3. รวมเสียง + ตรวจสเปกด้วย ffprobe & volumedetect + สร้าง Contact Sheet 16 เฟรม
ffmpeg -y -i out/video_raw.mp4 -i out/soundtrack_final.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest out/final_60fps.mp4
ffprobe -v error -show_entries format=duration -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt,sample_rate -of default=noprint_wrappers=1 out/final_60fps.mp4
ffmpeg -hide_banner -i out/final_60fps.mp4 -af volumedetect -f null - 2>&1 | grep -E "mean_volume|max_volume"
ffmpeg -y -i out/final_60fps.mp4 -vf "fps=16/36,scale=360:640,tile=4x4" -frames:v 1 out/contact_sheet.jpg
```

---

## 4. Prompt Template พร้อมก๊อปใช้งานทันที (เปลี่ยนชุด-ผม-สถานที่ได้ทุกเรื่อง!)

```text
ใช้สกิล diorama-25d-cinema (v1.1 Full-Code Self-Contained — macOS & Windows) สร้างคลิปการ์ตูน 2D-in-3D Diorama แนวตั้ง 9:16 60fps เรื่อง "<หัวข้อเรื่อง>" ความยาว ~32–40 วินาที:
- ตัวละครหลัก: <ระบุอาชีพ/ชุด/สี/หมวก/ทรงผม เช่น เชฟหมวกขาวผ้ากันเปื้อนกรมท่า, พนักงานออฟฟิศใส่สูท, หมอเสื้อกาวน์, วัยรุ่นหมวกไหมพรม ฯลฯ>
- สถานที่และฉากหลัง: <ระบุสถานที่ เช่น ห้องครัว, ออฟฟิศ, คลินิก, ตลาดกลางคืน, สวนสาธารณะ ฯลฯ>
1) ใช้เอนจิน Three.js PBR (dofPost.js + cameraRig.js + worldBase.js + Passing-Lens 3D Occlusion Wipes) โดยไม่ต้องลง Blender
2) ใช้คลาส LivingCharacter3D ปรับ wardrobe ตามบท (แขน Rubber-Hose ไร้รอยต่อหัวไหล่ + มือขาว 4 นิ้ว + Disney Anticipation & Squash-Stretch + สีหน้าครบทุกอารมณ์)
3) ฉากเปรียบเทียบหรือพร็อพสำคัญใช้ makeCutoutStandee() ลายเส้น 2D-in-3D เข้าชุดกับตัวละคร
4) ใส่ซับไทยแบบ A ตัวใหญ่คม 72px ขึ้นทีละ 1–2 คำซิงก์ตรงเสียงพากย์ (เลือก edge-tts ฟรี หรือ ElevenLabs โดยแจ้งเครดิตก่อนสร้าง) + มิกซ์เสียง BGM 3 องก์ & Foley (-14 LUFS)
5) แคปภาพนิ่งตรวจทุกซีนก่อนเรนเดอร์ 1080×1920 60fps ครับ
```
