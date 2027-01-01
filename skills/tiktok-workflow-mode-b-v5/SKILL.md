---
name: tiktok-workflow-mode-b-v5
description: >
  Thai TikTok voiceover-driven product reel workflow (Mode B v5.1 Self-Contained — macOS & Windows): VO-First + 5-Shot
  Video Hook Montage (0.00–2.80s) + High-Res Dark-Glass Research Infographic PNG Cards + Unmuted Real Demo PiP on 9:16
  B-Roll + Verbatim Word-Synced Rising Blur-In Subtitles + ≤3 Reason-Backed Spec Captions + 78% LUT/Color Grade +
  Mandatory 4-Point Viewer Audit. Runs standalone with FFmpeg + Whisper + Chrome/HTML on macOS & Windows, plus optional CapCut Desktop mode.
version: 5.1
---

# tiktok-workflow — Mode B v5.1 (Self-Contained: VO HookMix + Research Cards + Demo PiP)

> v5.1 Self-Contained อัปเกรดให้ลูกค้าทุกเครื่อง (**macOS & Windows**) รันได้ทันทีโดยไม่ต้องมีพรีเซ็ต CapCut ส่วนตัว (ใช้ได้ทั้ง **Standalone FFmpeg + Whisper + HTML Dark-Glass Cards** และ **โหมดเสริม CapCut Desktop**):
> 1. **Video-Only Montage Hook (0.00–2.80 วิ):** ตัดยำ 5 ช็อตไฮไลต์เด็ด (`0.55–0.60 วิ/ช็อต`) เปิดหัวหยุดนิ้วทันที
> 2. **VO-First 2-Step & Long-Form Spec Support (≤ 60 วิ):** วางโครง+บทพากย์ก่อน หรือรับไฟล์เสียงพากย์มาหั่นเทคซ้ำ + เดดแอร์ `≥ 0.25 วิ` พร้อมซิงก์ภาพ 1-ต่อ-1
> 3. **Research Graphic Cards (ภาพประกอบสเปกจากการรีเสิร์ช):** ฝังเทมเพลต HTML Dark-Glass (`1840×840` พื้นโปร่งใส) สำหรับเรนเดอร์เป็น PNG วางโซนบน `y = 24%` ประกอบสเปกที่มองไม่เห็นด้วยตาเปล่า
> 4. **Real Demo PiP (แทรกคลิปพิสูจน์จริงแบบไร้ขอบดำ):** วางคลิปทดสอบจริง (`scale 0.90`, `vol 1.0`) เป็น PiP บนพื้นหลัง B-Roll เต็มจอ 9:16

---

## Prompt Template

```text
ใช้สกิล tiktok-workflow-mode-b-v5 (v5.1 Self-Contained: Hook ยำ 5 ช็อต + พากย์ทับ B-Roll ซิงก์ 1-ต่อ-1 + การ์ดกราฟิกสเปก Dark-Glass PNG + แทรกคลิปทดสอบจริง PiP + ซับ Verbatim + สเปกไม่เกิน 3 จุด + Viewer Audit 4 ข้อ) ตัดคลิปรีวิวสินค้าจาก "<โฟลเดอร์ฟุตเทจ หรือชื่อโปรเจกต์ CapCut>" ครับ
```

---

## Prerequisites & Dual-Engine Mode (macOS & Windows)

1. **โหมดหลัก — Standalone Universal (`FFmpeg + Whisper + Chrome/Playwright หรือ PIL`):**
   - ทำงานได้ทันทีทั้ง macOS & Windows ไม่อิงพรีเซ็ต CapCut ส่วนตัว, `capcut-cli`, หรือไฟล์ LUT ลับ
   - คอมโพสิตรวม Hook 5 ช็อต + B-Roll + การ์ด Dark-Glass PNG (`overlay=(W-w)/2:H*0.18`) + คลิป Demo PiP (`scale=972:-1,overlay=(W-w)/2:(H-h)/2`) + ซับ `.ass` Rising Blur-In + เสียง `-14 LUFS` ด้วย FFmpeg
