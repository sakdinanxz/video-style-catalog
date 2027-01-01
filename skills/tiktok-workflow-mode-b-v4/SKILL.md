---
name: tiktok-workflow-mode-b-v4
description: >
  Thai TikTok talking-head product reel workflow (Mode B v4.1 Self-Contained — macOS & Windows). Cuts dead air inside takes,
  removes duplicate overlapping takes, keeps the presenter's own words verbatim in word-synced Rising Blur-In subtitles,
  adds ≤3 reason-backed spec captions from product research, applies D-Log M LUT at 75–80% opacity (or built-in FFmpeg
  color grade fallback when no LUT file is provided), and runs a mandatory 4-point Viewer Audit before delivery.
  Works standalone with FFmpeg + Whisper on both macOS and Windows, plus optional CapCut Desktop mode.
version: 4.1
---

# tiktok-workflow — Mode B v4.1 (Self-Contained: Verbatim Subs + 78% LUT + Duplicate-Take Guard)

> v4.1 Self-Contained อัปเกรดให้รันได้ทันทีบนทั้ง **macOS และ Windows** (รองรับทั้ง **Standalone FFmpeg + Whisper** ไม่ต้องพึ่งพรีเซ็ต/LUT ส่วนตัว และ **โหมดเสริม CapCut Desktop**): (1) ซับตรงคำพูดทุกคำไม่ดัดแปลง (2) สเปกสินค้าขึ้นไม่เกิน 3 จุดเฉพาะตอนมีเหตุผลรองรับ (3) LUT 75–80% (หรือ Color Grade สำรองใน FFmpeg) (4) ตรวจและตัดเทคซ้ำที่ทับกัน (5) Viewer Audit 4 ข้อบังคับทุกครั้ง

---

## Prompt Template

```text
ใช้สกิล tiktok-workflow-mode-b-v4 (v4.1 Self-Contained) ตัดคลิปพูดหน้ากล้องรีวิวสินค้า "<พาธไฟล์วิดีโอ.mp4 หรือชื่อโปรเจกต์ CapCut>" ให้ครบ: ตัดเดดแอร์ ≥ 0.25s + ตรวจตัดเทคซ้ำ + ซับไทย Verbatim 2–3 คำ Rising Blur-In ซิงก์ระดับคำ + สเปกสินค้าจริงไม่เกิน 3 จุดเฉพาะตอนพูดเหตุผลรองรับ + LUT 78% (หรือ Color Grade อัตโนมัติ) + Viewer Audit 4 ข้อก่อนส่งมอบครับ
```

หากมีลิงก์สินค้า (Shopee / TikTok Shop / Lazada / เว็บแบรนด์) ให้แปะมาด้วย เพื่อดึงสเปกจริงมาใช้เป็น key spec captions

---

## Prerequisites & Dual-Engine Mode (Standalone vs CapCut Desktop)

1. **โหมดหลัก — Standalone Universal (`FFmpeg + Whisper + Python`) [รันได้ทันทีทั้ง macOS & Windows]:**
   - ไม่ต้องมี CapCut Desktop, ไม่ต้องมี `capcut-cli`, ไม่ต้องมีพรีเซ็ตส่วนตัวหรือไฟล์ `.cube` ลับ
   - ใช้ฟอนต์ `LINESeedSansTH` (หรือ **Noto Sans Thai Bold** สำรองอัตโนมัติ), สร้างซับ `.ass` แบบ Rising Blur-In, ใส่ Color Grade/LUT 78%, และส่งออก `1080×1920 60fps H.264 yuv420p + AAC 48kHz -14 LUFS`
2. **โหมดเสริม — CapCut Desktop Mode (เมื่อผู้ใช้ระบุโปรเจกต์ CapCut และมีเครื่องมือพร้อม):**
   - ตรวจว่า CapCut ปิดอยู่ (`capcut-cli diagnose "<project-dir>" -H` ต้องได้ `Editor: not detected`, `Diverged: no`)
   - สำรอง `draft_info.json` ก่อนเขียน และซิงก์ตรงกันทั้ง 3 เป้าหมาย (`draft_info.json`, `template-2.tmp`, `Timelines/<project-id>/draft_info.json`)
   - หากผู้ใช้มีพรีเซ็ตหรือไฟล์ `.cube` LUT ส่วนตัวในเครื่องให้ใช้ตามนั้น ถ้าไม่มีให้สร้างสไตล์จากค่าสเปกใน Step 3–4 โดยตรง (ห้าม error หยุดงาน)

