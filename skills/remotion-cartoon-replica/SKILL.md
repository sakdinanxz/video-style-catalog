---
name: remotion-cartoon-replica
description: สร้างหรือแกะคลิปการ์ตูน 2.5D ขนาด 9:16 60fps ด้วย Remotion ฉบับ v2.5 (Self-Contained Mac & Windows) — Base Rig งอศอก-งอเข่าได้ 2 ข้อ + 14 ท่าทาง + พร็อพยึดติดข้อมือจริง + ภาษากล้อง Close-Up / Crash Zoom / Camera Shake / Foreground DOF + ซับไทยตัวใหญ่ 70px ไฮไลต์คำเด็ดสีทอง + ไวป์ 22 เฟรม + validate_spec.py รองรับทั้งโหมด A (แกะคลิป .mp4) และโหมด B (สร้างเรื่องใหม่จากพล็อต)
version: 2.5
---

# `remotion-cartoon-replica` v2.5 — Articulated Base Rig + Cinema Camera + Bold Subtitles + Strict QA

สกิลสร้างและแกะคลิปการ์ตูนเล่าเรื่อง 2.5D แนวตั้ง **9:16 (1080×1920 · 60fps)** ด้วย **Remotion (React + TypeScript)** ฉบับ **v2.5 Self-Contained (macOS & Windows)** ที่อัปเกรดจาก v2.4 ใน 3 จุดหลัก:
- **Articulated 2-Segment Base Rig (`CharacterBase.tsx` v2.5):** แขนขาสติ๊กแมนงอข้อศอก-งอเข่าได้ 2 ท่อน + `14` ท่าทาง (`crossArms`, `pointAccuse`, `begHands`, `shrug`, `shockedJump`, ฯลฯ) + จุดยึดข้อมือจริง (`handProp` & `leftHandProp`) + แก้มชมพูอ่อนและเอียงหัวตามอารมณ์
- **Cinema Camera Grammar:** บังคับผสมจังหวะกล้องทุกคลิป — Wide Establishing → Medium 2-Shot พร้อม Foreground Prop ระยะหน้า → **Tight Close-Up (`1.45–1.55x`)** จับสีหน้าอารมณ์ → **Crash Zoom + 8–12f Micro Camera Shake + Comic Speed-Burst** จังหวะมุกหักมุม
- **Bold Mobile-First Subtitles (`AnimatedSubtitle.tsx` v2.5):** ฟอนต์ใหญ่คม **`70px`** (`WebkitTextStroke: 18px #111318`) วางที่ `top: 73%` พร้อม **ไฮไลต์คำเด็ดสีทอง `#FFD426`** อ่านชัดทันทีบนจอมือถือโดยไม่ทับหน้าและไม่ชนปุ่ม TikTok/Shorts

---

## 0. การเลือกโหมด (ทำก่อนเริ่มงานทุกครั้ง)

- **โหมด A (Clone / Replica):** เมื่อผู้ใช้ส่งไฟล์ `source.mp4` มาให้แกะจังหวะและมุมกล้อง
  - วิเคราะห์ด้วย `watch` + `rea-video decompose` + `rea-video tiles --every 0.05` (ถ้าไม่มี `rea-video` ให้ใช้ `ffmpeg` แยกเฟรมแทน ห้ามหยุดงาน)
- **โหมด B (Original Story):** เมื่อไม่มี `source.mp4` แต่มีหัวข้อ พล็อต หรือสคริปต์
  - **ห้ามขอหรือพูดถึง `source.mp4` หรือ `rea-video` เด็ดขาด** ให้สร้างเรื่อง ตัวละครใหม่ ฉากใหม่ และเสียงพากย์ใหม่ตาม Style DNA ด้านล่างทันที
- มีทั้งสองอย่าง → ใช้โหมด A และใช้สคริปต์เฉพาะบทพูดและซับ
- ไม่ชัดเจน → ถามคำถามเดียวเท่านั้น

---

## 1. Visual Style DNA — ล็อกหน้าตาให้เหมือนคลิปตัวอย่างใน Catalog 100% (กฎเหล็ก!)

