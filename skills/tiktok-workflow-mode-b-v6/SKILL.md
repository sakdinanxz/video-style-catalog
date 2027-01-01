---
name: tiktok-workflow-mode-b-v6
description: >
  Thai TikTok affiliate & gadget review workflow (Mode B v6.1 Self-Contained — macOS & Windows) combining 60fps Apple Liquid
  Glass motion-graphics overlays rendered via HyperFrames + GSAP (ProRes 4444 alpha .mov) with True J-Cut voiceover opening
  right over a 5-shot rapid highlight montage, snappy Bezier zoom ramps, varied product-specific Liquid Glass animations with
  directional motion blur and glossy sheen (zero yellow borders, zero outro CTA cards), verbatim subtitles, Smart LUT Split
  (only on Log footage), tactile micro-SFX, and 4-point Viewer Audit. Runs standalone via FFmpeg + HyperFrames on macOS &
  Windows, or composites directly onto CapCut Desktop Overlay Tracks.
version: 6.1
---

# tiktok-workflow — Mode B v6.1 (Self-Contained: J-Cut Hook + Bezier Zoom + Apple Liquid Glass 60fps)

> แนวทางการตัดต่อคลิปรีวิวสินค้าแนวตั้ง 9:16 (`1080×1920`, `60fps`) แบบ **จบในไฟล์เดียว (macOS & Windows)** ที่ผสานฟุตเทจจริงกับ **อนิเมชั่นพื้นโปร่งใสระดับสตูดิโอสไตล์ Apple Liquid Glass** เรนเดอร์จาก **HyperFrames + GSAP** (ProRes 4444 Alpha `.mov`) — รองรับทั้งการคอมโพสิตจบในตัวด้วย **FFmpeg Standalone** (ไม่ต้องมี CapCut Pro/พรีเซ็ตส่วนตัว) และ **โหมดวาง Overlay Track ใน CapCut Desktop**

---

## คำสั่งใช้งานด่วน (Prompt Template สำหรับทุกเครื่อง)

```text
ใช้สกิล tiktok-workflow-mode-b-v6 (v6.1 Self-Contained: J-Cut Hook + Bezier Zoom Curve + Liquid Glass Motion 60fps):
1) เปิดหัวด้วยยำ 5 ช็อตไฮไลต์ (0.55 วิ/ช็อต) พร้อมดึงเสียงพากย์จริงเริ่มแบบ J-Cut ทันทีที่ 0.00s (ยกเว้นสินค้าด้านเสียงให้เปิดเสียงสินค้า 1.25s แล้ว J-Cut ทับต่อทันที)
2) ใส่กราฟซูมเข้า-ออกนุ่มแบบ Bezier Curve (1.00 ↔ 1.16) สลับจังหวะบนฟุตเทจจริง
3) ซับไทย Verbatim ตรงคำพูดทุกคำ (Rising Blur-In 0.5s), Smart LUT Split (ใส่ LUT เฉพาะฟุต D-Log M เว้นฟุต Rec.709 เช่น iPhone), ตัดเดดแอร์/เทคซ้ำ และ BGM — ห้ามใส่ป้าย Outro ตะกร้า และห้ามใช้ลูกศร PNG นิ่ง
4) สร้างอนิเมชั่นเสริม 2–4 จุดต่อคลิปด้วย HyperFrames + GSAP สไตล์ Apple Liquid Glass (พื้นกระจกใสขอบขาวเงาสะท้อน + Diagonal Glass Sheen + Directional Motion Blur, ไม่มีขอบสีเหลือง, ดีไซน์เฉพาะสินค้าไม่ซ้ำคลิปเก่า) เรนเดอร์ ProRes 4444 Alpha (.mov 60fps) แล้วคอมโพสิตด้วย FFmpeg (หรือวาง Overlay Track ใน CapCut)
5) ใส่ Micro-SFX เบาๆ รับจังหวะ (เบาช่วง Hook ไม่กลบเสียงพากย์) + ตรวจ Viewer Audit 4 ข้อ และสเปกเอาต์พุต H.264 yuv420p 60fps AAC 48kHz -14 LUFS ก่อนส่งมอบ

แหล่งฟุตเทจ/โปรเจกต์: <พาธโฟลเดอร์วิดีโอ หรือชื่อโปรเจกต์ CapCut>
```

---

## หลักการสำคัญ 6 ข้อ (กติกาบังคับทุกคลิป)

