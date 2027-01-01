---
name: tiktok-workflow-portable
description: ชุดสกิลตัดต่อคลิปรีวิวสินค้า TikTok / Reels 9:16 60fps แบบ Self-Contained (รองรับครบ Mode A ตัด B-Roll + ส่งบทพากย์, Mode B ใช้เสียงดิบคัดเหลือ 1 เทค, และ Mode B v2 + Hook Montage) ทำงานได้ทันทีทั้ง macOS และ Windows ด้วย FFmpeg + Whisper (+ โหมดเสริม CapCut Desktop) โดยไม่ต้องพึ่งพรีเซ็ตส่วนตัว, ไฟล์ LUT ลับ หรือเครื่องมือเฉพาะเครื่อง
version: 2.0
---

# `tiktok-workflow` v2.0 (Self-Contained Customer Kit — Mode A / Mode B / Mode B v2 HookMix)

ชุดสกิลตัดต่อคลิปรีวิวสินค้าแนวตั้ง **9:16 (`1080×1920`, `60fps`)** ที่ออกแบบให้ลูกค้าดาวน์โหลดไปรันได้ทันทีบนทั้ง **macOS และ Windows** รองรับครบทั้ง **2 เครื่องยนต์**:
- **Engine 1 — Standalone Universal (`FFmpeg + Whisper + Python`) [ค่าเริ่มต้น — รันได้ 100% ทุกเครื่อง]:** ไม่ต้องลง CapCut Pro, ไม่ต้องมีพรีเซ็ตหรือไฟล์ LUT ส่วนตัวจากเครื่องอื่น เรนเดอร์จบเป็น `1080×1920 60fps H.264 yuv420p + AAC 48kHz -14 LUFS` พร้อมลงทันที
- **Engine 2 — CapCut Desktop Mode (ทางเลือกสำหรับผู้ใช้ที่มี CapCut Desktop):** ตัดและจัดไทม์ไลน์ลงโปรเจกต์ CapCut เพื่อให้เปิดแต่งต่อได้ (ถ้าไม่มี `capcut-cli` หรือพรีเซ็ตส่วนตัว ให้สร้างสไตล์ตามค่าสี/ฟอนต์/เงาด้านล่าง หรือสลับใช้ Engine 1 โดยอัตโนมัติ ห้ามหยุดงาน!)

---

## 0. การเลือกโหมดอัตโนมัติ (3 Modes)

1. **Mode A — B-Roll / Script-First (~24–26 วิ):** เมื่อฟุตเทจเป็น B-Roll สินค้าไม่มีเสียงพูดหน้ากล้อง
   - แยกช็อตผ่าน FFmpeg Contact Sheet (`scale=216:384,tile=5x4`) แล้วร้อยเป็น Story Arc 5 ช่วง: **Hook (0–3s) → Problem/Use (3–8.5s) → Unbox (8.5–14.5s) → Features 360° (14.5–19.5s) → Lifestyle Outro (19.5–25s)** (ช็อตละ `0.7–3.0s`)
   - ปิดเสียงฟุตเทจต้นฉบับ + ส่งตาราง **บทพากย์ภาษาไทยซิงก์เวลา** ให้ผู้ใช้ไปอัดเสียง → เมื่อได้ไฟล์เสียงพากย์กลับมา ให้ซิงก์ภาพ 1-ต่อ-1 + ใส่ซับ `Rising Blur-In` ทันที
2. **Mode B — Raw Talking-Head (ใช้เสียงดิบ เหลือ 1 เทคคมๆ):** เมื่อผู้ใช้พูดหน้ากล้องเอง (มีพูดซ้ำ *"เอาใหม่"*, สะดุด, เดดแอร์)
   - ถอดเสียงด้วย Whisper `--word_timestamps True` + `silencedetect=noise=-30dB:d=0.18`
   - เก็บเฉพาะ **1 เทคที่ลื่นและมั่นใจที่สุดต่อประเด็น**, ตัดเทคเสียทิ้ง, ต่อรอยเสียงทุกจุดด้วย `acrossfade=d=0.010:c1=tri:c2=tri` (10ms) กันเสียงป๊อปคลิก
   - ใส่ Hook + Key Points (สเปกจริงไม่ซ้ำซับ) + ซับสั้น 2–3 คำ + สี + BGM/SFX จบพร้อมส่งออก
3. **Mode B v2 + Hook Montage (Tight Dead-Air + Balanced Filler Trim + Face Zoom + Viewer Audit):**
   - ตัดเดดแอร์ในท่อนพูดที่ยาว `≥ 0.25s` (คง padding หัว-ท้าย `0.04–0.06s`)
   - ลดคำลงท้าย *"นะครับ"* เฉพาะจุดที่ถี่ติดกัน (~30–50%) แต่คงไว้ในจังหวะสำคัญให้ฟังเป็นธรรมชาติ
   - เปิดหัวด้วย **Hook Montage 3–4 วิแรก** (ตัดยำช็อตเด็ด 4–5 ช็อตพร้อมเสียงเปิด J-Cut) + ซูมเคิร์ฟนุ่ม `1.00x ↔ 1.16x` แทร็กใบหน้า/สินค้า (Safe Clamping กันขอบดำ)
   - บังคับตรวจ **Viewer Audit 3 ข้อ** (ไม่พูดวน · ไม่สะดุด/ไม่อึดอัด · ดูแล้วอยากซื้อ) ก่อนส่งมอบ