> **Visual Reference Check (บังคับเมื่อมีโฟลเดอร์สกิล):** ก่อนเจน Production Bible และก่อนเขียนโค้ดตัวละคร ให้เปิดดูไฟล์ `examples/style_reference.jpg` และ `examples/sheet01_grandma_and_storyboard.jpg` เพื่อล็อกลายเส้น สีหน้า สเกล และความสว่างสดของฉาก (แต่ **ห้ามนำตัวละครเดิมใน `Characters.tsx` ไปใช้ในเรื่องใหม่** เว้นแต่ผู้ใช้สั่งชัดเจน)

### 1.1 DNA ตัวละคร (Hybrid Stickman-Cartoon — ห้ามเพี้ยนเป็นอนิเมะหรือสีเนื้อ!)
- **หัว:** ทรงกลม/ไข่สี **ขาวครีม `#FBFBF2`** เท่านั้น (ปรับโทนอ่อนตามแสงฉากได้ เช่น กลางคืน `#D4DAEB`, เย็น `#FFF4E0`) **ห้ามใช้สีเนื้อคน**
- **เส้นหมึก:** `#1A1817` หนาคมชัด (`strokeWidth: 6.5–8px`)
- **แขนและขา:** **เส้นหมึกดำเดี่ยว (`strokeWidth: 7.5px`, `strokeLinecap="round"`)** สไตล์สติ๊กแมนการ์ตูน ไม่ใช้วาดแขนหนาสีเนื้อ
- **ลำตัวและเสื้อผ้า:** ทรงเรขาคณิตสะอาด (สี่เหลี่ยมมน/คางหมู) ลงสีแบนสดจัดจ้าน (Flat Cel Color) ในโทนพาเลตหลัก `#009B8D`, `#FFD426`, `#E86896`, `#E63B28`, `#654B9E`, `#2B6CB0`
- **ใบหน้าเส้นน้อยแต่คม:** ตาจุดดำ, เปลือกตาครึ่งตาเจ้าเล่ห์ (`halfLid`), ตาเบิกโพลงตกใจ (`shocked`), ยิ้มเจ้าเล่ห์เห็นฟัน (`cheekyGrin`), ยิ้มกว้าง (`bigSmile`), หม่นลง (`sad`) + คิ้วเส้นเดียว + ลูกตาเหลือบมอง (`eyeX`, `eyeY`)
- **สเกลแน่นจอ 9:16 (ห้ามตัวเล็กจิ๋ว!):**
  - **Wide Shot:** `scale: 1.45–1.75` เห็นตัวละครครบเต็มตัวไม่ตัดขอบ
  - **Medium Shot (ซ้าย/ขวา):** `scale: 1.95–2.45` — **ศีรษะอยู่ช่วง `Y = 45%–52%`**, **เท้าแตะพื้นช่วง `Y = 82%–88%`**
  - **Close-Up (เฉพาะจุดอารมณ์):** `scale: 2.65–3.15` เห็นสีหน้าชัดเต็มจอ
- **การขยับตัวละคร (12fps Pose Hold + Snap Pop):**
  - ตัวละครต้องขยับที่ **12 fps เท่านั้น** (`const step12 = Math.floor(localFrame / 5)`) ห้ามขยับตัวละครที่ 60 fps
  - **ห้ามใส่การโยกหัว/โยกตัวด้วย `Math.sin` ต่อเนื่องตลอดเวลา (ตุ๊กตาล้มลุก)**
  - ใช้ **Pose Hold นิ่งๆ** + เด้ง **Snap Pop 3 เฟรม** เฉพาะจังหวะเปลี่ยนอารมณ์/ท่าทาง (`beatFrames`) + กะพริบตาธรรมชาติ + **12fps SVG Ink Boil** (`feTurbulence` เปลี่ยน `seed` ทุก 5 เฟรม)
- **Hero Foreground Prop:** ทุกเรื่องควรมี **พร็อพพระเอกขนาดใหญ่คมชัด** (เช่น กระเป๋า, สินค้า, ป้าย, เครื่องมือประจำเรื่อง) วางที่มือตัวละครหรือระยะหน้า-กลาง เพื่อให้ภาพมีมิติและเล่าเรื่องทันที

