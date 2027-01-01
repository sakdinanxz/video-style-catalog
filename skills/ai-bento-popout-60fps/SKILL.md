---
name: ai-bento-popout-60fps
description: สร้างคลิปพูดหน้ากล้องแนวตั้ง 9:16 60fps สไตล์ AI Talking-Head Bento Pop-Out (พื้นขาวลายตาราง 56px #F7F8FA + กรอบคนพูดขอบมน 44px + AI Matting RobustVideoMatting ONNX ซ้อน 2 เลเยอร์ให้หัวทะลุกรอบ 3D ไร้ขอบดำ + ช่วงเปิด Dark Swiss-Tech Command Deck ธีมฟ้า #0084FF + การ์ด Bento UI ซิงก์คำพูด + ซับ LINESeedTH เบลอเฟดลอยขึ้น 11px->0px ทีละ 1–2 คำ เน้นคำสำคัญสีฟ้า #5CC8FF + ตัดคำพูดผิด 10ms acrossfade + -14 LUFS) ครบจบในไฟล์เดียว ใช้ได้ทั้ง macOS และ Windows
version: 2.0
---

# `ai-bento-popout-60fps` v2.0 — Self-Contained Talking-Head Bento 3D Pop-Out Kit

คู่มือและแม่แบบสำเร็จรูปสำหรับผลิตคลิปพูดหน้ากล้องแนวตั้ง **9:16 (1080×1920 · 60fps)** สไตล์ **AI Talking-Head Bento Pop-Out** ให้ภาพ ลำดับเลเยอร์ โทนสี การ์ด Bento และซับไทยตรงมาตรฐานคลิปตัวอย่างบน Video Style Catalog 100% — **ครบจบในไฟล์ `.md` เดียว ไม่ต้องลงสกิลเสริมแยก** และทำงานได้ทั้ง **macOS (MacBook)** และ **Windows**

---

## 0. การตรวจความพร้อมก่อนเริ่มงาน (macOS & Windows)

ตรวจเครื่องมือที่ต้องใช้ (ห้ามติดตั้งแพ็กเกจแบบ global เงียบๆ — ใช้ `.venv` และ `node_modules` ในโฟลเดอร์โปรเจกต์เท่านั้น):
- **Node.js >= 18** + `npx hyperframes` (หรือติดตั้งในโปรเจกต์)
- **FFmpeg & FFprobe** (ต้องอยู่ใน PATH)
- **Python 3.10–3.12** สำหรับรัน RobustVideoMatting ONNX (`pip install onnxruntime opencv-python numpy` ใน `.venv` ของโปรเจกต์)
- **Whisper** (`whisper` หรือ `whisper-cli`) สำหรับถอดเสียงระดับคำ (word-level timestamps)
- **ฟอนต์ไทย:** `LINE Seed Sans TH Bold` (`LINESeedSansTH_Bd.ttf` หรือ `LINESeedSansTH_A_Bd.otf`) วางไว้ใน `assets/fonts/` — ถ้าไม่มีให้ใช้ `Noto Sans Thai Bold` หรือ `Sarabun Bold` แทนและรายงานผู้ใช้

---

## 1. Visual Style DNA & พิกัด Layout มาตรฐาน (1080 × 1920 · 60fps)

ห้ามเดาพิกัดหรือเปลี่ยนพาเลตสีโดยไม่ได้รับคำสั่ง — ใช้ค่ามาตรฐานนี้ทุกโปรเจกต์:

### 1.1 พาเลตสีหลัก
- **พื้นหลังลายตาราง:** `#F7F8FA` + เส้นตารางระยะ `56px × 56px` สี `rgba(15, 23, 42, 0.048)`
- **สีฟ้าแบรนด์หลัก:** `#0084FF` (gradient จบ `#0066E6`), สีฟ้าสว่าง `#38BDF8`, สีฟ้าเน้นซับ `#5CC8FF`
- **การ์ดโหมดมืด (Opening Command Deck):** พื้น `#0E1117` ถึง `#111318`, ขอบ `rgba(255,255,255,0.10)`, เงา `0 28px 70px rgba(15,23,42,0.22)`
- **การ์ดโหมดสว่าง (Bento Cards `#1–#4`, Fan Cards):** พื้น `#FFFFFF`, ขอบ `1.5px solid rgba(15,23,42,0.08)`, เงา `0 24px 60px rgba(15,23,42,0.10)`
- **ข้อความ:** `#0F172A` (บนพื้นขาว), `#F8FAFC` (บนการ์ดมืด)

### 1.2 พิกัดโซนภาพ (1080 × 1920)
- **โซนการ์ด Bento ด้านบน:** `top: 192px; left: 80px; width: 920px; height: 530px;` (`z-index: 15`)
- **โซนกรอบคนพูดด้านล่าง (Layer 1 — ถูกตัดขอบมน):**
  - `top: 930px; left: 80px; width: 920px; height: 830px; border-radius: 44px; overflow: hidden;` (`z-index: 10`)
  - ขยายวิดีโอคนพูดให้ **ศีรษะและผมล้นเหนือขอบ `top: 930px` ขึ้นไป `90–160px`** (จัดตำแหน่ง `object-position` หรือ `transform` ให้ใบหน้าเด่นอยู่ช่วง `Y = 820..1240px`)
- **โซนหัวทะลุกรอบ 3D (Layer 2 — เฉพาะส่วนหัวและผมที่เจาะ Alpha):**
  - ตำแหน่งและขนาด **ตรงกับวิดีโอคนพูดใน Layer 1 ทุกพิกเซล** แต่วาง **นอก** กล่อง `overflow: hidden` (`z-index: 25`)
  - ใช้ `clip-path: inset(-260px 0 42% 0)` เพื่อให้แสดงเฉพาะครึ่งบน (ศีรษะ/ผมที่ทะลุขอบบนของกรอบ) ไม่ทับซ้อนลำตัวด้านล่าง จึง **ไม่มีขอบดำ (Zero Dark Halo)** และขอบมนด้านซ้าย/ขวา/ล่างยังคงความคมกริบ!
- **โซนซับไทย (Blur-Rise Subtitle):** `top: 1415px` (`~73.7%`, วางบนช่วงอกคนพูด หลบใบหน้าและหลบการ์ดด้านบน) (`z-index: 40`)

---

## 2. ขั้นตอนที่ 1: ตัดคำพูดผิดระดับ 10ms + ถอดซับคำต่อคำ + มาสเตอร์ -14 LUFS

1. **ถอดเสียงระดับคำ (Word-Level Timestamps):**
   ```bash
   whisper "<input_video.mp4>" --language th --word_timestamps True --output_format json --output_dir work/
   ```
   ตรวจสอบคำพูดผิด, คำซ้ำ, หรือเดดแอร์ (> 0.25 วินาที) จาก `work/<name>.json`
2. **ตัดต่อและเชื่อมรอยต่อเสียงเนียนระดับ 10ms (`acrossfade`) + ปรับความดัง `-14 LUFS`:**
   - ตัดเฉพาะช่วงพูดจริง (`keep_segments`) แล้วต่อด้วย FFmpeg `acrossfade=d=0.010` (10ms) เพื่อไม่ให้เกิดเสียงคลิกที่รอยต่อ
   - มาสเตอร์วิดีโอต้นฉบับที่ตัดแล้วเป็น **60fps constant frame rate** + เสียง **AAC 48 kHz, -14 LUFS, true peak <= -1.5 dBFS**:
   ```bash
   ffmpeg -y -i work/stitched_raw.mp4 \
     -vf "fps=60,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920" \
     -c:v libx264 -crf 16 -pix_fmt yuv420p \
     -af "loudnorm=I=-14:TP=-1.5:LRA=9" -c:a aac -b:a 192k -ar 48000 \
     assets/speaker_clean.mp4
   ```
3. **ถอด Word-Level JSON รอบสุดท้ายจาก `assets/speaker_clean.mp4`** เพื่อสร้าง `data/captions.json` แบ่งทีละ **1–2 คำ** พร้อมฟิลด์ `"highlight": true` สำหรับคำสำคัญ (สีฟ้า `#5CC8FF`)

---

## 3. ขั้นตอนที่ 2: AI Matting หัวทะลุกรอบ 3D (RobustVideoMatting ONNX — Mac & Windows)

ติดตั้งสภาพแวดล้อมเฉพาะในโฟลเดอร์โปรเจกต์ (ห้ามติดตั้ง global):
```bash
python3 -m venv .venv
# macOS/Linux:
.venv/bin/pip install onnxruntime opencv-python numpy
# Windows PowerShell:
# .\.venv\Scripts\pip.exe install onnxruntime opencv-python numpy
```

สร้างและรัน **`scripts/rvm_matte.py`** เพื่อดาวน์โหลดโมเดล `rvm_mobilenetv3_fp32.onnx` อัตโนมัติ และสร้างไฟล์ **`assets/speaker_alpha.mp4`** (Luma Alpha Matte 60fps ตรงเฟรมกับ `assets/speaker_clean.mp4` 100% — ใช้คู่กับ Canvas Compositor เพื่อความเสถียร 100% ทั้ง macOS และ Windows ไม่มีปัญหา VP9 Alpha):

```python
#!/usr/bin/env python3
"""
Cross-platform RobustVideoMatting (RVM ONNX) generator for 3D Head Pop-Out.
Outputs assets/speaker_alpha.mp4 (grayscale matte synced frame-for-frame with assets/speaker_clean.mp4).
"""
import urllib.request
from pathlib import Path
import cv2
import numpy as np
import onnxruntime as ort

MODEL_URL = "https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_mobilenetv3_fp32.onnx"
MODEL_PATH = Path("work/rvm_mobilenetv3_fp32.onnx")


def ensure_model():
    MODEL_PATH.parent.mkdir(parents=True, exist_ok=True)
    if not MODEL_PATH.exists():
        print("Downloading rvm_mobilenetv3_fp32.onnx...")
        urllib.request.urlretrieve(MODEL_URL, MODEL_PATH)


def run_matte(in_video: str, out_alpha: str, downsample_ratio: float = 0.25):
    ensure_model()
    providers = ["CoreMLExecutionProvider", "CUDAExecutionProvider", "CPUExecutionProvider"]
    avail = [p for p in providers if p in ort.get_available_providers()] or ["CPUExecutionProvider"]
    sess = ort.InferenceSession(str(MODEL_PATH), providers=avail)

    cap = cv2.VideoCapture(in_video)
    fps = cap.get(cv2.CAP_PROP_FPS) or 60.0
    w = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    h = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

    fourcc = cv2.VideoWriter_fourcc(*"mp4v")
    tmp_out = str(Path(out_alpha).with_suffix(".raw.mp4"))
    writer = cv2.VideoWriter(tmp_out, fourcc, fps, (w, h))

    rec = [np.zeros([1, 1, 1, 1], dtype=np.float32)] * 4
    dsr = np.array([downsample_ratio], dtype=np.float32)

    idx = 0
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB).astype(np.float32) / 255.0
        src = np.transpose(rgb, (2, 0, 1))[None, ...]  # [1, 3, H, W]
        _, pha, *rec = sess.run(
            [],
            {"src": src, "r1i": rec[0], "r2i": rec[1], "r3i": rec[2], "r4i": rec[3], "downsample_ratio": dsr},
        )
        alpha = np.clip(pha[0, 0] * 255.0, 0, 255).astype(np.uint8)
        # Mild feather + fringe cleanup so hair pop-out has ZERO dark halo on #F7F8FA grid!
        alpha = cv2.GaussianBlur(alpha, (3, 3), 0)
        writer.write(cv2.cvtColor(alpha, cv2.COLOR_GRAY2BGR))
        idx += 1
        if idx % 120 == 0:
            print(f"Matted {idx} frames...")

    cap.release()
    writer.release()

    # Re-encode as crisp H.264 yuv420p for exact frame-seeking in HyperFrames
    import subprocess
    subprocess.run(
        ["ffmpeg", "-y", "-i", tmp_out, "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", out_alpha],
        check=True,
    )
    Path(tmp_out).unlink(missing_ok=True)
    print(f"✅ Saved alpha matte ({idx} frames) -> {out_alpha}")


if __name__ == "__main__":
    run_matte("assets/speaker_clean.mp4", "assets/speaker_alpha.mp4")
```

> **Fallback หากเครื่องลูกค้าไม่มี `onnxruntime`:** ใช้ `mediapipe` (`SelfieSegmentation`) หรือ `rembg` แทนเพื่อสร้าง `assets/speaker_alpha.mp4` ในรูปแบบเดียวกัน แล้วรายงานผู้ใช้

---

## 4. ขั้นตอนที่ 3: โครงสร้าง HyperFrames + GSAP Blueprint (ก๊อปใช้ตรงตามหน้าเว็บ 100%)

### 4.1 พื้นหลังลายตาราง 56px + กรอบคนพูด 2-Layer 3D Pop-Out (HTML + CSS)
```css
/* พื้นหลังลายตารางสีขาว #F7F8FA (56px x 56px) */
#root {
  position: relative;
  width: 1080px;
  height: 1920px;
  overflow: hidden;
  background-color: #F7F8FA;
  background-image:
    linear-gradient(to right, rgba(15, 23, 42, 0.048) 1.5px, transparent 1.5px),
    linear-gradient(to bottom, rgba(15, 23, 42, 0.048) 1.5px, transparent 1.5px);
  background-size: 56px 56px;
  font-family: 'LINESeedSansTH', 'Noto Sans Thai', sans-serif;
}

/* Layer 1: กรอบคนพูดขอบมน (ตัดขอบซ้าย/ขวา/ล่างเรียบเนียน) */
.speaker-card {
  position: absolute;
  left: 80px;
  top: 930px;
  width: 920px;
  height: 830px;
  border-radius: 44px;
  overflow: hidden;
  box-shadow: 0 28px 70px rgba(15, 23, 42, 0.14);
  z-index: 10;
}

/* วิดีโอคนพูดในกรอบ (ดันขึ้นด้านบนเล็กน้อยให้หัวทะลุขอบบน 110px) */
.speaker-video-base {
  position: absolute;
  left: 0;
  top: -130px;
  width: 920px;
  height: 1040px;
  object-fit: cover;
}

/* Layer 2: Canvas หัวทะลุกรอบ 3D (วางพิกัดเดียวกับวิดีโอ แต่ตัดเฉพาะช่วงหัวด้านบน!) */
.speaker-head-popout {
  position: absolute;
  left: 80px;
  top: 800px; /* 930 - 130 ตรงกับ .speaker-video-base ทุกพิกเซล! */
  width: 920px;
  height: 1040px;
  clip-path: inset(0 0 58% 0); /* โชว์เฉพาะหัวและไหล่ช่วงบน -> ไร้ขอบดำ 100%! */
  pointer-events: none;
  z-index: 25;
}
```

**Compositor Script (อัปเดตทุกเฟรมตาม HyperFrames timeline โดยไม่ใช้ `play()`/`pause()`):**
```js
// วาดเฉพาะพิกเซลคนพูดจาก speaker_clean.mp4 คูณกับค่า alpha จาก speaker_alpha.mp4 ลงบน canvas หัวทะลุกรอบ
function drawHeadPopout(ctx, colorVid, alphaVid, w, h) {
  ctx.clearRect(0, 0, w, h);
  ctx.globalCompositeOperation = "source-over";
  ctx.drawImage(colorVid, 0, 0, w, h);
  // ใช้ alpha matte ตัดฉากหลังออกสะอาด ไร้ขอบดำ
  const img = ctx.getImageData(0, 0, w, Math.round(h * 0.44));
  const off = document.createElement("canvas");
  off.width = w; off.height = Math.round(h * 0.44);
  const octx = off.getContext("2d");
  octx.drawImage(alphaVid, 0, 0, w, h);
  const mask = octx.getImageData(0, 0, w, off.height).data;
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    d[i + 3] = mask[i]; // R channel ของ grayscale alpha matte -> alpha ของหัวคนพูด
  }
  ctx.putImageData(img, 0, 0);
}
```

### 4.2 Card Type A — ช่วงเปิด 0–3 วิ: Dark Swiss-Tech Command Deck (`#111318` + `#0084FF`)
```html
<div class="bento-slot clip" id="card-deck" data-start="0" data-duration="3.2">
  <div class="command-deck">
    <div class="deck-top">
      <span class="dot-status"><i></i> AI VIDEO KIT · READY</span>
      <span class="sys-tag">SYS // CORE_04</span>
    </div>
    <div class="deck-main">
      <div class="blue-counter">
        <div class="num" id="deck-num">4</div>
        <div class="lbl">SKILLS</div>
      </div>
      <div class="deck-copy">
        <span class="pill-blue">OPEN SOURCE · 60FPS</span>
        <h1 class="deck-title">สกิลพื้นฐานติดเครื่อง</h1>
        <p class="deck-sub">สำหรับคนฝึกใช้ AI ตัดคลิปจริง</p>
      </div>
    </div>
    <div class="deck-term">
      <div class="term-row"><span>$ install core-skills</span><span id="deck-pct">100%</span></div>
      <div class="term-track"><div class="term-fill" id="deck-bar"></div></div>
      <div class="term-pills">
        <span class="tpill" id="tp-1">• watch</span>
        <span class="tpill" id="tp-2">• hyper</span>
        <span class="tpill" id="tp-3">• gsap</span>
        <span class="tpill" id="tp-4">• ffmpeg</span>
      </div>
    </div>
  </div>
</div>
```

### 4.3 Card Type B — การ์ดอันดับ `#1–#4` (Header ฟ้า `#0084FF` + ตัวการ์ดขาว)
```html
<div class="bento-slot clip" id="card-rank-1" data-start="3.2" data-duration="4.5">
  <div class="rank-card">
    <div class="rank-head">
      <div class="rank-icon">👁</div>
      <div class="rank-num">#1</div>
    </div>
    <div class="rank-body">
      <div>
        <div class="rank-cmd">/watch</div>
        <div class="rank-desc">ดวงตาของ AI · แกะคลิปทีละเฟรม</div>
      </div>
      <div style="text-align:right">
        <div class="rank-title">AI Eye</div>
        <span class="rank-badge">✓ Free · Open Source</span>
      </div>
    </div>
  </div>
</div>
```

### 4.4 Card Type C — การ์ดคลี่พัดลอยเหนือหัว (`Floating Fan Cards`)
- วางแคปซูลฟ้าด้านบน (`background: linear-gradient(90deg, #0084FF, #0066E6); border-radius: 999px; color: #FFF;`)
- การ์ดย่อยขาว 3–4 ใบ (`width: 210px; height: 220px; border-radius: 28px; box-shadow: 0 18px 40px rgba(15,23,42,0.12);`) คลี่มุม `-12° / 0° / +12°` ด้วย GSAP `back.out(1.6)` stagger `0.09s`

### 4.5 ซับไทย Blur-Rise (11px → 0px) ทีละ 1–2 คำ + ไฮไลต์ `#5CC8FF`
```css
.sub-word {
  position: absolute; left: 0; right: 0; top: 1415px;
  text-align: center;
  font-family: 'LINESeedSansTH', sans-serif;
  font-weight: 700;
  font-size: 56px;
  color: #FFFFFF;
  -webkit-text-stroke: 11px #111318;
  paint-order: stroke fill;
  text-shadow: 0 6px 18px rgba(0, 0, 0, 0.55);
  z-index: 40;
}
.sub-word.highlight { color: #5CC8FF; }
.sub-word.on-light  { color: #0F172A; -webkit-text-stroke: 0; text-shadow: none; }
```
```js
// GSAP timeline entry สำหรับซับแต่ละคำ (เบลอ 11px -> ชัด 0px + ลอยขึ้น 18px)
tl.fromTo(el,
  { opacity: 0, y: 18, filter: "blur(11px)", scale: 0.94 },
  { opacity: 1, y: 0,  filter: "blur(0px)",  scale: 1.0, duration: 0.16, ease: "power3.out" },
  item.start
);
tl.to(el, { opacity: 0, y: -10, filter: "blur(6px)", duration: 0.12, ease: "power2.in" }, item.end - 0.12);
```

---

## 5. HyperFrames Contract & QA บังคับก่อนส่งงาน

1. **ปฏิบัติตาม HyperFrames Contract ทุกข้อ:**
   - root `index.html` ประกาศ `data-width="1080" data-height="1920" data-fps="60" data-duration="<sec>"`
   - ลงทะเบียน GSAP timeline ที่หยุดไว้: `window.__timelines["root"] = tl;`
   - ห้ามใช้ `Date.now()`, `Math.random()`, `play()`, `pause()`, `repeat: -1`
   - วาง `<audio id="vo-master" src="assets/speaker_clean.mp4">` (มี `id` เสมอ) และปิดเสียงบน `<video>` ตัวสำรองเพื่อไม่ให้เสียงซ้อน
2. **ตรวจเช็กก่อนเรนเดอร์เต็ม:**
   - รัน `npx hyperframes check --json` → ต้อง **0 errors**
   - รัน `npx hyperframes snapshot --at 1.5 --at 4.5 --at 8.5` แล้วเปิดดูด้วยตาจริง:
     - หัวคนพูดทะลุขอบบนกรอบ **ไม่มีขอบดำ/ฉีกขาด**
     - ขอบมน 44px ด้านล่าง/ข้างคมกริบ
     - การ์ด Bento ไม่ชนหัวคนพูด และซับไม่บังหน้า
3. **เรนเดอร์มาสเตอร์ 1080×1920 · 60fps:**
   ```bash
   npx hyperframes render --output out/final.mp4 --fps 60 --crf 16
   ```
   ตรวจด้วย `ffprobe` ว่าตรง `1080×1920`, `60fps`, `H.264 yuv420p`, `AAC 48kHz`, และความดัง `-14 LUFS` (peak `< -1.0 dBFS`) ก่อนส่งมอบครับ