### 1. J-Cut Voiceover Opening (ห้ามเปิดคลิปด้วยภาพเปล่าๆ ไร้เสียงพูด)
- **คลิปรีวิวทั่วไป:** วาง 5 ช็อตไฮไลต์ (`0.00–2.75s`, ช็อตละ `0.55s`) บน Track 0 แล้ว **ดึงเสียงพากย์จริง + ซับไตเติล + โครงเรื่องหลักเลื่อนมาเริ่มที่ `0.00s` ทันที** โดยตัดหัวช็อตเนื้อหาแรกออก `2.75s` เพื่อไม่ให้ภาพหรือคำพูดซ้ำซ้อน ทุกช็อตที่เหลือซิงก์กับเสียงพูด 1-ต่อ-1 ครบถ้วน
- **คลิปสินค้าด้านเสียง (ลำโพง / ไมค์):** ให้เสียงสินค้าจริงดังนำก่อนสั้นๆ `1.25–1.30s` บน 2 ช็อตแรก แล้ว **ตัดเสียงพากย์จริงแบบ J-Cut เข้าทันทีที่ `1.30s`** ทับช่วงช็อตไฮไลต์ที่เหลือ เพื่อให้คนดูได้ยินเสียงสินค้าจริงต่อด้วยคำอธิบายทันที
- **Audio Balance ช่วงเปิด:** ลดระดับเสียง SFX เปิดหัว (`0.00–2.75s`) ลงมาที่ประมาณ `0.30` เพื่อให้เสียงพากย์ J-Cut ชัดเจน ไม่โดนเสียงสแนปกลบ

### 2. ห้ามซ้ำแพทเทิร์นทุกคลิป (Anti-Template / Human-Editor Variety)
- **ห้ามใช้การ์ดคลี่พัดหรือโครงเปิดหัวแบบเดียวกันทุกคลิป** หากทำหลายคลิปต่อเนื่อง ให้สลับรูปแบบการเปิดหัวและประเภทอนิเมชั่นตามลักษณะสินค้าจริง เช่น:
  - *สินค้ามีหลายโหมด/มุมพับ:* ไทล์กระจก 3D ปาดเข้าจากด้านข้างแล้วรวมร่างเป็นแคปซูลกระจกใส หรือปุ่ม Toggle สไลด์สลับสเปก
  - *สินค้ามีพัดลม/กลไกหมุน/รับน้ำหนัก:* แคปซูลกระจกพร้อมไอคอนใบพัดหมุนจริง, วงโคจร 360°, แถบเกจรับน้ำหนักวิ่งขึ้น
  - *สินค้าแก้วน้ำ/ความจุ/เครื่องดื่ม:* ไอคอนแก้วใสระดับน้ำไหลขึ้นตามตัวเลขความจุ, ชิปวัสดุซ้อนกัน, ป้ายข้อความหมุนสลับชื่อเมนูตรงคำพูด
  - *สินค้าลำโพง/เครื่องเสียง:* แถบ Dynamic-Island Live EQ ขนาดกะทัดรัดช่วงเปิดหัว, แถบแบตเตอรี่ชาร์จเต็มสลับหยดน้ำกันน้ำ, แท่งคลื่นเสียง 16 แท่งระหว่างเทสเสียงจริง
- **ปริมาณพอดีไม่รก:** ใส่เฉพาะ **2–4 จุดต่อคลิป** ปล่อยช่วงเล่าเรื่องและโชว์มือจับสินค้าให้หายใจได้ตามธรรมชาติ
- **ห้ามใส่ป้าย Outro ตะกร้า** (ปล่อยให้คำพูดและซับ CapCut ปิดท้ายแบบธรรมชาติ) และ **ห้ามใช้ลูกศร PNG นิ่ง** หรือกรอบสเปกทึบขนาดใหญ่บังสินค้า