### 1.2 DNA ฉากหลัง Clean Plate + ป้ายภาษาไทย (Bright 2D Vector-Cartoon)
- พื้นหลังต้องเป็น **Clean Plate 100% ไร้ตัวละคร**
- **ป้ายภาษาไทยต้องฝังลงบนภาพพื้นหลังโดยตรง** ห้ามซ้อนข้อความ React ทับลอยบน Hero Plane (เพราะจะเลื่อนหลุด Parallax) และห้ามมีข้อความซ้ำกัน
- **Prompt Template มาตรฐานสำหรับ `image-generator` (Nano Banana):**
  ```text
  9:16 vertical clean-plate 2D vector cartoon background (NO people, NO characters, NO subtitles).
  Style: Bright, vibrant, clean flat-shaded Thai web-cartoon illustration with crisp dark ink outlines (#1A1817),
  saturated cheerful colors, clean geometric architecture, sharp daylight contrast — matching modern 2D animated story shorts.
  NO muddy watercolor grunge, NO desaturated brown haze (unless explicitly required by a dramatic weather shot).
  Include a clean flat signboard area for crisp Thai text: "<ข้อความป้ายไทยที่อ่านง่ายที่ขนาด 9:16>".
  Leave the bottom 30% ground plane clean and open for foreground characters to stand on.
  ```
- ถ้า `image-generator` สะกดภาษาไทยเพี้ยน ให้เจนป้ายเปล่าแล้วใช้ Python PIL วาดฟอนต์ `LINESeedSansTH_Bd` ลงในไฟล์ `public/bg/*.png` โดยตรงก่อนสร้าง `public/bg_blur/*.png`
- **กฎความเบลอ 3 ระนาบแบบฉลาด (Smart Optical DOF):**
  - ต้องสร้างไฟล์พรีเบลอลง `public/bg_blur/` (PIL `GaussianBlur(radius=5..7)`) ให้ **ทุกพื้นหลัง** เพื่อเรนเดอร์เร็วและไม่กิน CPU
  - **ช็อตเปิด/Wide Shot:** ใช้ฉากหลังคมชัด **`bgBlurPx = 0`** (`public/bg/`) เพื่อโชว์ฉากและป้ายภาษาไทยคมกริบเหมือนภาพเปิดใน Catalog (หรือ `4–6px` หากต้องการเน้นตัวละคร)
  - **ช็อต Medium ซ้าย/ขวา และ Close-Up:** ใช้ไฟล์จาก **`public/bg_blur/` ที่ `4–7px`** เท่านั้น เพื่อให้ตัวละครและ Hero Prop เด้งคมชัดออกจากฉากหลัง

---

## 2. การตรวจความพร้อมและข้อกำหนดทางเทคนิค

- ตรวจก่อนเริ่มงานทุกครั้ง: **Node.js >= 18**, **ffmpeg**, **Python ที่มี PIL**, **Google Chrome**, และฟอนต์ **LINE Seed Sans TH Bold**
- **ห้ามติดตั้งแพ็กเกจแบบ global เงียบๆ** ติดตั้งในโฟลเดอร์โปรเจกต์เท่านั้น
- ถ้าไม่มีฟอนต์ LINE Seed ให้ใช้ **Noto Sans Thai** หรือ **Sarabun** แทน และต้องรายงานผู้ใช้ (ตรวจสิทธิ์การใช้งานก่อนแจกจ่ายทุกครั้ง)
- ถ้า Chrome ใช้งานไม่ได้ ต้องหยุดและรายงาน ห้ามข้ามขั้นตอนเรนเดอร์
- **สเปกเอาต์พุตบังคับ:**
  - ความละเอียด: `1080 × 1920`
  - เฟรมเรต: `60 fps` (กล้องและพื้นหลัง 60 fps, ตัวละคร 12 fps)
  - โค้ด: **H.264 (`yuv420p`)** + เสียง **AAC 48 kHz** (ถ้า Remotion ส่งออกเป็น `yuvj420p` ให้แปลงด้วย ffmpeg `-pix_fmt yuv420p -color_range tv -c:a copy` ก่อนส่งมอบ)
