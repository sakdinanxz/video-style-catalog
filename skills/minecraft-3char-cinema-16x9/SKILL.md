---
name: minecraft-3char-cinema-16x9
description: แม่แบบผลิตหนังสั้น Minecraft 3D Shader แนวนอน 16:9 (1920×1080, 60fps) ฉบับ v2.0 Self-Contained สไตล์เล่าเรื่อง 3 ตัวละครโต้ตอบ (50–60 ช็อต 6 องก์) — ครบตั้งแต่การหั่น/ร้อยเสียงพากย์ 3 คาแรกเตอร์ (รองรับทั้ง ElevenLabs และ edge-tts ฟรี), ภาษากล้องหนัง 12 รูปแบบ, สีหน้า 3D อินเนอร์แรง, พร็อพหีบเพชร 3D & บ่อลาวากระโดดข้ามจริง, HUD มุมจอ + ซับแยกสีผู้พูด, เสียง 5 แทร็ก + Hard Silent Drop และ Pre/Post-Render Visual QA Gate (ใช้ได้ทันทีทั้ง macOS และ Windows)
version: 2.0
---

# Minecraft 3-Character Cinema 16:9 (`minecraft-3char-cinema-16x9` v2.0 Self-Contained)

แม่แบบระดับ Production แบบ **จบในไฟล์เดียว (Self-Contained)** สำหรับสร้าง **หนังสั้น Minecraft 3D Shader แนวนอน 16:9 (`1920×1080`, `60fps`)** แนวคอมเมดี้-ดราม่า 3 ตัวละครคุยโต้ตอบกัน (ความยาว 2–3 นาที, 50–60 ช็อต 6 องก์) ใช้ **HyperFrames + Three.js WebGL2 + GSAP** รันได้ทันทีบนทั้ง **macOS และ Windows** โดยไม่ต้องมีโฟลเดอร์เทมเพลตส่วนตัวจากเครื่องอื่น

---

## 0. การเริ่มโปรเจกต์ใหม่แบบ Standalone (macOS & Windows)

1. **เครื่องมือพื้นฐาน:** Node.js >= 18, `npx hyperframes`, `ffmpeg`/`ffprobe`, Python 3.10+ (และ `whisper` หากมี)
2. **ติดตั้งไลบรารีในโปรเจกต์ (ออฟไลน์-พร้อมใช้):**
   ```bash
   mkdir mc-3char-cinema && cd mc-3char-cinema
   npm init -y && npm install three gsap
   ```
   คัดลอก `node_modules/three/build/three.module.min.js` และ `node_modules/gsap/dist/gsap.min.js` ลง `assets/vendor/` (เพื่อให้ HyperFrames เรนเดอร์แบบออฟไลน์ 100% ไร้ปัญหา CDN)
3. **เสียงพากย์ 3 ตัวละคร (ไม่บังคับเสียเงิน):**
   - หากผู้ใช้ส่งไฟล์เสียง **ElevenLabs** มา → หั่นและร้อยตามด่านที่ 1
   - หากไม่มี ElevenLabs → ใช้ **`edge-tts` ฟรี** แยกโทนเสียง 3 ตัวละคร (`th-TH-NiwatNeural` ปรับ pitch/rate ต่างกันสำหรับตัวเอก, เพื่อนคู่หู, และลุงวิลลาเจอร์) หรือ macOS `say` สำรอง
4. **ฟอนต์ไทย:** ใช้ `LINESeedSansTH_Bd.ttf` / `LINESeedSansTH_He.ttf` หากมี หรือโหลด **Noto Sans Thai Black/Bold** จาก Google Fonts แทนได้ทันที

---

## 1. โครงสร้างระบบ 5 ด่านบังคับ (Audio-First Multi-Character Cinema Pipeline)

### ด่านที่ 1 — วิเคราะห์และร้อยเรียงเสียงพากย์ 3 คาแรกเตอร์ (3-Voice Assembly)
เมื่อผู้ใช้ส่งไฟล์เสียง ElevenLabs ที่มีบทพูด 3 ตัวละครเรียงแยกกลุ่มมาในไฟล์เดียว (เช่น สตีฟ 30 บรรทัด → ไก่ดิ่ง 13 บรรทัด → วิลลาเจอร์ 12 บรรทัด):
1. ปรับความดังมาตรฐาน `-14 LUFS`, `48kHz Stereo`:
   ```bash
   ffmpeg -y -i vo_raw.mp3 -af "loudnorm=I=-14:TP=-1.5:LRA=7" -ar 48000 -ac 2 assets/audio/vo_norm.wav
   ```