---

## Step 1 — ถอดเสียงและวิเคราะห์เทค

1. อ่าน `materials.videos` เพื่อดึงชื่อไฟล์ ความยาว ความละเอียด และพาธต้นฉบับ
2. ถอดเสียงพูดหน้ากล้องด้วย `whisper` หรือ `whisper-cli` ให้ได้ **word timestamps**
3. ฟังเสียงจริงด้วย `read_file` เพื่อยืนยันคำพูดแต่ละคำ ห้ามใช้ผลของ Whisper อย่างเดียว ให้แก้คำที่ฟังเพี้ยน และระบุเทคที่พูดผิดหรือมีคำว่า *"เอาใหม่"*
4. ตรวจหาเทคซ้ำ (ดูข้อ 4 ของ Step 2)
5. ดึง contact sheet (`scale=216:384,tile=colsxrows`) เพื่อดูใบหน้าและจุดโชว์สินค้า
6. หากมีลิงก์สินค้า ให้ดึงสเปกจริงมาเก็บไว้เป็นรายการผู้สมัคร (candidate specs) สำหรับ Step 3

---

## Step 2 — กฎการตัดต่อ

### 1. ตัดเดดแอร์ในท่อนพูด
- `silencedetect=noise=-30dB:d=0.25` ตัดช่วงเงียบที่ยาวตั้งแต่ 0.25 วินาทีขึ้นไปภายในแต่ละเทค
- คง padding หัวและท้ายคัตไว้ **0.04–0.06 วินาที** เพื่อไม่กินพยางค์

### 2. ลด `"นะครับ"` แบบพอดี
- ลดคำลงท้าย *"นะครับ"* ได้ประมาณ **30–50%** เฉพาะจุดที่พูดซ้ำติดกันถี่เกินไป
- คงไว้ในช่วงเปิดคลิป จุดเน้นสำคัญ และปิดท้าย เพื่อให้น้ำเสียงยังสุภาพและเป็นธรรมชาติ

### 3. เลือกเทคดีที่สุดต่อประเด็น
- ประเด็นเดียวกันจะมีได้เพียง 1 เทคในคลิปสุดท้าย เลือกเทคที่ชัด ครบ และไม่ติดขัด

### 4. ตรวจและตัดเทคซ้ำที่ทับกัน (Duplicate Take Check) — ขั้นบังคับ
หลังตัดเสร็จ ให้ตรวจทุกประโยคในไทม์ไลน์ที่เรียงแล้ว:
- เทียบประโยคที่ถอดเสียงออกมาตามลำดับเวลา หากสองประโยคขึ้นต้นหรือมีคำซ้ำกันเกิน ~60% และอยู่ห่างกันไม่เกิน 5 วินาที ถือว่าเป็นเทคซ้ำ
- เก็บเทคที่ **ครบประโยคและฟังลื่นที่สุด** แล้วลบอีกเทคออกจากไทม์ไลน์ทั้งหมด (ทั้งเสียงและภาพ)
- ห้ามเหลือเสียงสองเทคที่ซ้อนกันในช่วงเดียวกัน

---

## Step 3 — ซับไตเติลและสเปกสินค้า

### 3.1 ซับไตเติลคำพูด (Verbatim, Word-Synced)
- **ข้อความต้องตรงกับคำที่พูดทุกคำ** ห้ามเรียบเรียง ตัดคำ เติมคำ หรือแก้ไวยากรณ์ให้สวยขึ้น
- แต่ละท่อนมี **2–3 คำ** ตามจังหวะที่พูดจริง
- ขึ้นและหายตรงกับ word timestamps จาก Whisper ที่ตรวจด้วยการฟังแล้ว (ไม่ใช่เวลาที่คำนวณจากความยาวตัวอักษร)
- ใช้แอนิเมชัน `Rising Blur-In` (`0.5s`)
- ไม่เกิน **20 ตัวอักษรต่อวินาที**