- **กฎ `localFrame` (ห้ามฝ่าฝืน):**
  - **ห้ามใช้ตัวแปร `frame` แบบ global (`useCurrentFrame()`) ภายในคอมโพเนนต์ของช็อตหรือตัวละคร**
  - ทุกคอมโพเนนต์ของช็อตต้องรับ `localFrame` ที่เริ่มนับจาก `0` ทุกครั้ง

---

## 3. กล้อง ความลึก แสงเงา และ Foreground Wipe 22 เฟรม

- **กรอบภาพที่อนุญาต:** `Wide`, `MediumLeft`, `MediumRight`, หรือ `CloseUp` เท่านั้น
  - `MediumLeft` / `MediumRight` **ต้องให้อีกฝั่งโผล่ที่ขอบเฟรม (Edge-Peek)** อย่างสวยงามไม่หั่นหัว
  - `CloseUp` ใช้ได้ **เฉพาะจุดที่มีอารมณ์สำคัญเท่านั้น**
- **จังหวะกล้อง:** `2` ถึง `3` คีย์เฟรมต่อช็อตเท่านั้น (ห้ามเกิน 3 คีย์) ใช้ `Easing.inOut(Easing.sin)` ห้ามใช้การเคลื่อนเชิงเส้น และห้ามแพนเร็วเกินจนกระตุก
- **3 ระนาบ Parallax:** Far BG (`0.48–0.52x` พร้อม Auto-Overscan กันขอบดำ), Midground/Hero (`1.0x`), Foreground Bokeh (`1.70–1.85x`, `fgBlurPx: 5–10px`)
- **แสงเงา:** เงาด้านมืดของตัวละครต้องมี **สีสะท้อนจากพื้นหลังความเข้ม `10–15%`** + เงาตกทอดใต้เท้า (`DirectionalCastShadow` แบบ SVG `radialGradient` เพื่อเรนเดอร์เร็ว)
- **Foreground Occlusion Wipe:**
  - ยาว **22 เฟรมพอดี** (`wipeDurationFrames = 22`) ด้วยวัตถุเบลอพาดผ่านเลนส์ (`crateStack`, `sandbagStack`, `treeTrunk`, `darkPillar`) พร้อม `clipPath` ซิงก์หลังวัตถุ
  - **ห้ามมีไวป์สองครั้งติดกัน**, **ห้ามมีไวป์ในช็อตสุดท้าย**, และ **ห้ามจบช็อตค้างอยู่ที่เฟรมของไวป์**
- **ฝุ่น/อนุภาคลอย (เมื่อฉากมีฝุ่น):** `8–20` อนุภาค ความทึบ `0.3–0.6` และห้ามลอยทับพื้นที่ซับ

---

## 4. Production Bible & Base Rig (`CartoonRig` พร้อมใช้ทันที)

1. **Production Bible (บังคับสร้างก่อนเขียนโค้ด Remotion):**
   - ตัวละครทุกตัวต้องมีสัดส่วนหัวต่อลำตัวคงที่ในทุกท่า
   - เก็บไว้ในโฟลเดอร์ `production_bible/` ครบ 4 ส่วน: **มุมมอง 6 มุม (Turnaround)**, **ชุดอารมณ์อย่างน้อย 6 อารมณ์**, **ท่าทาง (Action Poses)**, และ **Storyboard 10 ช่อง**
2. **Base Rig กลาง (`templates/CharacterBase.tsx`):**
   - ใช้ `CartoonRig` ด้านล่างเป็นโครงสร้างฐานสำหรับสร้างตัวละครใหม่ทุกเรื่อง (แค่เปลี่ยน `hairStyle`, `outfitColor`, `vestColor`, `accentColor`, `glasses`, `handProp`) จะได้ **ตัวละครใหม่ 100% ที่ลายเส้น สัดส่วน และสีหน้าตรงคลิปตัวอย่างใน Catalog เป๊ะทุกครั้ง**

