---
name: ig-edit
description: สกิลตัดต่อ Talking-Head แนวตั้ง 9:16 60fps สไตล์มินิมอลแบบ After Effects — ระบบกล้องเสมือน (#ae-cam) ซูมเข้า-ออกโฟกัสโมชั่นด้านบน สลับ 3 มุมภาพอัตโนมัติ (Bento หัวทะลุกรอบ 3D + Full-Canvas Motion Inserts 3 ธีม Light Grid / Blueprint #163F7A / Crimson #632225 + Fullscreen Punch-In) พร้อมสคริปต์ RVM ONNX ไดคัตหัวทะลุกรอบ, ซับเบลอเฟด 4 โซนไม่ทับหน้า, และสคริปต์สร้างเพลง Funk Groove (EQ หลบเสียงพูด 2.2kHz) + SFX มินิมอล 15 เสียงครบจบในไฟล์เดียว (ใช้ได้ทั้ง macOS และ Windows)
version: 2.0
---

# `ig-edit` v2.0 — Minimal AE Virtual Camera 60fps (Self-Contained Kit)

ชุดสกิลแบบ **จบในไฟล์เดียว (100% Self-Contained)** สำหรับสร้างคลิปพูดหน้ากล้องแนวตั้ง **9:16 (`1080×1920`, `60fps`)** สไตล์มินิมอลแบบ After Effects ใช้งานได้ทันทีบนทั้ง **macOS** และ **Windows** โดยไม่ต้องมีไฟล์เพลง ไฟล์ SFX หรือพรีเซ็ตส่วนตัวจากเครื่องอื่น

---

## 0. เช็กเครื่องมือก่อนเริ่มงาน (Pre-Flight Check)

ตรวจในโปรเจกต์ว่ามีเครื่องมือพื้นฐานครบ:
- **Node.js >= 18** + **HyperFrames (`npx hyperframes --version`)**
- **FFmpeg / FFprobe** (`ffmpeg -version`)
- **Python 3.10+** (สำหรับสคริปต์ RVM Matting และสังเคราะห์เพลง Funk Groove + SFX 15 เสียง; ติดตั้งแพ็กเกจเฉพาะใน `.venv` ของโปรเจกต์ ห้ามลง global เงียบๆ)
- **Whisper** (`whisper` หรือ `faster-whisper`) สำหรับถอดเวลาคำพูดระดับคำ
- **ฟอนต์ไทย:** `LINESeedSansTH_Bd.ttf` / `LINESeedSansTH_A_Bd.otf` (ถ้าเครื่องลูกค้าไม่มี ให้ใช้ **Noto Sans Thai Bold** จาก Google Fonts อัตโนมัติและแจ้งผู้ใช้)

---

## 1. สถาปัตยกรรม 5 ขั้นตอนมาตรฐาน (Audio-First Minimal AE Pipeline)

### ขั้นที่ 1 — Tight-Cut ตัดเดดแอร์ + Normalize `-14 LUFS` + ถอดคำ Whisper
```bash
# 1) แปลงคลิปต้นฉบับเป็น 60fps + ตัดเดดแอร์ช่วงเงียบเกิน 0.22s ด้วย FFmpeg
ffmpeg -y -i raw_talking.mp4 \
  -af "silenceremove=stop_periods=-1:stop_duration=0.22:stop_threshold=-38dB,loudnorm=I=-14:TP=-1.5:LRA=7" \
  -ar 48000 -ac 2 assets/audio/vo_tight.wav

# 2) ถอดเวลาคำพูดแบบ word_timestamps เพื่อซิงก์กล้อง #ae-cam + การ์ด + ซับ 4 โซนเป๊ะระดับ 0.08s
whisper assets/audio/vo_tight.wav --model small --language th --word_timestamps True --output_format json --output_dir assets/audio
```
- หากตัดหลายเทคด้วย `trim`/`atrim` ให้ต่อรอยเสียงทุกคัตด้วย `acrossfade=d=0.010:c1=tri:c2=tri` (10ms) กันเสียงป๊อปคลิก

### ขั้นที่ 2 — AI Matting หัวทะลุกรอบ 3D (`scripts/rvm_matte.py` — Cross-Platform)
สร้างคลิปแยกพื้นหลัง (`fg_alpha.mov` หรือ `fg_matte.mp4` แบบ grayscale alpha mask) ด้วย Robust Video Matting (ONNX — ทำงานได้ทั้ง macOS Apple Silicon และ Windows CPU/GPU):

```python
# scripts/rvm_matte.py — Portable RVM ONNX Matting (Outputs fg_mask.mp4 grayscale alpha)
import sys, urllib.request
from pathlib import Path
import cv2, numpy as np, onnxruntime as ort

MODEL_URL = "https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_mobilenetv3_fp32.onnx"

def main(in_video: str, out_mask: str):
    model_path = Path("assets/models/rvm_mobilenetv3_fp32.onnx")
    model_path.parent.mkdir(parents=True, exist_ok=True)
    if not model_path.exists():
        print("Downloading RVM MobileNetV3 ONNX (~14MB)...")
        urllib.request.urlretrieve(MODEL_URL, model_path)

    providers = ["CoreMLExecutionProvider", "CUDAExecutionProvider", "CPUExecutionProvider"]
    sess = ort.InferenceSession(str(model_path), providers=providers)
    cap = cv2.VideoCapture(in_video)
    fps = cap.get(cv2.CAP_PROP_FPS) or 60.0
    w, h = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH)), int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    writer = cv2.VideoWriter(out_mask, cv2.VideoWriter_fourcc(*"mp4v"), fps, (w, h))

    rec = [np.zeros([1, 1, 1, 1], dtype=np.float32)] * 4
    ds = np.array([min(1.0, 512.0 / max(w, h))], dtype=np.float32)

    while True:
        ok, bgr = cap.read()
        if not ok:
            break
        rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB).astype(np.float32) / 255.0
        src = np.transpose(rgb, (2, 0, 1))[None, ...]
        _, pha, *rec = sess.run(None, {"src": src, "r1i": rec[0], "r2i": rec[1], "r3i": rec[2], "r4i": rec[3], "downsample_ratio": ds})
        alpha = np.clip((pha[0, 0] * 255.0), 0, 255).astype(np.uint8)
        writer.write(cv2.cvtColor(alpha, cv2.COLOR_GRAY2BGR))

    cap.release()
    writer.release()
    print(f"Saved alpha mask -> {out_mask}")

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
```
- **Zero-Dependency Fallback:** หากเครื่องลูกค้ายังไม่ได้ลง `onnxruntime` ให้ใช้กรอบ Bento ขอบมน Clean Framing (`border-radius: 42px`, `box-shadow: 0 24px 64px rgba(15,23,42,0.12)`) โดยไม่ต้องหยุดงาน และแจ้งลูกค้าในรายงาน

### ขั้นที่ 3 — สังเคราะห์เพลง Funk Groove + SFX มินิมอล 15 เสียง (`scripts/gen_ig_audio.py`)
ลูกค้าไม่ต้องหาไฟล์เสียงภายนอก — รันสคริปต์ Python ด้านล่างสร้างไฟล์ครบชุดพร้อมใช้งานออฟไลน์ทันที (หรือวางไฟล์เพลง/SFX ส่วนตัวทับใน `assets/audio/` ได้):

```python
# scripts/gen_ig_audio.py — Synthesize Funk Groove BGM (vocal-pocket EQ @ 2.2kHz) + 15 Minimal SFX
import math, struct, subprocess, wave
from pathlib import Path

SR = 48000
OUT = Path("assets/audio")
SFX_DIR = OUT / "sfx"
SFX_DIR.mkdir(parents=True, exist_ok=True)

def save_wav(path: Path, samples: list[float]):
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR)
        wf.writeframes(b"".join(struct.pack("<h", int(max(-0.95, min(0.95, v)) * 32767)) for v in samples))

def gen_funk_bgm(dur_s: float = 45.0):
    n = int(dur_s * SR)
    buf = [0.0] * n
    bpm, step_s = 112.0, 60.0 / 112.0 / 4.0
    # E minor pentatonic funky bassline + muted clavinet chord stabs
    bass = [82.41, 0, 82.41, 98.0, 0, 110.0, 0, 123.47, 82.41, 0, 146.83, 0, 123.47, 110.0, 98.0, 0]
    for st in range(int(dur_s / step_s)):
        s0 = int(st * step_s * SR)
        f = bass[st % 16]
        if f > 0:
            for i in range(min(int(0.14 * SR), n - s0)):
                t = i / SR
                env = math.exp(-t * 16.0) * (1 - math.exp(-t * 220))
                buf[s0 + i] += (math.sin(2*math.pi*f*t) + 0.45*math.sin(4*math.pi*f*t)) * env * 0.24
        if st % 4 == 2:  # crisp hi-hat tick
            for i in range(min(int(0.035 * SR), n - s0)):
                t = i / SR
                noise = ((math.sin(i * 12.9898 + st) * 43758.5453) % 1.0) * 2 - 1
                buf[s0 + i] += noise * math.exp(-t * 95.0) * 0.06
    raw = OUT / "funk_bgm_raw.wav"
    save_wav(raw, buf)
    # Apply 2.2 kHz vocal pocket EQ (-6dB) so voiceover cuts cleanly above the groove
    subprocess.run([
        "ffmpeg", "-y", "-i", str(raw),
        "-af", "equalizer=f=2200:t=q:w=1.2:g=-6,highpass=f=60,lowpass=f=9500,volume=0.30",
        "-ar", "48000", "-ac", "2", str(OUT / "funk_bgm.wav")
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

def gen_15_minimal_sfx():
    specs = {
        "01_pop_soft": (420, 780, 0.08, "sine"), "02_pop_bright": (560, 1120, 0.09, "sine"),
        "03_click_ui": (1400, 900, 0.03, "sine"), "04_click_tick": (2100, 1600, 0.025, "sine"),
        "05_whoosh_in": (180, 620, 0.20, "noise"), "06_whoosh_out": (600, 170, 0.20, "noise"),
        "07_cam_zoom_in": (140, 320, 0.22, "sine"), "08_cam_zoom_out": (310, 130, 0.22, "sine"),
        "09_card_slide": (260, 520, 0.14, "noise"), "10_counter_tick": (1180, 1480, 0.04, "sine"),
        "11_badge_ding": (880, 1320, 0.18, "sine"), "12_cross_x": (360, 190, 0.12, "sine"),
        "13_stamp_thud": (130, 48, 0.16, "sine"), "14_chime_ok": (784, 1568, 0.22, "sine"),
        "15_riser_clean": (220, 880, 0.28, "noise"),
    }
    for name, (f0, f1, dur, mode) in specs.items():
        n, phase = int(dur * SR), 0.0
        buf = []
        for i in range(n):
            u = i / max(1, n)
            freq = f0 + (f1 - f0) * u
            phase += 2 * math.pi * freq / SR
            env = (math.sin(math.pi * u) ** 0.7) * math.exp(-u * 2.8)
            sig = (((math.sin(i * 12.9898 + f0) * 43758.5453) % 1.0) * 2 - 1) if mode == "noise" else math.sin(phase)
            buf.append(sig * env * 0.32)
        save_wav(SFX_DIR / f"{name}.wav", buf)

if __name__ == "__main__":
    gen_funk_bgm(45.0)
    gen_15_minimal_sfx()
    print("Generated assets/audio/funk_bgm.wav + 15 minimal SFX in assets/audio/sfx/")
```

---

## 2. ระบบภาพ 3 มุม + กล้องเสมือน AE (`#ae-cam`) + ซับ 4 โซน (`index.html` Starter Blueprint)

### กฎเหล็กของงานภาพ `ig-edit` (Minimal Apple/AE Aesthetic)
1. **พาเลตสีคลีน 5 สีหลัก:**
   - Light Grid Surface: `#F6F7F9` (ตาราง 56px สี `rgba(15, 23, 42, 0.055)`)
   - Accent Blue: `#0084FF` (ตัวเลข counter, active pill, ซับเน้นคำ)
   - Ink Text: `#111827` (หัวข้อหนักอ่านชัด ไร้เงารกตา)
   - Blueprint Full-Canvas Insert: `#163F7A` (ลายตารางขาวบาง 10% + ข้อความขาวคม)
   - Crimson Full-Canvas Insert: `#632225` (ใช้เฉพาะจุดเตือนปัญหา/ข้อผิดพลาด)
2. **AE Virtual Camera (`#ae-cam`):**
   - ห่อทั้ง Stage `1080×1920` ไว้ใน `<div id="ae-cam">` แล้วขับด้วย `gsap.timeline({ paused: true })` ลงทะเบียน `window.__timelines["main"]`
   - **Zoom-In โฟกัสการ์ดด้านบน:** `scale: 1.0 → 1.24..1.28`, `y: +190..+240px`, `x: ±70px` (แพนเข้าหาการ์ด/ไอคอนที่กำลังพูดถึง) ด้วย `ease: "power3.inOut"`, `duration: 0.48s`
   - **Pull-Back กลับมาหาคนพูด:** `scale: 1.0`, `x: 0`, `y: 0` ด้วย `ease: "power2.out"`, `duration: 0.42s`
3. **สลับ 3 มุมภาพอัตโนมัติ (ห้ามแช่มุมเดียวนานเกิน 4 วิ):**
   - **Mode A — Bento Pop-Out (`48% บน = การ์ดโมชั่น`, `44% ล่าง = กรอบคนพูดขอบมน 40px + หัวทะลุกรอบ 3D`):** โชว์ตัวเลข Counter วิ่งสด, กริตไอคอน 2×2 พร้อมป้าย `×` / `✓`, หรือสไลด์การ์ดมินิมอล
   - **Mode B — Full-Canvas Motion Insert (เต็มจอ 1080×1920):** สลับธีม Light Grid (`#F6F7F9`), Blueprint (`#163F7A`), หรือ Crimson (`#632225`) สำหรับกริตแอป, โฟลว์ไดอะแกรม, หรือคำสำคัญขนาดใหญ่ (`CLI ONLY`)
   - **Mode C — Fullscreen Punch-In:** ตัดเต็มหน้าคนพูดซูมเบาๆ `1.0 → 1.06` ตอนพูดหมัดฮุกหรือปิดท้าย (คลีนๆ ไร้แสงฟุ้งรกตา)
4. **ซับไตเติลเบลอเฟดลอยขึ้น 4 โซนอัตโนมัติ (Rising Blur-Fade In — ไม่ทับหน้า!):**
   - **Zone 1 (Bento Pop-Out):** วางในช่องว่างสีขาวเหนือศีรษะคนพูด (`top: 41.5%`, สี `#0084FF` หรือ `#111827`, ไม่มีกล่องดำ)
   - **Zone 2 (Full-Canvas Light Grid):** วางล่างกลาง (`top: 78%`, สี `#111827` / `#0084FF`)
   - **Zone 3 (Full-Canvas Blueprint/Crimson):** วางล่างกลาง (`top: 78%`, สี `#FFFFFF` ขอบเงาอ่อน)
   - **Zone 4 (Fullscreen Talking-Head):** วางล่างกลาง (`top: 74%`, สี `#FFFFFF` ขอบดำบาง 8px + เงา)
   - อนิเมชันเข้าทุกคำ: `opacity: 0 → 1`, `y: +14px → 0`, `filter: blur(8px) → blur(0px)` (`0.18s`, `power3.out`), ยาวครั้งละ **1–3 คำ**

### ตัวอย่างโครงสร้าง `#ae-cam` + Bento Pop-Out + 4-Zone Subtitle (พร้อมใช้งานทันที)
```html
<!doctype html>
<html lang="th">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=1080, initial-scale=1" />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@600;700;800&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: 1080px; height: 1920px; overflow: hidden; background: #F6F7F9; font-family: 'LINESeedSansTH', 'Noto Sans Thai', sans-serif; }
    #stage { position: relative; width: 1080px; height: 1920px; overflow: hidden; }
    #ae-cam { position: absolute; inset: 0; transform-origin: 50% 42%; will-change: transform; }
    .grid-light { background: #F6F7F9; background-image: linear-gradient(to right, rgba(15,23,42,.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,.055) 1px, transparent 1px); background-size: 56px 56px; }
    .grid-blueprint { background: #163F7A; background-image: linear-gradient(to right, rgba(255,255,255,.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.09) 1px, transparent 1px); background-size: 56px 56px; color: #fff; }
    .grid-crimson { background: #632225; background-image: linear-gradient(to right, rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.08) 1px, transparent 1px); background-size: 56px 56px; color: #fff; }
    .top-motion { position: absolute; top: 140px; left: 72px; right: 72px; height: 610px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 22px; }
    .bento-card { background: #fff; border-radius: 30px; padding: 28px 34px; box-shadow: 0 18px 46px rgba(15,23,42,.08); border: 1.5px solid rgba(15,23,42,.06); }
    .counter-pill { background: #0084FF; color: #fff; font-size: 72px; font-weight: 800; padding: 10px 34px; border-radius: 24px; line-height: 1.1; }
    .speaker-frame { position: absolute; left: 68px; right: 68px; bottom: 130px; height: 930px; border-radius: 42px; overflow: hidden; box-shadow: 0 28px 70px rgba(15,23,42,.14); }
    .speaker-frame video { width: 100%; height: 100%; object-fit: cover; }
    .speaker-popout { position: absolute; left: 68px; right: 68px; bottom: 130px; height: 1070px; pointer-events: none; clip-path: inset(0 0 0 0 round 0 0 42px 42px); }
    .sub-wrap { position: absolute; left: 64px; right: 64px; text-align: center; font-size: 56px; font-weight: 800; line-height: 1.2; pointer-events: none; z-index: 80; }
    .sub-zone-bento { top: 775px; color: #0084FF; }
    .sub-zone-light { top: 1480px; color: #111827; }
    .sub-zone-dark { top: 1480px; color: #FFFFFF; text-shadow: 0 6px 24px rgba(0,0,0,.35); }
    .sub-zone-full { top: 1410px; color: #FFFFFF; -webkit-text-stroke: 8px #111827; paint-order: stroke fill; }
  </style>
</head>
<body>
  <div id="stage" data-composition-id="ig-edit-60fps" data-width="1080" data-height="1920" data-fps="60" data-duration="30">
    <div id="ae-cam" class="grid-light">
      <div class="top-motion" id="motion-zone">
        <div style="font-size:52px; font-weight:800; color:#111827;">ตัดคลิป Routine อัตโนมัติ</div>
        <div style="display:flex; gap:20px; align-items:center;">
          <div class="bento-card"><div style="font-size:30px; font-weight:700; color:#111827;">สั่งตัดผ่าน CLI<br/>ไม่ต้องเปิดแอป</div></div>
          <div class="counter-pill" id="counter-val">50</div>
        </div>
      </div>
      <div class="speaker-frame">
        <video class="clip" data-start="0" data-duration="30" src="assets/video/talking_tight.mp4" muted playsinline></video>
      </div>
    </div>
    <div class="sub-wrap sub-zone-bento" id="subtitle"></div>
    <!-- Audio Tracks (ห้ามซ้อนกันใน track-index เดียวกัน!) -->
    <audio class="clip" data-start="0" data-duration="30" data-track-index="1" data-volume="1.0" src="assets/audio/vo_tight.wav"></audio>
    <audio class="clip" data-start="0" data-duration="30" data-track-index="2" data-volume="0.30" src="assets/audio/funk_bgm.wav"></audio>
  </div>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
  <script>
    const tl = gsap.timeline({ paused: true });
    // AE Virtual Camera Zoom-In to Top Motion -> Pull-Back to Speaker
    tl.to("#ae-cam", { scale: 1.26, y: 215, x: -45, duration: 0.5, ease: "power3.inOut" }, 1.2)
      .to("#ae-cam", { scale: 1.0, y: 0, x: 0, duration: 0.45, ease: "power2.out" }, 3.8);
    window.__timelines = { main: tl };
  </script>
</body>
</html>
```

---

## 3. เรนเดอร์ & ตรวจคุณภาพบังคับ (Cross-Platform QA Gate)

```bash
# 1) ตรวจสัญญา HyperFrames (ต้องได้ 0 errors)
npx hyperframes check . --json

# 2) สแนปช็อต 6 จังหวะสำคัญเปิดดูด้วยตาจริง (Bento, Camera Zoom-In, Blueprint Insert, Crimson Insert, Fullscreen, Subtitle)
npx hyperframes snapshot --at 1.5,3.2,8.0,14.5,20.0,27.0 --out out/qa_stills

# 3) เรนเดอร์จริง 1080x1920 60fps CRF 16 (ใช้ได้ทั้ง macOS และ Windows)
npx hyperframes render --output out/final_ig_edit_60fps.mp4 --fps 60 --crf 16

# 4) ตรวจไฟล์ปลายทาง (1080x1920, 60fps, yuv420p, AAC 48kHz, peak < -1.0 dBFS)
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,pix_fmt,r_frame_rate,sample_rate -of default=noprint_wrappers=1 out/final_ig_edit_60fps.mp4
```

**เช็กลิสต์บังคับก่อนส่งมอบ:**
- [ ] กล้อง `#ae-cam` ซูมเข้า-ออกนุ่มนวล ไม่กระตุก ไม่หลุดขอบขาว
- [ ] ซับไตเติลไม่ทับหน้าคนพูดและไม่ทับการ์ดในทุกโซนทั้ง 4 โซน
- [ ] เสียงพากย์ชัดเหนือเพลง Funk Groove (peak `< -1.0 dBFS`, `-14 LUFS`) และ SFX ไม่ชนกันในแทร็กเดียว