---

## 1. House Look มาตรฐาน (Typography, Safe-Zone & Color Grade)

- **ฟอนต์:** `LINESeedSansTH_A_Bd.otf` / `LINESeedSansTH_Bd.ttf` (หากเครื่องลูกค้าไม่มี ให้ใช้ **Noto Sans Thai Bold** อัตโนมัติและแจ้งผู้ใช้)
- **กฎ Safe-Zone (ห้ามล้นจอ 9:16):** เว้นขอบซ้าย-ขวา ≥ 10% (`base_chars * (size * scale * 2.1) <= 860px`)
  - **Hook Top (`0–3s`):** ขาว `#FFFFFF`, `y = 17%` (CapCut `y=0.665`), `≤ 14` อักขระฐาน
  - **Hook Bottom (`0–3s`):** เหลือง `#F0FF00`, `y = 22%` (CapCut `y=0.567`), `≤ 18` อักขระฐาน
  - **Key Points (สเปกสินค้าจริงไม่ซ้ำซับ):** ขาว `#FFFFFF`, `y = 22%`, `≤ 16–18` อักขระฐาน, ยาว `≤ 7s`
  - **Subtitles (`0s–จบ`):** ขาว `#FFFFFF` เงาชัด ไม่มีกล่องดำ, โซนล่าง `y = 65%` (CapCut `y=-0.3084`), **2–3 คำ/จังหวะ**, `≤ 20 chars/sec`, เอฟเฟกต์ `Rising Blur-In` (`\fad(150,50)\blur2\t(0,150,\blur0)`)
- **Color Grade (Standalone FFmpeg Fallback เมื่อไม่มีไฟล์ `.cube` LUT):**
  - หากผู้ใช้มีไฟล์ `.cube` LUT → ใช้ `lut3d=file='<lut.cube>'` ผสมที่ความเข้มตามต้องการ
  - หากไม่มี LUT → ใช้ฟิลเตอร์โทนอุ่น-ทีลคลีน + Vignette:
    ```text
    eq=contrast=1.06:saturation=1.10:brightness=0.02,colorbalance=rs=0.03:gs=0.01:bs=-0.03:rm=0.02:bm=-0.02,vignette=PI/6.5
    ```
- **Audio Mix (`-14 LUFS`, 48kHz Stereo, Peak `< -1.0 dBFS`):**
  - เสียงพูดหลัก: `loudnorm=I=-14:TP=-1.5:LRA=7`
  - BGM: วางไฟล์เพลงของลูกค้าที่ `-22 dB` หรือสังเคราะห์ Funk/Lo-Fi Groove เบาๆ ด้วย Python (EQ กดย่าน `2.2 kHz` ลง `-5 dB`)
  - SFX (`Snap` / `Pop` / `Whoosh` / `Ding`): วางรับจุดคัตสำคัญ ห้ามซ้อนกันในวินาทีเดียว

---

## 2. คำสั่งเรนเดอร์ Standalone 60fps & QA Gate (macOS & Windows)

```bash
# 1) สร้าง Contact Sheet ตรวจฟุตเทจดิบ
ffmpeg -y -i raw.mp4 -vf "fps=0.5,scale=216:384,tile=5x4" -frames:v 1 out/raw_sheet.jpg

# 2) ถอดเสียงระดับคำด้วย Whisper
whisper raw.mp4 --model small --language th --word_timestamps True --output_format json --output_dir out/transcript

# 3) ส่งออก 1080x1920 60fps H.264 yuv420p + ซับ .ass + -14 LUFS
ffmpeg -y -i out/edited_video.mp4 -i out/edited_audio.wav \
  -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=60,eq=contrast=1.06:saturation=1.10:brightness=0.02,vignette=PI/6.5,ass='out/subs.ass'" \
  -af "loudnorm=I=-14:TP=-1.5:LRA=7,alimiter=limit=0.84" \
  -c:v libx264 -crf 17 -pix_fmt yuv420p -color_range tv -colorspace bt709 \
  -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart out/final_tiktok_60fps.mp4

# 4) ตรวจสเปกและระดับเสียงก่อนส่งมอบ
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,pix_fmt,r_frame_rate,sample_rate -of default=noprint_wrappers=1 out/final_tiktok_60fps.mp4
ffmpeg -i out/final_tiktok_60fps.mp4 -af volumedetect -f null - 2>&1 | grep -E "max_volume|mean_volume"
```

**เกณฑ์ผ่าน QA ก่อนส่งมอบ:** `1080×1920`, `60fps`, `H.264 yuv420p`, `AAC 48kHz`, `max_volume < -1.0 dBFS`, ซับตรงคำพูดไม่ล้นขอบ, และผ่านการตรวจ Contact Sheet 12 เฟรมด้วยตาจริง