### 3. กฎความงามสไตล์ Apple Liquid Glass (No Yellow Borders)
- **วัสดุกระจกใส:** พื้นหลังโปร่งแสงไล่ระดับนุ่ม (`rgba(255,255,255,0.24–0.28)` ผสมพื้นกระจกเข้มโปร่ง `rgba(16,24,38,0.58–0.66)`) + ขอบแสงสะท้อนสีขาวใส (`border: 2–2.5px solid rgba(255,255,255,0.52–0.62)`) + ไฮไลต์ในขอบบน-ล่าง (`inset 0 2px 3px rgba(255,255,255,0.82)`) + เงาลึกนุ่ม (`0 22px 48px rgba(0,0,0,0.54)`)
- **ห้ามใส่ขอบสีเหลืองหรือนีออนจัดบนการ์ด/แคปซูลกระจก** ใช้สีขาวบริสุทธิ์และกระจกใสเป็นหลัก (อนุญาตให้ใช้สีจุดสถานะเล็กๆ เช่น จุดเขียว `#34d399` เฉพาะจุด Live หรือแถบแบตเท่านั้น)
- **แสงเงาพาดผ่าน (Diagonal Glass Sheen):** เพิ่มแถบแสงขาวจางวิ่งเฉียงผ่านผิวกระจกหลังวัตถุลงจอด (`0.55–0.70s`, `power2.inOut`) เพื่อให้รู้สึกเหมือนกระจกจริง
- **ฟอนต์:** ใช้ฟอนต์เดียวกับช่อง (`LINE Seed Sans TH Bold`) โดยใช้การตัดน้ำหนัก/ความโปร่งระหว่างคำนำ (`rgba(255,255,255,0.78)`, ขนาดรอง) กับคำหลัก (`#ffffff`, ขนาดใหญ่หนา)
- **โซนปลอดภัย (9:16 Safe Area):** วางกราฟิกลอยโซนบน-กลาง (`y = 190–580px`) เว้นโซนซับไตเติล (`y ≈ 1200–1400px`) ให้โล่ง 100% หากมีช็อตโชว์เคสเต็มจอ ให้เว้นโซนล่างเป็นพื้นมืดเรียบเพื่อให้ซับสีขาวของ CapCut อ่านชัดเต็มตา

### 4. Motion Physics & Directional Motion Blur (ห้ามนิ่งแข็ง)
- **ขาเข้า (Whip Fly-In):** เริ่มนอกกรอบด้วย `filter: blur(14–18px)` + ระยะเคลื่อนที่ (`x`/`y`) + มุมเอียงเล็กน้อย (`rotateY`/`rotateX`) แล้วพุ่งเข้าจุดจบอย่างเร็วพร้อมคืนความคมชัด `blur(0px)` ด้วยเคิร์ฟเด้งนุ่ม `back.out(1.6–1.85)` (`0.38–0.48s`)
- **จังหวะเปลี่ยนสถานะ (Morph / Roll / Slide):** ใช้การสลับเนื้อหาแบบมีโมเมนตัม (เช่น ไทล์หุบรวมร่างเป็นแคปซูล, ข้อความหมุนเปลี่ยนในแนวตั้งพร้อม `blur(8px)`, ปุ่ม Toggle สไลด์พร้อมเด้งปลาย)
- **ขาออก (Whip Exit):** ปาดออกเร็วพร้อม `filter: blur(14–20px)` ด้วย `power3.in` (`0.24–0.28s`) ห้ามเฟดจางแข็งๆ แบบ linear
- **Deterministic Timeline:** ใช้ GSAP timeline แบบ `paused: true` และลงทะเบียน `window.__timelines["main"] = tl` ห้ามใช้ `Math.random()` หรือ `repeat: -1` เพื่อให้เรนเดอร์ 60fps ตรงเฟรมทุกครั้ง

### 5. Bezier Graph-Curve Zooms บนฟุตเทจ CapCut (`FreeCurveInOut`)
- แทนที่ Slow Zoom แบบราบเรียบด้วยคีย์เฟรม `KFTypeScaleX` และ `KFTypeScaleY` แบบ **Steep Ease-Out Bezier Curve**:
  - **ช็อต Hook 5 ช็อต (`0.55s`):** สลับ `hook_in` (`1.00 → 1.14`) และ `hook_out` (`1.15 → 1.00`) ด้วย `right_control.x ≈ 0.14 * dur`, `left_control.x ≈ -0.65 * dur`
  - **ช็อตเนื้อหาหลัก:** สลับ `punch_in` (`1.00 → 1.13` ภายใน `0.42–0.44s` แรกแล้วไหลนุ่มถึง `1.17`) และ `punch_out` (`1.15 → 1.00` ภายใน `0.42s` แล้วคลายนุ่มถึง `1.03`)
  - **Micro-SFX รับกราฟ:** ซิงก์เสียง `Pop` นุ่มๆ ตอนการ์ด/คำเปลี่ยน, `Checkmark Chime` ตอนรวมร่างหรือยืนยันสเปก และ `Soft Whoosh` ตอนปาดเข้า/ออกหรือจังหวะซูมเปลี่ยนช็อต