2. หาจุดเงียบด้วย `silencedetect=noise=-34dB:d=0.08` คู่กับการถอดเสียง Whisper (`--model small --language th --word_timestamps True`) + ฟังทวนจุดรอยต่อจริง
3. เขียนสคริปต์ Python หั่นทุกประโยคพร้อม **12ms micro fade-in/fade-out** แล้วร้อยเรียงกลับเป็นบทสนทนาโต้ตอบตามลำดับ 6 องก์ลงใน `vo_master_16x9.wav` พร้อมส่งออก `src/shots_timing.json` / `src/shotsData.js` เพื่อให้ทุกช็อตซิงค์เป๊ะระดับมิลลิวินาที
4. สังเคราะห์ **BGM เฉพาะเรื่อง (`bgm_16x9.wav`)** ที่เปลี่ยนอารมณ์ตามองก์ (Midnight Suspense → Adventure Mine → Intense Zombie Siege → Dawn Comedy → **Hard Silent Drop** ตัดเงียบสนิทตอนหักมุม & มุก Deadpan ปิดท้าย!)

### ด่านที่ 2 — ภาษากล้องภาพยนตร์ 12 รูปแบบ (16:9 Cinema Camera Grammar)
เปลี่ยนมุมกล้องทุกบรรทัดพูด (เฉลี่ย `1.5–4.5 วิ/ช็อต`) โดยใช้ครบ 12 มุมกล้องมาตรฐาน:
1. **Extreme Close-up (ECU) + Letterbox:** จับตา/ปากตอนตื่นตระหนกหรือเฉลยหักมุม (`fov: 24–36`, `bokeh: 0.90+`)
2. **Low Angle / Medium Close-up:** กล้องเงยเสริมบารมีตัวร้ายหรือฉากฮีโร่
3. **Over The Shoulder (OTS):** กล้องข้ามไหล่ตัวละครหนึ่งไปหาคู่สนทนา (ตั้งระยะด้านข้างไหล่ชัดเจน ห้ามตั้งหลังกลางตัวจนบังจอ!)
4. **Dutch Angle (`camRoll: ±0.14..0.24`):** เอียงเฟรมเพิ่มความตึงเครียด/ระแวง/โกรธ
5. **Hero Shot:** กล้องเงยต่ำชูอาวุธ/พลั่วมองสู่เป้าหมายไกลๆ (เช่น คฤหาสน์หลังคาทองของตัวร้าย)
6. **Insert Shot / Top-down:** กล้องมองดิ่งจากด้านบนโชว์กระเป๋าว่างเปล่า (`0/64`) หรือหีบเพชรเปิดกว้าง
7. **Wide Shot / High Angle:** มุมสูงเห็นสเกลโลก 3D (ปากเหมืองบนเนินเขา, กำแพงป้อมล้อมบ้าน)
8. **POV Shot (`FPVViewModel` + Crosshair):** มุมสายตาตัวละครจ้องบ่อลาวาหรือวางบล็อกอุดกำแพงทีละก้อน
9. **Low Angle Tracking Jump:** กล้องต่ำติดพื้นแพนตามตัวละคร **กระโดดโค้งพาราโบลาข้ามบ่อลาวาจริง** (`jumpY = Math.sin(p * Math.PI) * 2.15`)
10. **Bird's-eye View:** มุมนกมองดิ่งเห็นวิ่งกลับบ้านตอนค่ำ หรือบ้านหายวับเหลือพื้นหญ้าโล่ง
11. **Worm's-eye View:** กล้องติดพื้น (`y = 0.32`) มองตัวร้ายยืนค้ำหัวอย่างกดดัน
12. **Deadpan Silent Close-up:** ตัดเพลงเงียบแล้วจ้องกล้องตรงๆ ตบมุกปิดเรื่อง

### ด่านที่ 3 — สีหน้า 3D อินเนอร์แรง & พร็อพเล่าเรื่อง (`debtActors16x9.js` + `mcActors.js`)
- **สตีฟ (`streetwear_king` + `royal_crown` + `iron_golem` cape):**
  - `headMesh.receiveShadow = false` เพื่อไม่ให้เงาหมวกตัดทับใบหน้า
  - อัปเกรดสีหน้า `panic` (ตาขาวเบิกกว้างรูม่านตาจิ๋ว + คิ้วตกสิ้นหวัง + ปากอ้าค้างเห็นฟัน + หยดเหงื่อสีฟ้า) และ `shock` (ตาโตเบิกกว้าง + ปากรูป O)
- **ลุงวิลลาเจอร์ (`MinecraftVillager3D`):**
  - สีหน้า `smug` กวนตีนขั้นสุด: คิ้วข้างหนึ่งเลิกสูงข้างหนึ่งกดต่ำ + ตาหรี่มองจิก + แสยะยิ้มเบี้ยวเห็นฟันขาว
  - รองรับท่า `crossed`, `scroll` (สัญญา 64 เพชร), `thick_scroll` (ม้วนหนา 2,000,000 เพชร), `finger` (ยกนิ้วชี้ `"อ้อ! ลืมบอกไปอย่างหนึ่ง..."`), `receive_bag`