2. **โหมดเสริม — CapCut Desktop Mode (เมื่อระบุโปรเจกต์ CapCut):**
   - ตรวจ `capcut-cli diagnose "<project-dir>" -H` (`Editor: not detected`, `Diverged: no`) + สำรอง `draft_info.json` + ซิงก์ครบ 3 เป้าหมาย (`draft_info.json`, `template-2.tmp`, `Timelines/<id>/draft_info.json`)
   - หากมี preset/LUT ส่วนตัวให้โคลนใช้ หากไม่มีให้ใช้ค่าสเปกมาตรฐานใน Step 3–4 แทนโดยไม่ error

---

## Step 1 — สำรวจภาพดิบ ระบุรุ่นสินค้าจริง และวิเคราะห์เสียง

1. อ่าน `materials.videos` และ `materials.audios` (ตรวจ `volumedetect` ทุกคลิปเพื่อแยก B-Roll เงียบ กับคลิปทดสอบเสียงจริง เช่น `เสียงจากไมค์.mp4`)
2. สร้าง Contact Sheets ราย 1–3 วินาทีด้วย `ffmpeg` (`scale=216:384,tile=colsxrows`) และดึงเฟรมความละเอียดสูง (High-Res) บริเวณฉลากรุ่นสินค้า/พอร์ต/รายละเอียดสำคัญ เพื่อตรวจรุ่นและสเปกโรงงานที่แท้จริงผ่าน `search_web`
3. เมื่อมีเสียงพากย์ (`Voiceover*` / `type == "record"`):
   - แปลงเป็น WAV 16kHz + MP3 แล้ว **ฟังเสียงจริงเต็มไฟล์ด้วย `read_file`**
   - รัน `silencedetect=noise=-30dB:d=0.12` (และ `d=0.06` บริเวณรอยต่อคำละเอียด) เพื่อหาขอบเขตคำพูดระดับมิลลิวินาที
   - ระบุและทำเครื่องหมายตัดเทคซ้ำทั้งหมด (`"เอาใหม่"`, `"ไม่ใช่ ไม่เอา"`, พูดติดขัด, คำขึ้นต้นซ้ำซ้อน, เดดแอร์ `≥ 0.25s`)

---

## Step 2 — โครงสร้างการตัดต่อ (Hook ยำวิดีโอ + ตัดเทคซ้ำ + Demo PiP)

### 1. Video-Only Highlight Montage Hook (`0.00s – 2.75/2.80s`)
- ดึง **5 ช็อตไฮไลต์ที่สวยและสื่อจุดขายชัดที่สุด** จากคลิปทั้งหมดมาตัดยำต่อเนื่อง **ช็อตละ `0.55–0.60 วิ`** (เช่น Hero Macro → จุดเด่น/ดีเทล → การใช้งานจริง → ฟีเจอร์เด็ด → ภาพจบสวยๆ)
- วาง Hook บน (`size 28`, `scale 0.88`, ขาว, `y=0.665`) + Hook ล่าง (`size 18`, `scale 0.92`, เหลือง `#F0FF00`, `y=0.567`) เฉพาะช่วง Hook
- ปั๊ม SFX เปิดจังหวะ: `Finger patchon` (`0.00s`) → `Snap Finger 1` (`0.55s`, `1.65s`)

### 2. การหั่นเสียงพากย์ (`Voiceover*`) & Duplicate Take Check
- ตัดเดดแอร์ที่ยาว `≥ 0.25s` ออกทั้งหมด คง padding หัว-ท้าย **`0.04–0.06s`** เพื่อไม่เฉือนพยางค์
- ตัดเทคซ้ำที่ทับประเด็นเกิน ~60% หรือเทคที่พูดสะดุดทิ้งทั้งหมด เก็บเฉพาะเทคที่ชัดและลื่นที่สุด
- บูสต์ระดับเสียงพากย์ให้สม่ำเสมอ (`vol ≈ 2.43` เมื่ออัดดิบที่ประมาณ `-34 dB`) ให้บาลานซ์กับคลิปทดสอบเสียงจริงและ BGM
- มิวต์ Track 0 (`attribute: 1`, `volume: 0.0`) เพื่อให้เสียงพากย์ใสไม่มีเสียงห้องแทรก