### 3.2 Key Spec Captions (สเปกสินค้า)
ใช้เฉพาะเมื่อจำเป็น เพื่อไม่ให้รบกวนคำพูดและไม่ให้ซ้ำกับซับ:
- **จำนวน:** ไม่เกิน **3 ครั้งต่อคลิป** และแต่ละครั้งไม่เกิน 1 บรรทัดสั้น
- **เวลา:** ขึ้นตรงช่วงที่ผู้พูดกำลังพูด **เหตุผลที่สนับสนุนสเปกนั้น** ไม่ขึ้นนำหรือทิ้งไว้ก่อนหรือหลังคำพูด
- **เนื้อหา:** เลือกเฉพาะตัวเลขหรือข้อเท็จจริงที่จับต้องได้และเป็นจุดขายจริง เช่น น้ำหนัก ความจุ แรงแม่เหล็ก ระยะส่ง
- **ห้ามซ้ำ:** ห้ามมีคำเดียวกับที่ซับพูดในช่วงเดียวกัน
- **ความยาว:** ไม่เกิน 7 วินาที และไม่เกิน 16–18 อักขระต่อบรรทัด
- ถ้าสเปกที่ดึงมาไม่มีเหตุผลรองรับในคำพูดช่วงนั้น **ไม่ต้องขึ้น**

### 3.3 Safe-Zone
- ตรวจด้วยสูตร `base_chars * (size * scale * 2.1) <= 860px` ทุกเซกเมนต์ก่อนเขียน `draft_info.json`
- เว้นขอบซ้ายขวาอย่างน้อย 10%

### 3.4 Typography & Layout (House Look)
- Font: `LINESeedSansTH_A_Bd.otf`, Alignment center, ไม่มี stroke และไม่มี background
- Shadow: สีดำ `#000000`, `angle: -45`, `distance: 5.0`, `diffuse ~0.0101–0.0107`, `alpha ~0.623–0.673`
- Hook Top: `size 28`, `scale 0.88`, ขาว, `(0.0, 0.665)`, 0–3 วินาที, ไม่เกิน 14 อักขระฐาน
- Hook Bottom: `size 18`, `scale 0.92`, เหลือง `#F0FF00`, `(0.0, 0.567)`, 0–3 วินาที, ไม่เกิน 18 อักขระฐาน
- Key Spec Captions: `size 17`, `scale 0.90`, ขาว, `(0.0, 0.567)`
- Subtitles: `size 15`, `scale 1.0`, ขาว, `(0.0, -0.3084)`

---

## Step 4 — การปรับแต่งภาพและเสียง

- **Adjust1 (Pocket LUT):** LUT `Pocket 3 D-Log M to Rec.709 V1.cube` ที่ความเข้มของ LUT **75–80%** (ค่าเริ่มต้น **78%**, `value ≈ 0.78`) ไม่ใช้ค่า 26–30% เดิมอีกต่อไป
  - HSL: `hsl_color_type: 9`, `custom_color: "#2d7166"`, `hue: 100`, `saturation: -61`, `lightness: 100`
  - เต็มความยาวคลิป
- **Vignette:** `effects_adjust_texture = 0.26` เต็มความยาวคลิป
- **Green Orange:** `value = 0.15` เต็มความยาวคลิป
- **Retouch (Track 0 ทุกคัต):** Native `type: "figure"` — `Whitening 0.25`, `Even 0.50`, `auto_beauty` base `0.0`, `algorithm_artifact_path: ""`
- **Keyframe ซูม:** `FreeCurveInOut` ช่วง `1.00x–1.17x` ตามคำพูดสำคัญ ค่าเวลาเป็น integer microseconds และใช้ Safe Clamping `|pos| <= scale - 1.0`
- **BGM:** `Retro Funk1095` `volume 0.018`
- **SFX:** `Finger patchon` และ `Snap Finger 1` (`1.0`) ที่จุดคัต, `Boom` (`0.343`) ที่ช็อตโชว์ฟีเจอร์, `click` (`0.549`) ที่จังหวะเปลี่ยนสเปก, `Pipipi` (`0.184`) ช่วง Outro/CTA