- **พร็อพ 3D เฉพาะเรื่อง (`StoryProps16x9`):**
  - `DiamondChest3D`: หีบไม้มีฝาพับเปิดได้ (`0..1.35 rad`) บรรจุเพชร 3D เรืองแสง 24 ก้อน + `PointLight` สีฟ้า
  - `DiamondBag3D`: ถุงเพชรแบบว่างเปล่า (`0/64`) vs เต็มถุง (`70/128`)
  - `DigitalClock3D`: นาฬิกา `"00:00"` เรืองแสงแดงสะท้อนหน้าสตีฟ
  - `VillagerManor3D`: คฤหาสน์หลังคาทองไกลๆ บนเนินสำหรับฉากประกาศศึกภาคต่อ
- **ฝูงซอมบี้ (`ZombieHorde3D` โหมด `fort_siege`):** บังคับระยะ `r >= 5.0` รอบกำแพงด้านนอก ห้ามเกิดทะลุเข้ามาในป้อมเด็ดขาด!

### ด่านที่ 4 — HUD แนวนอน 16:9 คลีนไร้การทับซ้อน (`debtHud16x9.js`)
- **มุมบนซ้าย:** Hotbar กะทัดรัด 5 ช่อง + แถบหัวใจ 10 ดวง
- **มุมบนขวา:** ป้ายเป้าหมายเพชรอัปเดตสด (`💎 เพชร 0 / 64` → `18 / 64` → `70 / 64` → `128 / 128` → `0 / 2,000,000`) + ป้ายสถานะย่อย
- **โซนล่างกลาง (`y = 965`):** ซับไตเติล JUNGLE SMP Chiseled 3D พร้อมป้ายชื่อผู้พูดแยกสีอัตโนมัติ (**สตีฟ** = ฟ้า, **ไก่ดิ่ง** = ทอง, **ลุงวิลลาเจอร์** = แดง) บนแถบไล่เฉดดำโปร่งแสงเพื่อให้อ่านชัด 100% ทุกฉาก
- **Focus Callout Cards:** การ์ดเด้งเน้นตัวเลขสำคัญฝั่งขวาบน (`💎 0 / 64`, `💎 18 / 64`, `💎 70 / 64`, `📈 128 เม็ด!!`, `💎 +70 = 128!`, `💀 2,000,000`)

### ด่านที่ 5 — สัญญา HyperFrames, กฎป้องกันบั๊ก Three.js & Visual QA Gate ก่อนเรนเดอร์
- **Deterministic HyperFrames Contract:** ห้ามใช้ `Math.random()`, `Date.now()` หรือ `requestAnimationFrame` อิสระ — ใช้ PRNG `mulberry32(seed)` และขับทุกเฟรมผ่าน `gsap.timeline({ paused: true })` ลงทะเบียนที่ `window.__timelines["main"]`
- **กฎ Strict Boolean ของ Three.js:** ห้ามเขียน `mesh.visible = obj && cond` (เพราะเมื่อ `obj === null` ค่าจะเป็น `null` ซึ่งไม่ผ่านเงื่อนไข `object.visible === false` ใน WebGLRenderer ทำให้วัตถุค้างลอยกลางอากาศ!) — ต้องห่อด้วย **`Boolean(...)`** เสมอ!
- **กฎ Texture Path & Procedural Voxel Fallback:** สร้างเท็กซ์เจอร์พิกเซล 16×16 (`NearestFilter`, `SRGBColorSpace`) และใบหน้าแสดงอารมณ์ (`normal`/`panic`/`shock`/`smug`) ด้วย Offscreen `HTMLCanvasElement` 100% เพื่อไม่ต้องพึ่งไฟล์ PNG ภายนอก และห้ามใส่ `vertexColors: true` บน `BoxGeometry` ปกติที่ไม่มี attribute `color` (จะกลายเป็นสีดำสนิท!)
- **กฎ Headroom 16:9:** ทุกช็อต ECU/Letterbox ต้องเว้นที่ว่างเหนือยอดมงกุฎทอง ไม่ให้โดนขอบดำหรือขอบจอบนตัด
- **5-Track Audio Contract:** แยก `<audio class="clip" data-track-index="1..5">` อิสระ (1=VO, 2=Mob/Door SFX, 3=Action SFX, 4=BGM + Hard Silent Drop, 5=Meme SFX) ห้ามคลิปซ้อนทับเวลาในแทร็กเดียวกัน
- รัน QA + เรนเดอร์จริง:
  ```bash
  npx hyperframes check . --json
  npx hyperframes snapshot --at 3,15,35,60,95,130,160 --out review/pre_render
  npx hyperframes render --output out/final_16x9_60fps.mp4 --fps 60 --crf 17
  ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,pix_fmt,r_frame_rate,sample_rate -of default=noprint_wrappers=1 out/final_16x9_60fps.mp4
  ```
  ยืนยัน `errorCount: 0`, `1920×1080`, `60fps`, `yuv420p`, `AAC 48kHz`, `peak < -1.0 dBFS` และตรวจ contact sheet 9 เฟรมด้วยตาจริงก่อนส่งมอบทุกครั้ง!