```tsx
// templates/CharacterBase.tsx — Minimal Portable Base Rig (v2.4)
// หัวขาวครีม #FBFBF2 | แขนขาสติ๊กแมน #1A1817 หนา 7.5px | 12fps | Pose Hold + 3f Snap Pop | localFrame only
import React from "react";
import { interpolate } from "remotion";

export const INK = "#1A1817";
export type RigMood =
  | "neutral" | "happy" | "smugSmile" | "cheekyGrin" | "bigSmile"
  | "sad" | "hopeful" | "surprised" | "shocked" | "halfLid" | "angry";
export type RigPose =
  | "idle" | "handsOnHips" | "pointUp" | "reachLeft" | "reachRight"
  | "holdPropRight" | "holdPropLeft" | "bothHandsUp" | "bow";

function snapPop(localFrame: number, beats: number[] = []) {
  let sx = 1, sy = 1;
  for (const bf of beats) {
    if (localFrame >= bf && localFrame < bf + 10) {
      const p = interpolate(localFrame - bf, [0, 3, 6, 10], [0, 1, -0.32, 0], { extrapolateRight: "clamp" });
      sy += p * 0.05;
      sx -= p * 0.032;
    }
  }
  return { sx, sy };
}

export const CartoonRig: React.FC<{
  localFrame: number; x: number; y: number; scale?: number; flipX?: boolean;
  mood?: RigMood; pose?: RigPose; outfitColor?: string; accentColor?: string;
  vestColor?: string; hairStyle?: "bun" | "shortMessy" | "cap" | "bob" | "spiky" | "bald";
  hairColor?: string; glasses?: boolean; talking?: boolean; walking?: boolean;
  eyeX?: number; eyeY?: number; beatFrames?: number[];
  bounceColor?: string; bounceOpacity?: number; tint?: "normal" | "sunset" | "night";
  handProp?: React.ReactNode; filterId?: string;
}> = ({
  localFrame, x, y, scale = 2.15, flipX = false, mood = "neutral", pose = "idle",
  outfitColor = "#654B9E", accentColor = "#FFD426", vestColor, hairStyle = "shortMessy",
  hairColor = "#2B2A29", glasses = false, talking = false, walking = false,
  eyeX = 0, eyeY = 0, beatFrames = [], bounceColor = "#E8A25C", bounceOpacity = 0.13,
  tint = "normal", handProp, filterId = "inkBoil",
}) => {
  const step12 = Math.floor(Math.max(0, localFrame) / 5); // STRICT 12 FPS
  const blinking = step12 % 36 === 34;
  const talkOpen = talking && step12 % 3 === 1;
  const stride = walking ? Math.sin(step12 * 1.15) : 0;
  const walkBob = walking ? -Math.abs(Math.cos(step12 * 1.15)) * 6 : 0;
  const { sx, sy } = snapPop(localFrame, beatFrames);
  const headFill = tint === "night" ? "#D4DAEB" : tint === "sunset" ? "#FFF4E0" : "#FBFBF2";
  const bounce = Math.max(0.1, Math.min(0.15, bounceOpacity));
  const propXY = pose === "reachLeft" || pose === "holdPropLeft" ? [-78, -158] : pose === "pointUp" ? [76, -242] : [78, -158];

  return (
    <g transform={`translate(${x}, ${y + walkBob}) scale(${(flipX ? -scale : scale) * sx}, ${scale * sy})`} filter={filterId ? `url(#${filterId})` : undefined}>
      {/* Stickman Legs (#1A1817, 7.5px) */}
      <g stroke={INK} strokeWidth={7.5} strokeLinecap="round" fill="none">
        <line x1={-16} y1={-92} x2={-16 - stride * 18} y2={-4} />
        <line x1={16} y1={-92} x2={16 + stride * 18} y2={-4} />
        <line x1={-25 - stride * 18} y1={-3} x2={-7 - stride * 18} y2={-3} strokeWidth={8.5} />
        <line x1={7 + stride * 18} y1={-3} x2={25 + stride * 18} y2={-3} strokeWidth={8.5} />
      </g>
      <g transform={`rotate(${pose === "bow" ? 18 : 0}, 0, -92)`}>
        {/* Flat Geometric Torso */}
        <path d="M -36 -196 Q 0 -204 36 -196 L 44 -90 L -44 -90 Z" fill={outfitColor} stroke={INK} strokeWidth={6.5} strokeLinejoin="round" />
        {vestColor && <path d="M -26 -194 L -32 -90 L 32 -90 L 26 -194 Q 0 -184 -26 -194 Z" fill={vestColor} stroke={INK} strokeWidth={5.2} strokeLinejoin="round" />}
        <path d="M 12 -196 L 36 -196 L 42 -92 L 12 -92 Z" fill={bounceColor} opacity={bounce} />
        <circle cx={0} cy={-160} r={3.8} fill={accentColor} stroke={INK} strokeWidth={2.4} />
        <circle cx={0} cy={-134} r={3.8} fill={accentColor} stroke={INK} strokeWidth={2.4} />
        {/* Stickman Arms (#1A1817, 7.5px) */}
        <g stroke={INK} strokeWidth={7.5} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d={pose === "reachLeft" || pose === "holdPropLeft" ? "M -38 -182 Q -58 -166 -78 -158" : pose === "bothHandsUp" ? "M -38 -182 Q -68 -204 -70 -238" : "M -38 -182 Q -50 -148 -44 -114"} />
          <path d={pose === "pointUp" ? "M 38 -182 Q 64 -202 74 -240" : pose === "reachRight" || pose === "holdPropRight" ? "M 38 -182 Q 58 -166 78 -158" : pose === "bothHandsUp" ? "M 38 -182 Q 68 -204 70 -238" : "M 38 -182 Q 50 -148 44 -114"} />
        </g>
        {handProp && <g transform={`translate(${propXY[0]}, ${propXY[1]})`}>{handProp}</g>}
        {/* Cream-White Head (#FBFBF2) */}
        <g transform="translate(0, -252)">
          {hairStyle === "bun" && <circle cx={0} cy={-66} r={22} fill={hairColor} stroke={INK} strokeWidth={6} />}
          <ellipse cx={0} cy={0} rx={57} ry={55} fill={headFill} stroke={INK} strokeWidth={6.8} />
          <path d="M 12 -52 A 57 55 0 0 1 12 52 Q 32 24 28 0 Q 32 -24 12 -52 Z" fill={bounceColor} opacity={bounce} />
          {hairStyle === "shortMessy" && <path d="M -56 -12 Q -54 -56 0 -58 Q 54 -56 56 -12 Q 34 -34 10 -28 L 0 -42 L -14 -28 Q -38 -34 -56 -12 Z" fill={hairColor} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" />}
          {hairStyle === "bun" && <path d="M -54 -14 Q -48 -55 0 -56 Q 48 -55 54 -14 Q 28 -36 0 -36 Q -28 -36 -54 -14 Z" fill={hairColor} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" />}
          {hairStyle === "cap" && <g><path d="M -56 -18 Q -52 -66 0 -66 Q 52 -66 56 -18 Z" fill={outfitColor} stroke={INK} strokeWidth={5.8} /><ellipse cx={0} cy={-18} rx={64} ry={10} fill={outfitColor} stroke={INK} strokeWidth={5.5} /></g>}
          {/* Minimalist Eyes */}
          {blinking ? (
            <><line x1={-27} y1={-6} x2={-9} y2={-6} stroke={INK} strokeWidth={5} strokeLinecap="round" /><line x1={9} y1={-6} x2={27} y2={-6} stroke={INK} strokeWidth={5} strokeLinecap="round" /></>
          ) : mood === "halfLid" || mood === "smugSmile" ? (
            <><line x1={-29} y1={-10} x2={-7} y2={-10} stroke={INK} strokeWidth={5} strokeLinecap="round" /><circle cx={-18 + eyeX} cy={-4 + eyeY} r={4.6} fill={INK} /><line x1={7} y1={-10} x2={29} y2={-10} stroke={INK} strokeWidth={5} strokeLinecap="round" /><circle cx={18 + eyeX} cy={-4 + eyeY} r={4.6} fill={INK} /></>
          ) : mood === "shocked" ? (
            <><circle cx={-18} cy={-6} r={12.5} fill="#FFF" stroke={INK} strokeWidth={4.5} /><circle cx={-18} cy={-6} r={4.2} fill={INK} /><circle cx={18} cy={-6} r={12.5} fill="#FFF" stroke={INK} strokeWidth={4.5} /><circle cx={18} cy={-6} r={4.2} fill={INK} /></>
          ) : (
            <><circle cx={-18 + eyeX} cy={-6 + eyeY} r={5.6} fill={INK} /><circle cx={18 + eyeX} cy={-6 + eyeY} r={5.6} fill={INK} /></>
          )}
          {glasses && <g fill="none" stroke={INK} strokeWidth={4.4}><circle cx={-18} cy={-6} r={16.5} fill="rgba(255,255,255,0.22)" /><circle cx={18} cy={-6} r={16.5} fill="rgba(255,255,255,0.22)" /><line x1={-1.5} y1={-6} x2={1.5} y2={-6} /></g>}
          {/* Mouth */}
          {talkOpen ? <ellipse cx={0} cy={22} rx={11} ry={10} fill="#5C2828" stroke={INK} strokeWidth={4.5} />
            : mood === "cheekyGrin" ? <path d="M -26 14 Q 0 42 26 14 Z" fill="#FFF" stroke={INK} strokeWidth={4.8} strokeLinejoin="round" />
            : mood === "sad" || mood === "angry" ? <path d="M -16 28 Q 0 14 16 28" fill="none" stroke={INK} strokeWidth={4.8} strokeLinecap="round" />
            : mood === "shocked" || mood === "surprised" ? <ellipse cx={0} cy={22} rx={10} ry={13} fill="#3A2828" stroke={INK} strokeWidth={4.5} />
            : <path d="M -16 17 Q 0 29 16 17" fill="none" stroke={INK} strokeWidth={4.8} strokeLinecap="round" />}
        </g>
      </g>
    </g>
  );
};
```

---

## 5. ซับไทย (Catalog Signature Style)

- **ฟอนต์:** `LINESeedSansTH Bold` (หรือฟอนต์ไทยสำรองตามข้อ 2 พร้อมรายงาน)
- **สไตล์มาตรฐาน (เหมือนคลิปตัวอย่างบนเว็บ):**
  - ตำแหน่ง: **`top: "69.5%"`** (`X = 50%`) วางหลบใบหน้าตัวละครอย่างสะอาด
  - รูปแบบ: `fontSize: 54`, `color: "#FFFFFF"`, `WebkitTextStroke: "13px #141414"`, `paintOrder: "stroke fill"`, `textShadow: "0px 4px 10px rgba(0, 0, 0, 0.72)"` — **ไม่มีกล่องแคปซูลดำ** (ถ้าผู้ใช้สั่งขอซับแบบแคปซูลล่างสุด ให้ย้ายลงโซนล่าง 12% ได้)
- **จังหวะและจำนวนคำ:** ซิงก์ตรงกับเสียงภายใน **`0.1 วินาที`**, แบ่งบรรทัดสั้นกระชับอ่านได้ในพริบตา (แนะนำ 2–4 คำ หรือไม่เกิน 2 คำสำหรับสไตล์จังหวะไว) และ **ห้ามบังใบหน้าตัวละคร**

---

## 6. `spec.json`, การเรนเดอร์ และเกณฑ์ตรวจคุณภาพบังคับ (Pre/Post-Render QA Gate)

1. **เขียน `spec.json` ก่อนเขียนโค้ดทุกครั้ง:**
   - เวลาเริ่มของช็อตเท่ากับผลรวมความยาวช็อตก่อนหน้า (ไม่มีช่องว่างหรือซ้อนทับ)
   - คีย์กล้อง `2–3` คีย์ต่อช็อต เฟรมเรียงจากน้อยไปมาก ใช้ `ease-in-out`
   - ทุกพาธไฟล์ (`bgFile`, `bgBlurFile`, `audioFile`, `fontFile`, `productionBibleFiles`) มีอยู่จริงบนดิสก์
   - ซับทุกบรรทัด `endSec > startSec` และอยู่ในช่วงเวลาของช็อตนั้น
   - **ต้องรัน `scripts/validate_spec.py` ให้ผ่าน 0 errors ก่อนเรนเดอร์ทุกครั้ง**
2. **ตรวจภาพนิ่งก่อนเรนเดอร์เต็ม:**
   - รัน `npx remotion still` อย่างน้อย **3–5 เฟรม** (Wide, Medium ซ้าย/ขวา, Close-Up, กลาง Wipe) แล้วเปิดตรวจด้วยตาจริง
   - แก้ทุกปัญหาการจัดวาง สเกล หรือเส้นหมึกจากภาพนิ่งให้เรียบร้อยก่อนสั่งเรนเดอร์เต็ม
3. **ตรวจคุณภาพหลังเรนเดอร์ (บังคับก่อนส่งมอบ):**
   - สร้าง **Contact Sheet** ทั้งคลิป (และในโหมด A เทียบเฟรมต้นฉบับกับเฟรมที่เรนเดอร์ในเวลาเดียวกัน)
   - ตรวจ: หน้าตาตรง Style DNA (หัว `#FBFBF2` + แขนขาสติ๊กแมน + สีสด), ใบหน้าเห็นชัด, ซับไม่บังหน้า, ป้ายภาษาไทยอ่านออก, ตัวละครไม่ถูกตัดขอบในช็อต Wide
   - ความยาวตรง `spec.json` ภายใน **`0.05 วินาที`**
   - เสียงมีอยู่จริง AAC 48 kHz และ **peak ต่ำกว่า `-1 dBFS`**
   - โค้ดวิดีโอ **H.264 `yuv420p`** (`1080×1920`, `60fps`), ไม่มีเฟรมดำสนิทหรือขาวสนิทนอกช่วงไวป์
   - **ห้ามส่งงานที่ยังไม่ผ่านข้อใดข้อหนึ่ง** และ **ห้ามเผยแพร่ขึ้น Catalog โดยไม่ได้รับคำสั่งชัดเจน**

---

## 7. โครงสร้างชุดไฟล์ในสกิล & การตั้งค่าข้ามระบบ (macOS & Windows)

- `skills/remotion-cartoon-replica/SKILL.md` — คู่มือ v2.4 ฉบับเต็ม (ใช้งานเดี่ยวๆ ได้ทันทีเมื่อดาวน์โหลดเป็นไฟล์ `.md`)
- `templates/CharacterBase.tsx` — Base Rig กลางสไตล์ Catalog (`CartoonRig`)
- `templates/CameraStage.tsx`, `templates/CinematicFX.tsx`, `templates/AnimatedSubtitle.tsx`, `templates/remotion.config.ts`
- `scripts/validate_spec.py` — ตัวตรวจ `spec.json` อัตโนมัติก่อนเรนเดอร์
- `examples/style_reference.jpg`, `examples/sheet01_grandma_and_storyboard.jpg`, `examples/sheet02_guard_and_cast.jpg` — ภาพอ้างอิง Style DNA และ Production Bible
- **Cross-Platform:** `remotion.config.ts` ตรวจหา Chrome อัตโนมัติทั้ง macOS (`/Applications/Google Chrome.app/...`) และ Windows (`C:\Program Files\Google\Chrome\...`) — Windows ใช้ `npm.cmd`/`npx.cmd` และ `--gl=angle`, macOS Apple Silicon ใช้ `--concurrency=50%`

## 8. การรายงานผลเมื่อส่งมอบ

ระบุให้ครบถ้วนและกระชับ: โหมดที่ใช้ (`A` หรือ `B`), พาธไฟล์ `out/final.mp4`, ความยาว/ความละเอียด/fps/โค้ด/audio peak, การสำรองทั้งหมดที่ใช้ (ฟอนต์/เสียง/เครื่องมือ), และปัญหาที่ยังค้าง (ถ้ามี)