### 3. ซิงก์ภาพ 1-ต่อ-1 + Real Demo PiP
- วาง B-Roll บน Track 0 ให้ภาพตรงกับสิ่งที่กำลังพากย์ทุกประโยค (ความยาวรวมรองรับทั้ง ~22–26 วิ และคลิปรีวิวสเปกจัดเต็มไม่เกิน **60 วินาที**)
- หากมีคลิปทดสอบเสียง/หน้าจอจริง (เช่น `เสียงจากไมค์.mp4` 16:9): วาง B-Roll เต็มจอ 9:16 ไว้บน Track 0 (ปิดเสียง) แล้ววางคลิปทดสอบจริงบน **Overlay Track** (`scale: 0.90`, `y: 0.06`, `volume: 1.0`) เพื่อไร้ขอบดำบน-ล่าง พร้อมซับตรงคำพูดจริง 100%

---

## Step 3 — Research Graphic Cards (เทมเพลต Dark-Glass Infographic PNG พร้อมใช้)

เมื่อผู้พูดอธิบายสเปกที่มองไม่เห็นจากฟุตเทจโดยตรง (เช่น Polar Pattern, ปุ่มมัลติฟังก์ชัน, การรองรับเครื่อง/ประกันศูนย์):
- สร้างการ์ด **Dark-Glass Infographic PNG** (`1840×840`, พื้นหลังโปร่งใส, ฟอนต์ `LINESeedSansTH` หรือ `Noto Sans Thai Bold`) ด้วย HTML + Headless Chrome screenshot (`--default-background-color=00000000`) หรือ Python PIL:
```html
<!-- gfx_card.html (1840x840 transparent dark-glass spec card) -->
<div style="width:1760px;margin:40px auto;padding:48px 56px;border-radius:42px;background:rgba(15,23,42,0.84);border:3px solid rgba(255,255,255,0.28);box-shadow:0 28px 64px rgba(0,0,0,0.45);color:#fff;font-family:'LINESeedSansTH','Noto Sans Thai',sans-serif;">
  <div style="font-size:38px;color:#38BDF8;font-weight:800;margin-bottom:16px;">SPEC OVERVIEW</div>
  <div style="font-size:66px;font-weight:800;line-height:1.25;">รับเสียงรอบทิศทาง 360° · ตัดเสียงรบกวน AI</div>
  <div style="display:flex;gap:24px;margin-top:34px;font-size:40px;color:#E2E8F0;">
    <span style="padding:14px 28px;border-radius:20px;background:rgba(255,255,255,0.12);">แบตอึด 24 ชม.</span>
    <span style="padding:14px 28px;border-radius:20px;background:rgba(255,255,255,0.12);">ระยะรับส่ง 100 ม.</span>
    <span style="padding:14px 28px;border-radius:20px;background:rgba(255,255,255,0.12);">ประกันศูนย์ 1 ปี</span>
  </div>
</div>
```
- วางโซนบน `y = 24%` (`scale = 0.86`) ไม่ให้ชน `Key Points`, `Hook (0.00–2.80s)`, `Subtitles` หรือช่วง Demo PiP

---

## Step 4 — ซับ Verbatim, สเปกไม่เกิน 3 จุด, สี LUT 78% และโมชัน

### 4.1 ซับไตเติล Verbatim (`Rising Blur-In 0.5s`)
- ตรงคำพูดจริงทุกคำทั้งเสียงพากย์และคลิปทดสอบจริง (ห้ามเรียบเรียงใหม่)
- แบ่งช่วงละ **2–3 คำ** (`size 15`, `scale 1.0`, `y=-0.3084`, ไม่เกิน `20 chars/s`, ไม่มีซับทับกัน)

### 4.2 Key Spec Captions (ไม่เกิน 3 จุดตรงเหตุผล)
- จำกัด **สูงสุด 3 จุดต่อคลิป** (`size 17`, `scale 0.90`, ขาว, `y=0.567`, ไม่เกิน 7 วินาทีต่อจุด)
- ขึ้นเฉพาะช่วงที่เสียงพูดกำลังอธิบายเหตุผลรองรับสเปกนั้น และห้ามใช้คำซ้ำกับซับในช่วงเดียวกัน
- ตรวจ Safe-Zone อัตโนมัติทุกข้อความ: `base_chars * (size * scale * 2.1) <= 860px`

