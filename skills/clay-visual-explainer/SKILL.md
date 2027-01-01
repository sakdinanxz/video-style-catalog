---
name: clay-visual-explainer
description: >
  Vertical 9:16 (1080×1920, 60fps) Thai Talking-Head Visual-Metaphor Explainer v2.0 (Self-Contained — macOS & Windows)
  built with HyperFrames + GSAP + Cross-Platform Person Segmentation (macOS Apple Vision OR Windows/macOS RVM ONNX) for
  behind-head 3D extruded titles & live behind-body vintage drafting grids + warm matte Claymation / Editorial Craft
  Split-Screen Top-Stage Dioramas + short Thai subtitles with warm terracotta keyword highlights + procedural lo-fi/funk
  editorial BGM and tactile micro-SFX.
version: 2.0
---

# clay-visual-explainer v2.0 (Self-Contained) — Talking-Head Visual Metaphor + Behind-Head Depth + Split-Screen Diorama (60fps)

> สไตล์คลิปเล่าเรื่อง/แชร์ความรู้แบบ **Talking-Head 9:16 (`1080×1920`, `60fps`)** ที่แปลงคำพูดทุกช่วงให้เป็น **ภาพเปรียบเปรย (Visual Metaphor) สไตล์ดินปั้น 3D & งานคราฟต์กระดาษโทนอบอุ่น** รองรับทั้ง **macOS (Apple Vision)** และ **Windows (RVM ONNX)** ในการตัดเจาะตัวคนพูดเพื่อซ้อนตัวอักษร 3D และพื้นหลังลายตารางไว้ **ด้านหลังหัวและลำตัวจริง** พร้อม **Split-Screen จอบน 44%** เล่นไดโอรามาแอนิเมชัน 60fps รับกับเสียงพูดทุกประโยค (จบในไฟล์เดียว ไม่ง้อไฟล์ภายนอก)

---

## คำสั่งใช้งานด่วน (Prompt Template สำหรับทุกเครื่อง)

```text
ตัดต่อคลิปพูดหน้ากล้องแนวตั้ง 9:16 (1080×1920, 60fps) สไตล์ clay-visual-explainer (Visual Metaphor + Behind-Head Depth + Split-Screen Diorama):
1) ถอดเสียงคำพูดด้วย Whisper ระดับคำเพื่อซิงก์ภาพเปรียบเปรย ซับ และ SFX ให้ตรงจังหวะพูดทุกประโยค
2) ใช้ macOS Apple Vision Person Segmentation (VNGeneratePersonSegmentationRequest) ตัดเจาะตัวคนพูดเป็นพื้นใส (VP9 Alpha .webm) เฉพาะช่วงไฮไลต์ที่ต้องซ้อนกราฟิกไว้ "ด้านหลังหัวและลำตัว" เช่น ตัวอักษร 3D Extruded ช่วงเปิดหัว หรือพื้นหลังลายตาราง (Vintage Drafting Grid) ที่ปาดขึ้นมาหลังตัวคนพูดแบบเรียลไทม์
3) ใช้โทนสี Warm Editorial Craft (ครีมอุ่น #F4EDE4 + น้ำเงินสลีท #1D3347 + ดินปั้นส้มอิฐ #E56B3C + จุดเน้นเหลือง #F0FF00) และสลับ 3 มุมภาพตลอดคลิปไม่ให้จอค้างเกิน 3–5 วิ:
   - Talking-Head + วัตถุลอยหน้า-หลังตัว + มาสคอตดินปั้นจิ๋ว
   - Split-Screen จอบน 44% (ไดโอรามาแอนิเมชัน 60fps สื่อความหมายตามคำพูด เช่น ฟิล์มสตริปเฟรมจริง, กราฟเทียบจังหวะกระตุก vs สมูท, รางไทม์ไลน์กรรไกรตัดช่วงเงียบ, กล่องรวมสกิลพร้อมตรายางปั๊ม) พร้อมเลื่อนภาพคนพูดลงมาอยู่ครึ่งล่างเนียนๆ
   - Live Visual Cues ที่เด้งตรงตามสิ่งที่คนพูดเอ่ยถึง (เช่น การ์ดลอยเหนือหัว, พื้นหลังตาราง, สลับสไตล์ซับสด)
4) ใส่ซับภาษาไทยคำสั้น (ฟอนต์ LINE Seed Sans TH Bold สีขาวเงาชัด โซน y=1325px) เน้นสีส้มอิฐ (#FF7A45) เฉพาะ Keyword สำคัญทุกบรรทัด
5) มิกซ์เสียงพูดให้คมชัด (-15 ถึง -16 LUFS) คู่ BGM แนว Groovy Funk/Lo-Fi เบาๆ และใส่ Tactile Micro-SFX (Pop / Whoosh / Snip / Stamp / Chime) ตรงทุกจังหวะเปลี่ยนภาพ แล้วเรนเดอร์เป็น MP4 1080×1920 60fps พร้อมตรวจ Snapshot ทุกซีนก่อนเรนเดอร์จริง

ไฟล์วิดีโอต้นทาง: <ระบุพาธหรือชื่อไฟล์คลิปพูดหน้ากล้อง>
```