### 6. Starter Liquid Glass HyperFrames Overlay + Dual-Engine Composite & QA Gate

**ตัวอย่างโครง Liquid Glass Overlay (`overlay_spec.html` — 1080×1920 โปร่งใส 60fps):**
```html
<!doctype html>
<html lang="th"><head><meta charset="utf-8" />
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@700;800&display=swap" rel="stylesheet">
<style>
  html,body{margin:0;width:1080px;height:1920px;background:transparent;overflow:hidden;font-family:'LINESeedSansTH','Noto Sans Thai',sans-serif;}
  .glass-pill{position:absolute;top:290px;left:50%;transform:translateX(-50%);padding:26px 46px;border-radius:999px;
    background:linear-gradient(135deg,rgba(255,255,255,.26),rgba(16,24,38,.62));
    border:2.5px solid rgba(255,255,255,.58);box-shadow:inset 0 2px 3px rgba(255,255,255,.82),0 22px 48px rgba(0,0,0,.52);
    color:#fff;font-size:52px;font-weight:800;white-space:nowrap;overflow:hidden;}
  .sheen{position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.45) 50%,transparent 65%);transform:translateX(-120%);}
</style></head>
<body>
  <div id="stage" data-composition-id="liquid-glass-pill" data-width="1080" data-height="1920" data-fps="60" data-duration="3.2">
    <div class="glass-pill" id="pill"><span style="opacity:.78;font-size:38px;margin-right:14px;">น้ำหนักเบา</span>เพียง 9 กรัม<div class="sheen" id="sheen"></div></div>
  </div>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
  <script>
    const tl = gsap.timeline({ paused: true });
    tl.fromTo("#pill",{x:-420,opacity:0,filter:"blur(16px)"},{x:0,opacity:1,filter:"blur(0px)",duration:0.42,ease:"back.out(1.7)"},0.05)
      .to("#sheen",{x:"140%",duration:0.65,ease:"power2.inOut"},0.55)
      .to("#pill",{x:420,opacity:0,filter:"blur(16px)",duration:0.26,ease:"power3.in"},2.85);
    window.__timelines = { main: tl };
  </script>
</body></html>
```
- **ProRes 4444 Alpha Export:**
  ```bash
  npx hyperframes render overlay_spec.html --format mov --fps 60 -o out/overlay_spec.mov
  ffprobe -v error -show_entries stream=codec_name,pix_fmt -of default=noprint_wrappers=1 out/overlay_spec.mov
  ```
- **Standalone FFmpeg Composite (macOS & Windows — ไม่ง้อ CapCut):**
  ```bash
  ffmpeg -y -i out/base_cut.mp4 -itsoffset 5.20 -i out/overlay_spec.mov \
    -filter_complex "[0:v][1:v]overlay=0:0:eof_action=pass,ass='out/subs.ass'[v]" \
    -map "[v]" -map 0:a -c:v libx264 -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart out/final_v6_60fps.mp4
  ```
- **โหมดเสริม CapCut Desktop (ถ้าใช้):** วาง `.mov` บน Overlay Video Track (`render_index: 15`), สำรอง `draft_info.json`, ซิงก์ครบ 3 เป้าหมาย, และรัน `capcut-cli lint` (`0 errors · 0 warnings`)
- **Quality Gate บังคับทุกโหมด:** Smart LUT Split (ใส่ LUT เฉพาะ D-Log M เว้น Rec.709), Composite Visual QA (ไม่ทับซับ/พื้นใสสนิท), ฟังเสียงตรวจ **Viewer Audit 4 ข้อ**, และยืนยัน `1080×1920`, `60fps`, `yuv420p`, `AAC 48kHz`, `peak < -1.0 dBFS`

---

## วิธีติดตั้งสกิลนี้บนเครื่องอื่น (Portable Setup — macOS & Windows)

1. บันทึกไฟล์นี้เป็น `SKILL.md` ใน `~/.agents/skills/tiktok-workflow-mode-b-v6/SKILL.md` (หรือ `~/.claude/skills/tiktok-workflow-mode-b-v6/SKILL.md`)
2. เครื่องมือพื้นฐาน: `ffmpeg` / `ffprobe`, `npx hyperframes`, `whisper`, และฟอนต์ `LINESeedSansTH` (หรือ `Noto Sans Thai Bold`) — โหมด CapCut Desktop เป็นทางเลือกเสริมสำหรับเครื่องที่ติดตั้งไว้แล้ว