### 4.3 Color, Retouch, Slow Zoom & Audio
- **Adjust1:** Pocket 3 D-Log M LUT **`78%` (`value: 0.78`)** + HSL (`#2d7166`, `hue 100`, `sat -61`, `light 100`) เต็มความยาวคลิป
- **Vignette `26`** (`0.26`) + **Green Orange `15`** (`0.15`) เต็มความยาวคลิป
- **Native Retouch (`type: "figure"`):** `Whitening 0.25`, `Even 0.50`, `auto_beauty 0.0` ผูกเข้า `extra_material_refs` ของทุกวิดีโอเซกเมนต์บน Track 0
- **Slow Zoom (`FreeCurveInOut`):** ใส่ `common_keyframes` (`KFTypeScaleX/Y`, Bezier handle `±0.42 * dur_us`) สลับซูมเข้า-ออกนุ่มๆ `1.00 ↔ 1.06` ในช็อตเล่าเรื่อง (≥ 2.2s)
- **BGM & SFX:** `Retro Funk1095` (`0.018`, ลูปเนียนถ้าคลิป > ความยาวเพลง) + `Finger patchon`, `Snap Finger 1`, `click`, `Boom`, `Pipipi` ตามจุดเปลี่ยนเรื่อง

---

## Step 5 — Viewer Audit 4 ข้อ (บังคับฟังเสียงจริงที่ตัดแล้วก่อนส่ง)

เรนเดอร์ไฟล์เสียงรวมหลังตัด (`audit_vo.mp3`) แล้ว **ฟังทวนด้วย `read_file` เองทุกครั้ง** ก่อนเขียนไทม์ไลน์สุดท้ายและตรวจครบ 4 ข้อ:
1. **พูดวน / ซ้ำประเด็นไหม?** — ไม่มีเทคซ้ำหรือคำซ้อนหลงเหลือ
2. **ฟังแล้วปวดหัว / สะดุด / เฉือนคำไหม?** — รอยตัดทุกจุดครบพยางค์ ไม่มีคำขาด ไม่มีเดดแอร์ยืดเยื้อ ระดับเสียงพากย์และเสียง Demo บาลานซ์กัน
3. **ดูแล้วอยากซื้อไหม?** — Hook ยำ 5 ช็อตดึงตาใน 3 วิแรก, เห็นภาพ/กราฟิกสเปกชัด, ได้ยิน/เห็นผลลัพธ์จริง, ปิด CTA ชวนกดตะกร้าได้จริง
4. **ซับตรงคำพูด + สเปกไม่เกิน 3 จุดตรงเหตุผล + Pocket LUT 78% + ไม่ล้นจอไหม?** — ผ่านเช็กอัตโนมัติครบทุกข้อ

---

## Step 6 — QA Verification & Export (macOS & Windows)

- **โหมด Standalone FFmpeg:** ส่งออก `1080×1920`, `60fps`, `H.264 yuv420p`, `AAC 48kHz` (`-14 LUFS`, `max_volume < -1.0 dBFS`) ตรวจ `ffprobe` + Contact Sheet ยืนยันการ์ด PNG และ Demo PiP ไม่บังซับ
- **โหมด CapCut Desktop (ถ้าใช้):** รัน `capcut-cli lint "<project-dir>" -H --no-check-paths` และ `diagnose` ยืนยัน **`0 errors · 0 warnings`** และ **`Diverged: no`**

---

## วิธีติดตั้ง (macOS & Windows)

1. บันทึกไฟล์นี้เป็น `SKILL.md` ที่ `~/.agents/skills/tiktok-workflow-mode-b-v5/SKILL.md` (หรือ `~/.claude/skills/tiktok-workflow-mode-b-v5/SKILL.md`)
2. เครื่องมือพื้นฐาน: `ffmpeg` / `ffprobe`, Python 3.10+, `whisper`, Google Chrome (สำหรับเรนเดอร์การ์ด PNG) และฟอนต์ `LINESeedSansTH` (หรือ `Noto Sans Thai Bold`) — โหมด CapCut Desktop เป็นทางเลือกเสริม