---

## Step 5 — Viewer Audit (ขั้นบังคับ ทำเองทุกครั้ง)

หลังประกอบไทม์ไลน์เสร็จ **ห้ามส่งงาน** จนกว่าจะผ่านรอบนี้ ให้เรนเดอร์เสียงแล้วฟังทวนอีกครั้งโดยสวมบทเป็นคนดู TikTok ที่เพิ่งเห็นสินค้านี้เป็นครั้งแรก และตอบคำถามต่อไปนี้:

1. **ฉันเห็นอะไรบ้าง?** ซับตรงกับที่ได้ยินทุกคำหรือไม่ มีคำซ้ำกันสองครั้งจากเทคที่ลอดมาหรือไม่
2. **มีตรงไหนที่ฟังแล้วสะดุดหรือยืดไหม?** มีเดดแอร์ที่ยังเหลือหรือจังหวะตัดที่ห้วนเกินไปหรือไม่
3. **สเปกที่ขึ้นมาช่วยให้ฉันเข้าใจเหตุผลมากขึ้นหรือรบกวน?** ขึ้นตรงกับคำที่พูดถึงหรือไม่ มีมากเกินไปหรือไม่
4. **ฉันอยากซื้อไหม?** 3 วินาทีแรกเปิดประเด็นชัดไหม จุดเด่นจับต้องได้ไหม และ CTA ชวนให้กดตะกร้าได้จริงไหม

**กฎการแก้:** ถ้าตอบข้อใดว่ามีปัญหา ให้แก้คัต ซับ หรือสเปกที่เกี่ยวข้อง แล้วทำ Viewer Audit รอบใหม่จนไม่มีข้อใดติดปัญหา

---

## Step 6 — QA Verification & Export (Cross-Platform)

- **โหมด Standalone FFmpeg:** เรนเดอร์ `1080×1920`, `60 fps`, `H.264 yuv420p`, `AAC 48 kHz` (`loudnorm=I=-14:TP=-1.5:LRA=7`) ด้วย `.ass` Rising Blur-In + LUT 78% (หากมีไฟล์ `.cube` ให้ผสม `lut3d` 78% กับต้นฉบับ 22%; หากไม่มีให้ใช้ `eq=contrast=1.06:saturation=1.10,vignette=PI/6.5`) แล้วตรวจด้วย `ffprobe`, `volumedetect` (`max_volume < -1.0 dBFS`) และ Contact Sheet 12 เฟรม
- **โหมด CapCut Desktop (ถ้าใช้):** รัน `capcut-cli lint "<project-dir>" -H --no-check-paths` ยืนยัน **`0 errors · 0 warnings`**
- ส่งสรุปให้ผู้ใช้: ไทม์ไลน์หลังตัด + เทคซ้ำที่ลบ, ผล Viewer Audit 4 ข้อ, รายการสเปกไม่เกิน 3 จุด, ค่า LUT/Color และผลตรวจสเปกไฟล์

---

## วิธีติดตั้ง (macOS & Windows)

1. บันทึกไฟล์นี้เป็น `SKILL.md` แล้ววางที่ `~/.agents/skills/tiktok-workflow-mode-b-v4/SKILL.md` (หรือ `~/.claude/skills/tiktok-workflow-mode-b-v4/SKILL.md`)
2. เครื่องมือพื้นฐาน: `ffmpeg` / `ffprobe`, Python 3.10+, `whisper` (หรือ `faster-whisper`) และฟอนต์ `LINESeedSansTH` (หรือ `Noto Sans Thai Bold`) — โหมด CapCut Desktop เป็นทางเลือกเสริมสำหรับเครื่องที่ติดตั้งไว้แล้ว