---

## โครงสร้างภาพ & สถาปัตยกรรมทางเทคนิค (Portable Blueprint)

### 1. Palette & Visual Craft System
- **สีพื้นหลัก:** Warm Cream `#F4EDE4` / Deep Cream `#E8DCCB` (งานกระดาษ/โต๊ะตัดต่อ) และ Deep Slate Teal `#1D3347` / `#294661` (สตูดิโอไดโอรามาจอบน)
- **สีเน้นหลัก:** Clay Terracotta `#E56B3C` / Bright Keyword `#FF7A45` / Clay Shadow `#A8421D`
- **สีจุดเน้นรอง:** Electric Yellow `#F0FF00` (ป้ายมาสคอต/ลูกบอลเน้นจังหวะ) และ Mint `#34D399` (สถานะผ่าน/สมูท)
- **ฟอนต์:** `LINESeedSansTH_A_Bd.otf` (หัวข้อ, ป้าย, ซับไทย) คู่ `DMSerifDisplay-Italic.ttf` (คำเน้นภาษาอังกฤษแบบ Editorial)
- **สไตล์วัตถุ:** มุมโค้งหนา (`border-radius: 22–36px`), ขอบสีขาว/ครีมหนา (`3–4px`), เงาความหนาฐานล่างสไตล์ 3D Clay (`box-shadow: 0 8px 0 <darker-shade>`) และแสงสปอตไลต์นุ่ม

### 2. Layer Stack (Z-Index Architecture ใน HyperFrames 1080×1920 @ 60fps)
- **`z-index: 1` (`#video-stage`):** คลิปพูดหน้ากล้อง (`base_talking.mp4` อัปสเกล Lanczos + ลับคมอ่อนๆ + ปรับคอนทราสต์อุ่น) ซึ่งจะเลื่อนลงมา (`y: +310px, scale: 0.96`) อัตโนมัติเมื่อเปิด Split-Screen จอบน
- **`z-index: 4` (`#intro-behind`):** ตัวอักษร 3D Extruded ขนาดใหญ่ + การ์ดหัวข้อลอยรอบตัว (อยู่ **หลัง** ตัวคนพูด!)
- **`z-index: 5` (`#grid-bg-clip`):** พื้นหลังลายตาราง Vintage Drafting Grid + ไม้บรรทัดพิกัด `X / Y` (อยู่ **หลัง** ตัวคนพูด!)
- **`z-index: 8` (`.fg-person`):** วิดีโอเจาะพื้นใส `fg_*.webm` (`libvpx-vp9`, `pix_fmt: yuva420p`) จาก macOS Apple Vision ที่วางตัวคนพูดซ้อนทับ **ด้านหน้า** เลเยอร์ 4 และ 5
- **`z-index: 12` (`.prop-layer`):** ป้ายหัวข้อย่อย (`01 / 02 / 03 / 04`), มาสคอตดินปั้นจิ๋วโบกมือ และการ์ด Live Cue ลอยเหนือหัว
- **`z-index: 15` (`.split-stage`):** เวทีไดโอรามาครึ่งบน (`height: 850px`, `44%`) ที่เลื่อนสไลด์ลงมาพร้อมขอบครีมหนาเมื่ออธิบายแนวคิดหลัก
- **`z-index: 25–28` (`.sub-clip`, `#cta-clip`):** ซับไทยคำสั้นเน้นสี Keyword (`top: 1325px`) และป้าย CTA ช่วงท้าย (`top: 1455px`) ปลอดภัย 100% ไม่ทับหน้าและไม่ทับจอบน

### 3. Cross-Platform Person Segmentation Pipeline (macOS Apple Vision + Windows RVM ONNX)
เลือกวิธีตัดเจาะพื้นหลังให้เหมาะกับเครื่องลูกค้าอัตโนมัติ (ห้ามพังบน Windows!):
- **ทางเลือก A (macOS Apple Silicon — ฟรี ไม่ต้องโหลดโมเดล):**
  1. แยกเฟรมช่วงไฮไลต์ (`ffmpeg -ss <start> -t <dur> -vf scale=540:960 -r 24 f_%05d.png`)
  2. รันสคริปต์ Swift เรียก `VNGeneratePersonSegmentationRequest` (`qualityLevel = .accurate`, Gaussian blur mask `1.5px`) สร้าง PNG RGBA
  3. รวมเป็น WebM VP9 Alpha: `ffmpeg -framerate 24 -i seg_%05d.png -c:v libvpx-vp9 -pix_fmt yuva420p -auto-alt-ref 0 fg_cutout.webm`
- **ทางเลือก B (Windows & macOS Universal — RVM ONNX):**
  ใช้ `onnxruntime` + โมเดล `rvm_mobilenetv3_fp32.onnx` (~14 MB ดาวน์โหลดอัตโนมัติลง `assets/models/`) สร้าง RGBA PNG แล้วแปลงเป็น `fg_cutout.webm` (`libvpx-vp9 -pix_fmt yuva420p`) เพื่อซ้อนทับเลเยอร์ `z-index: 4..5` ด้านหลังหัวได้ผลเหมือนกัน 100%
- **ฟอนต์สำรอง:** ใช้ `LINESeedSansTH` + `DM Serif Display Italic` (หากเครื่องไม่มี โหลด `Noto Sans Thai` + `DM Serif Display` จาก Google Fonts อัตโนมัติ)

### 3.5 Starter Z-Index Behind-Head + Split-Screen Diorama (HyperFrames + GSAP)
```html
<div id="stage" data-composition-id="clay-explainer-60fps" data-width="1080" data-height="1920" data-fps="60" data-duration="30">
  <video id="video-stage" class="clip" data-start="0" data-duration="30" src="assets/base_talking.mp4" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1;"></video>
  <div id="intro-behind" style="position:absolute;top:240px;left:0;right:0;text-align:center;font-size:152px;font-weight:900;color:#E56B3C;text-shadow:0 12px 0 #A8421D;z-index:4;">3D DEPTH</div>
  <video class="fg-person clip" data-start="0" data-duration="4" src="assets/fg_cutout.webm" muted style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:8;pointer-events:none;"></video>
  <div class="split-stage" id="split-top" style="position:absolute;top:-900px;left:0;right:0;height:850px;background:#1D3347;border-bottom:14px solid #F4EDE4;box-shadow:0 18px 40px rgba(0,0,0,.35);z-index:15;"></div>
  <div class="sub-clip" id="sub" style="position:absolute;top:1325px;left:64px;right:64px;text-align:center;font-size:56px;font-weight:800;color:#fff;text-shadow:0 6px 18px rgba(0,0,0,.72);z-index:26;"></div>
</div>
```
*(ขยับ `#split-top` ลงมาที่ `top: 0` พร้อมเลื่อน `#video-stage` ลงมาที่ `y: +310, scale: 0.96` ผ่าน `window.__timelines["main"]` และเน้นคีย์เวิร์ดใน `#sub` ด้วย `<span style="color:#FF7A45">คำสำคัญ</span>`)*

### 4. Visual Metaphor Library (แปลงคำพูดให้เห็นภาพ — ปรับใช้ได้ทุกหัวข้อ)
- **Hook เปิดหัว:** ตัวอักษร 3D หนาซ้อนหลังหัว + การ์ดหัวข้อย่อย 3–4 ใบลอยโอบสองข้าง
- **การวิเคราะห์ / ตรวจสอบ:** แถบฟิล์มหนังเลื่อนเฟรมจริงจากคลิป + แว่นขยายทองเหลืองสแกน
- **การเปรียบเทียบความลื่น / คุณภาพ:** เวที 2 รางเทียบสด (`กระตุก steps(6) ❌` vs `โค้ง Bezier ลื่น 60fps ✓`)
- **การตัดต่อ / คัดออก / จัดระเบียบ:** รางไทม์ไลน์บล็อกดินปั้น + กรรไกรขยับเข้ามาตัดบล็อกสีแดงทิ้งแล้วบล็อกจริงดูดชนกัน
- **สรุป / แจกฟรี / CTA:** ตาราง 2×2 รวมไฮไลต์ + ตรายางปั๊มลงกลางจอพร้อม Micro-Bounce + ป้าย CTA คลีนด้านล่าง

### 5. Audio Mastering & Pre-Render QA Gate
- **Voice Processing:** High-pass `85Hz` + dynamic compression นุ่มๆ + limiter `0.92` ให้เสียงพูดคมและสม่ำเสมอ (`-15 ถึง -16 dB`)
- **BGM & Tactile SFX:** ใส่เพลง Groove/Funk/Lo-Fi เบาๆ (`volume ~0.055`, fade in/out) + สังเคราะห์หรือวาง Micro-SFX (`pop`, `whoosh`, `snip`, `stamp`, `chime`) ตรงทุกคีย์เฟรมสำคัญ
- **Visual Snapshot Gate:** บังคับรัน `hyperframes snapshot --at <key_timestamps>` ตรวจภาพทุกซีน (เช็กขอบผมตัดเจาะ, ระยะไม่บังข้อความ, ความคมชัดของซับ) ก่อนสั่ง `hyperframes render --fps 60 --quality high`
- **Post-Render Verify:** ตรวจไฟล์ MP4 ด้วย `ffprobe` (`1080×1920`, `60fps`, H.264 + AAC 48kHz) และ `volumedetect` ยืนยันเสียงไม่เงียบและไม่แตก

---

## แนวทางพัฒนาต่อในเวอร์ชันถัดไป (Roadmap Ideas)
- รองรับ **Full-Screen 3D Clay Diorama Cutaway** (Three.js PBR Matte Clay / AI-generated Clay Art) สลับกับ Split-Screen
- เพิ่ม **Dynamic Camera Punch-In** บน `#video-stage` ตรงจังหวะคำพูดเน้น
- เพิ่มโหมดสลับ **ซับไทย / ซับอังกฤษ Keyword Highlight** ด้วยตัวแปร `data-composition-variables`
