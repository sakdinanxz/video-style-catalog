// AE Launch & Edu Shot Catalog — 44 Live 60fps GSAP Shots Deconstructed from 13 TikTok Motion References
window.AE_STUDY_ITEMS = [
  // =========================================================================
  // FULL RENDERED DEMOS (2)
  // =========================================================================
  {
    id: "AE-00A",
    cat: "aestudy",
    creator: "@limitless.media_",
    role: "Full Demo",
    easing: "expo.out + SVG X/Y Motion Blur · 60fps",
    refUrl: "https://www.tiktok.com/@limitless.media_/video/7618283404907613460",
    tag: "30s Launch · 60fps",
    title: "FULL 30s Launch Film — PM2.5 Thailand (AE Motion Blur 60fps)",
    desc: "วิดีโอเปิดตัว 30 วินาทีเต็ม 60fps ผสม SVG Directional Motion Blur, AE Speed-Graph Easing และมิกซ์เสียงจริงจาก SFX Library",
    stageClass: "skill-stage",
    html: `<div style="position:relative;width:100%;height:100%;background:#020409;overflow:hidden;border-radius:10px;">
      <video src="media/ae_pm25_launch_30s.mp4" autoplay loop muted playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;display:block;"></video>
      <span style="position:absolute;top:7px;left:7px;padding:3px 8px;border-radius:99px;background:rgba(2,6,23,0.82);border:1px solid #38bdf8;color:#7dd3fc;font-size:10px;font-weight:700;">30S • 60FPS • MASTER</span>
    </div>`,
    animate: () => gsap.timeline()
  },
  {
    id: "AE-00B",
    cat: "aestudy",
    creator: "@limitless.media_",
    role: "Full Demo",
    easing: "power3.inOut + 3D Sweep · 14s",
    refUrl: "https://www.tiktok.com/@limitless.media_/video/7618283404907613460",
    tag: "14s Exact · Ref 3",
    title: "FULL 14s Ref 3 Exact Study — @limitless.media_ Clone",
    desc: "แกะเฟรมต่อเฟรม 8 ช็อตเต็มของ @limitless.media_: Halftone, Particle 2.5, Camera Pull-Back, Hand Upload, Giant Analyzing Halo และการ์ด 3D",
    stageClass: "skill-stage",
    html: `<div style="position:relative;width:100%;height:100%;background:#020409;overflow:hidden;border-radius:10px;">
      <video src="media/ae_ref3_limitless_14s.mp4" autoplay loop muted playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;display:block;"></video>
      <span style="position:absolute;top:7px;left:7px;padding:3px 8px;border-radius:99px;background:rgba(2,6,23,0.82);border:1px solid #a78bfa;color:#ddd6fe;font-size:10px;font-weight:700;">14S • EXACT STUDY</span>
    </div>`,
    animate: () => gsap.timeline()
  },

  // =========================================================================
  // REF 01: @kouspure — Apple Minimal UI Motion (4 Shots: AE-01 .. AE-04)
  // =========================================================================
  {
    id: "AE-01",
    cat: "aestudy",
    creator: "@kouspure",
    role: "Hook",
    easing: "expo.out + back.out(1.8)",
    refUrl: "https://www.tiktok.com/@kouspure/video/7641979954783194384",
    tag: "@kouspure · Shot 1",
    title: "Apple Search Pill + Rainbow AI Bar → Orb Pop",
    desc: "ช่องค้นหามินิมอลบนพื้นขาว เส้นสีรุ้งเรืองแสงด้านล่างหดตัวกลายเป็นจุดดำเด้งข้ามขึ้นด้านบน",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#f5f5f7;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;">
      <div class="a01-orb" style="width:12px;height:12px;border-radius:99px;background:#0b0d14;opacity:0;margin-bottom:8px;"></div>
      <div class="a01-pill" style="width:188px;height:34px;border-radius:99px;background:#fff;box-shadow:0 8px 20px rgba(0,0,0,0.08),inset 0 0 0 1px rgba(0,0,0,0.06);display:flex;align-items:center;justify-content:space-between;padding:0 12px;color:#1d1d1f;font-size:11px;font-weight:600;">
        <span style="opacity:.45;">‹</span><span class="a01-txt">type...</span><span style="opacity:.45;">↻ ···</span>
      </div>
      <div class="a01-bar" style="margin-top:8px;width:82px;height:4px;border-radius:99px;background:linear-gradient(90deg,#3b82f6,#8b5cf6,#f59e0b,#ef4444);box-shadow:0 2px 10px rgba(99,102,241,0.45);"></div>
    </div>`,
    animate: (el) => {
      const pill = el.querySelector(".a01-pill");
      const bar = el.querySelector(".a01-bar");
      const orb = el.querySelector(".a01-orb");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.45 })
        .fromTo(pill, { scale: 0.85, opacity: 0, y: 8 }, { scale: 1, opacity: 1, y: 0, duration: 0.45, ease: "expo.out" })
        .fromTo(bar, { scaleX: 0.1, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.5, ease: "expo.out" }, "-=0.2")
        .to(bar, { scaleX: 0.18, height: 7, background: "#0b0d14", duration: 0.3, ease: "power3.inOut" }, "+=0.25")
        .to(bar, { opacity: 0, y: -6, duration: 0.15 })
        .fromTo(orb, { opacity: 0, y: 20, scale: 0.5 }, { opacity: 1, y: -4, scale: 1.15, duration: 0.38, ease: "back.out(2)" }, "-=0.1")
        .to([pill, orb], { scale: 1.14, opacity: 0, duration: 0.32, ease: "power3.in" }, "+=0.45");
    }
  },
  {
    id: "AE-02",
    cat: "aestudy",
    creator: "@kouspure",
    role: "Hook",
    easing: "expo.inOut + blur morph",
    refUrl: "https://www.tiktok.com/@kouspure/video/7641979954783194384",
    tag: "@kouspure · Shot 2",
    title: "Blurred Sky-to-Amber Ribbon Collapse",
    desc: "พื้นไล่สีเบลอฟ้า-อำพัน แถบโปร่งแสงยาวเต็มจอหดตัวนุ่ม ๆ เหลือกรอบคำสำคัญตรงกลาง",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:radial-gradient(circle at 24% 35%,#388bbd 0%,transparent 55%),radial-gradient(circle at 78% 70%,#d98212 0%,transparent 58%),#f5f5f7;display:flex;align-items:center;justify-content:center;overflow:hidden;">
      <div class="a02-rib" style="width:100%;height:36px;background:rgba(20,24,32,0.56);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;color:#fff;font-size:12px;font-weight:600;position:relative;overflow:hidden;">
        <span class="a02-t1" style="position:absolute;white-space:nowrap;">A new way of learning is here</span>
        <span class="a02-t2" style="position:absolute;white-space:nowrap;opacity:0;">PM 2.5 Brief</span>
      </div>
    </div>`,
    animate: (el) => {
      const rib = el.querySelector(".a02-rib");
      const t1 = el.querySelector(".a02-t1");
      const t2 = el.querySelector(".a02-t2");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.45 })
        .fromTo(t1, { x: 24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "expo.out" })
        .to(t1, { opacity: 0, filter: "blur(6px)", duration: 0.28 }, "+=0.55")
        .to(rib, { width: "128px", borderRadius: "10px", duration: 0.65, ease: "expo.inOut" }, "-=0.18")
        .fromTo(t2, { opacity: 0, scale: 0.88, filter: "blur(6px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.45, ease: "expo.out" }, "-=0.35")
        .to(rib, { opacity: 0, scale: 0.9, duration: 0.3 }, "+=0.7");
    }
  },
  {
    id: "AE-03",
    cat: "aestudy",
    creator: "@kouspure",
    role: "Showcase",
    easing: "expo.inOut vertical slot",
    refUrl: "https://www.tiktok.com/@kouspure/video/7641979954783194384",
    tag: "@kouspure · Shot 3",
    title: "Inline Slot-Machine Wheel Selector",
    desc: "ล้อหมุนแนวตั้งกลางประโยค สลับไอคอนและหัวข้อพร้อมจังหวะหน่วงแบบ Apple UI",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#f7f7f9;display:flex;align-items:center;justify-content:center;gap:8px;color:#111827;font-size:12px;font-weight:700;">
      <span>ต้นตอจาก</span>
      <div style="width:106px;height:32px;border-radius:10px;background:#fff;box-shadow:0 6px 16px rgba(0,0,0,0.08),inset 0 0 0 1px rgba(0,0,0,0.07);overflow:hidden;position:relative;">
        <div class="a03-rail" style="position:absolute;left:0;top:0;width:100%;">
          <div style="height:32px;display:flex;align-items:center;justify-content:center;gap:5px;color:#d97706;">🚗 รถยนต์</div>
          <div style="height:32px;display:flex;align-items:center;justify-content:center;gap:5px;color:#dc2626;">🔥 เผาเกษตร</div>
          <div style="height:32px;display:flex;align-items:center;justify-content:center;gap:5px;color:#2563eb;">🏭 โรงงาน</div>
        </div>
      </div>
      <span>ในไทย</span>
    </div>`,
    animate: (el) => {
      const rail = el.querySelector(".a03-rail");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.4 })
        .set(rail, { y: 0 })
        .to(rail, { y: -32, duration: 0.52, ease: "expo.inOut", delay: 0.65 })
        .to(rail, { y: -64, duration: 0.52, ease: "expo.inOut", delay: 0.65 })
        .to(rail, { y: 0, duration: 0.58, ease: "expo.inOut", delay: 0.65 });
    }
  },
  {
    id: "AE-04",
    cat: "aestudy",
    creator: "@kouspure",
    role: "Finale",
    easing: "expo.out flip + hard black cut",
    refUrl: "https://www.tiktok.com/@kouspure/video/7641979954783194384",
    tag: "@kouspure · Shot 4",
    title: "Monospace Step Cards → Pure Black Punchline",
    desc: "การ์ดสเต็ปมีหัวข้อ Monospace เรียงเลข 1–3 เด้งเปลี่ยนไว แล้วตัดฉับเข้าจอดำคำคมปิดท้าย",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#f5f5f7;display:flex;align-items:center;justify-content:center;overflow:hidden;">
      <div class="a04-card" style="width:154px;display:flex;flex-direction:column;gap:4px;">
        <div class="a04-lbl" style="font-family:monospace;font-size:9px;color:#0f766e;">1. Analyze_market</div>
        <div style="height:68px;border-radius:12px;background:#fff;box-shadow:0 10px 24px rgba(0,0,0,0.1);padding:10px;display:flex;flex-direction:column;justify-content:space-between;">
          <div style="width:22px;height:6px;border-radius:99px;background:#10b981;"></div>
          <div style="font-size:11px;font-weight:700;color:#0f172a;">ป้องกันและลดต้นตอ</div>
        </div>
      </div>
      <div class="a04-blk" style="position:absolute;inset:0;background:#000;display:flex;align-items:center;justify-content:center;color:#fff;font-size:17px;font-weight:700;opacity:0;">Use Clean Air.</div>
    </div>`,
    animate: (el) => {
      const card = el.querySelector(".a04-card");
      const lbl = el.querySelector(".a04-lbl");
      const blk = el.querySelector(".a04-blk");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.45 })
        .set(blk, { opacity: 0 })
        .call(() => { lbl.textContent = "1. Analyze_sources"; })
        .fromTo(card, { y: 20, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: "expo.out" })
        .to(card, { y: -14, opacity: 0, duration: 0.22, delay: 0.45 })
        .call(() => { lbl.textContent = "2. Take_action"; })
        .fromTo(card, { y: 20, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: "expo.out" })
        .set(blk, { opacity: 1 }, "+=0.55")
        .fromTo(blk, { scale: 0.96 }, { scale: 1.03, duration: 0.85, ease: "none" });
    }
  },

  // =========================================================================
  // REF 02: @alianimator6 (sleeko) — Presentation Shell (4 Shots: AE-05 .. AE-08)
  // =========================================================================
  {
    id: "AE-05",
    cat: "aestudy",
    creator: "@alianimator6",
    role: "Showcase",
    easing: "linear beam + power2.out pill",
    refUrl: "https://vt.tiktok.com/YSJGAH7UFG/",
    tag: "@alianimator6 · Shell",
    title: "Chapter Pill Dock + Sweeping Light-Beam & Ruler",
    desc: "แถบ 4 บทเรียนสไตล์ sleeko ที่บทปัจจุบันเปลี่ยนเป็นสีดำพร้อมลำแสงแนวตั้งวิ่งตามเวลาและไม้บรรทัด",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:linear-gradient(180deg,#121426,#e8ebf5);display:flex;flex-direction:column;justify-content:flex-end;padding:12px;gap:8px;overflow:hidden;">
      <div style="flex:1;border-radius:10px;background:#fff;box-shadow:0 8px 20px rgba(0,0,0,0.18);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#1e293b;">Presentation Viewport</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;">
        <div class="a05-p1" style="position:relative;height:22px;border-radius:6px;background:#0b0d14;color:#fff;font-size:9px;font-weight:700;display:flex;align-items:center;justify-content:center;overflow:hidden;">
          <div class="a05-b1" style="position:absolute;top:0;bottom:0;left:0;width:14px;background:radial-gradient(ellipse,#a78bfa,transparent);border-left:2px solid #fff;"></div>
          <span style="position:relative;z-index:2;">Intro</span>
        </div>
        <div class="a05-p2" style="position:relative;height:22px;border-radius:6px;background:#fff;color:#111;font-size:9px;font-weight:700;display:flex;align-items:center;justify-content:center;overflow:hidden;">
          <div class="a05-b2" style="position:absolute;top:0;bottom:0;left:0;width:14px;background:radial-gradient(ellipse,#f59e0b,transparent);border-left:2px solid #fff;opacity:0;"></div>
          <span style="position:relative;z-index:2;">Problem</span>
        </div>
        <div style="height:22px;border-radius:6px;background:#fff;color:#111;font-size:9px;font-weight:700;display:flex;align-items:center;justify-content:center;">Use Case</div>
        <div style="height:22px;border-radius:6px;background:#fff;color:#111;font-size:9px;font-weight:700;display:flex;align-items:center;justify-content:center;">Action</div>
      </div>
      <div style="position:relative;height:8px;background:repeating-linear-gradient(90deg,rgba(15,23,42,0.22) 0 1px,transparent 1px 8px);">
        <div class="a05-hd" style="position:absolute;top:-2px;left:0;width:3px;height:12px;background:#111;border-radius:2px;"></div>
      </div>
    </div>`,
    animate: (el) => {
      const b1 = el.querySelector(".a05-b1");
      const b2 = el.querySelector(".a05-b2");
      const p1 = el.querySelector(".a05-p1");
      const p2 = el.querySelector(".a05-p2");
      const hd = el.querySelector(".a05-hd");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.3 })
        .set([p1, p2], { clearProps: "background,color" })
        .set(p1, { background: "#0b0d14", color: "#fff" })
        .set(p2, { background: "#fff", color: "#111" })
        .set(b2, { opacity: 0, x: 0 })
        .fromTo(b1, { x: 0, opacity: 1 }, { x: 54, duration: 1.1, ease: "none" }, 0)
        .fromTo(hd, { x: 0 }, { x: 115, duration: 2.2, ease: "none" }, 0)
        .to(b1, { opacity: 0, duration: 0.15 }, 1.05)
        .to(p1, { background: "#fff", color: "#111", duration: 0.25 }, 1.1)
        .to(p2, { background: "#0b0d14", color: "#fff", duration: 0.25 }, 1.1)
        .fromTo(b2, { x: 0, opacity: 1 }, { x: 54, duration: 1.1, ease: "none" }, 1.1);
    }
  },
  {
    id: "AE-06",
    cat: "aestudy",
    creator: "@alianimator6",
    role: "Kinetic Type",
    easing: "back.out(1.9) + power4.out",
    refUrl: "https://vt.tiktok.com/YSJGAH7UFG/",
    tag: "@alianimator6 · Type",
    title: "Kinetic Sentence + Floating Micro-Icons & Cursor",
    desc: "ข้อความคลีน ๆ กลางจอสีขาวพร้อมคำไฮไลต์สีม่วง-ส้ม ไอคอนเวกเตอร์จิ๋วเด้งรอบคำ และเคอร์เซอร์กะพริบ",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:linear-gradient(180deg,#fff 68%,rgba(139,92,246,0.22));display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;">
      <div style="display:flex;gap:6px;">
        <span class="a06-i" style="width:20px;height:20px;border-radius:6px;background:#fff;border:1px solid #e2e8f0;display:flex;align-items:center;justify-content:center;font-size:10px;">✦</span>
        <span class="a06-i" style="width:20px;height:20px;border-radius:6px;background:#fff;border:1px solid #e2e8f0;display:flex;align-items:center;justify-content:center;font-size:10px;">⚡</span>
        <span class="a06-i" style="width:20px;height:20px;border-radius:6px;background:#fff;border:1px solid #e2e8f0;display:flex;align-items:center;justify-content:center;font-size:10px;">📊</span>
      </div>
      <div class="a06-t" style="font-size:14px;font-weight:700;color:#111827;">Every day, <span style="color:#7c3aed;">something new</span><span class="a06-c" style="display:inline-block;width:2px;height:14px;background:#7c3aed;margin-left:2px;vertical-align:middle;"></span></div>
    </div>`,
    animate: (el) => {
      const icons = el.querySelectorAll(".a06-i");
      const txt = el.querySelector(".a06-t");
      const cur = el.querySelector(".a06-c");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .fromTo(icons, { scale: 0, y: 10 }, { scale: 1, y: 0, stagger: 0.1, duration: 0.4, ease: "back.out(2)" })
        .fromTo(txt, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "expo.out" }, "-=0.25")
        .to(cur, { opacity: 0, duration: 0.22, repeat: 5, yoyo: true });
    }
  },
  {
    id: "AE-07",
    cat: "aestudy",
    creator: "@alianimator6",
    role: "Data",
    easing: "smooth orbital rotation",
    refUrl: "https://vt.tiktok.com/YSJGAH7UFG/",
    tag: "@alianimator6 · Orbit",
    title: "Radial Orbit Collage Ring",
    desc: "หัวข้อหลักตรงกลางล้อมด้วยการ์ดข้อมูลที่โคจรรอบวงกลมอย่างสมูท เหมาะสรุปองค์ประกอบหลายด้าน",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#f8f9fc;display:flex;align-items:center;justify-content:center;overflow:hidden;">
      <div class="a07-ring" style="position:relative;width:118px;height:118px;border:1.5px dashed rgba(99,102,241,0.35);border-radius:50%;">
        <div style="position:absolute;top:-10px;left:42px;width:34px;height:20px;border-radius:6px;background:#fff;box-shadow:0 4px 10px rgba(0,0,0,0.1);font-size:8px;font-weight:700;color:#d97706;display:flex;align-items:center;justify-content:center;">รถ</div>
        <div style="position:absolute;right:-14px;top:49px;width:34px;height:20px;border-radius:6px;background:#fff;box-shadow:0 4px 10px rgba(0,0,0,0.1);font-size:8px;font-weight:700;color:#dc2626;display:flex;align-items:center;justify-content:center;">เผา</div>
        <div style="position:absolute;bottom:-10px;left:42px;width:34px;height:20px;border-radius:6px;background:#fff;box-shadow:0 4px 10px rgba(0,0,0,0.1);font-size:8px;font-weight:700;color:#2563eb;display:flex;align-items:center;justify-content:center;">ลม</div>
        <div style="position:absolute;left:-14px;top:49px;width:34px;height:20px;border-radius:6px;background:#fff;box-shadow:0 4px 10px rgba(0,0,0,0.1);font-size:8px;font-weight:700;color:#059669;display:flex;align-items:center;justify-content:center;">ป่า</div>
      </div>
      <div style="position:absolute;width:48px;height:48px;border-radius:50%;background:#111827;color:#fbbf24;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(0,0,0,0.2);">PM2.5</div>
    </div>`,
    animate: (el) => {
      const r = el.querySelector(".a07-ring");
      return gsap.timeline({ repeat: -1 }).to(r, { rotation: 360, duration: 7.5, ease: "none" });
    }
  },
  {
    id: "AE-08",
    cat: "aestudy",
    creator: "@alianimator6",
    role: "Kinetic Type",
    easing: "expo.out grid stretch-snap",
    refUrl: "https://vt.tiktok.com/YSJGAH7UFG/",
    tag: "@alianimator6 · Grid",
    title: "Architectural Grid Stretch-Snap (S im pl e)",
    desc: "เส้นกริดโครงสร้างบาง ๆ พร้อมตัวอักษรถ่างกว้างแล้วดีดหุบเข้าหากันอย่างแม่นยำ",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background-color:#f8fafc;background-image:linear-gradient(to right,rgba(15,23,42,0.09) 1px,transparent 1px),linear-gradient(to bottom,rgba(15,23,42,0.09) 1px,transparent 1px);background-size:24px 24px;display:flex;align-items:center;justify-content:center;">
      <div style="display:flex;font-size:26px;font-weight:800;color:#1e1b4b;">
        <span class="a08-c">ฝา</span><span class="a08-c">ชี</span><span class="a08-c">คร</span><span class="a08-c">อบ</span>
      </div>
    </div>`,
    animate: (el) => {
      const cs = el.querySelectorAll(".a08-c");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.55 })
        .fromTo(cs[0], { x: -46, opacity: 0 }, { x: 0, opacity: 1, duration: 0.65, ease: "expo.out" }, 0)
        .fromTo(cs[1], { x: -16, opacity: 0 }, { x: 0, opacity: 1, duration: 0.65, ease: "expo.out" }, 0.05)
        .fromTo(cs[2], { x: 16, opacity: 0 }, { x: 0, opacity: 1, duration: 0.65, ease: "expo.out" }, 0.1)
        .fromTo(cs[3], { x: 46, opacity: 0 }, { x: 0, opacity: 1, duration: 0.65, ease: "expo.out" }, 0.15)
        .to(cs, { scale: 1.06, duration: 0.45, ease: "none" });
    }
  },

  // =========================================================================
  // REF 03: @limitless.media_ — Gemini 3 Dark Tech (4 Shots: AE-09 .. AE-12)
  // =========================================================================
  {
    id: "AE-09",
    cat: "aestudy",
    creator: "@limitless.media_",
    role: "Hook",
    easing: "expo.out + horizontal blur-in",
    refUrl: "https://www.tiktok.com/@limitless.media_/video/7618283404907613460",
    tag: "@limitless.media_ · Intro",
    title: "Light Halftone → Cyan Streak → White Wipe Wordmark",
    desc: "พื้นจุด Halftone สีฟ้าเทา แสงเส้นฟ้าพุ่งชนดาว 4 แฉก ปาดขาวแล้วเปิดชื่อตัวอักษรเบลอทีละตัว",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#f6f8fb;display:flex;align-items:center;justify-content:center;overflow:hidden;">
      <div class="a09-dots" style="position:absolute;inset:0;background-image:radial-gradient(circle,#8ea8c3 1.8px,transparent 2px);background-size:9px 9px;"></div>
      <div class="a09-wipe" style="position:absolute;width:280px;height:280px;border-radius:50%;background:radial-gradient(circle,#fff 55%,transparent 80%);"></div>
      <div style="position:relative;z-index:3;display:flex;align-items:center;gap:8px;">
        <div class="a09-sp" style="width:24px;height:24px;background:linear-gradient(90deg,#8b7bff,#0ea5e9,#38bdf8);clip-path:polygon(50% 0%,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0% 50%,38% 38%);filter:drop-shadow(0 0 8px rgba(56,189,248,0.8));"></div>
        <div class="a09-wm" style="font-size:20px;font-weight:700;color:#05070d;">PM 2.5</div>
      </div>
    </div>`,
    animate: (el) => {
      const wipe = el.querySelector(".a09-wipe");
      const dots = el.querySelector(".a09-dots");
      const sp = el.querySelector(".a09-sp");
      const wm = el.querySelector(".a09-wm");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .set(wipe, { scale: 0.15, opacity: 0.9 })
        .set(dots, { opacity: 1 })
        .fromTo(sp, { x: 42, scale: 0.2, rotation: 35 }, { x: 34, scale: 1.3, rotation: 0, duration: 0.3, ease: "expo.out" })
        .to(wipe, { scale: 1.4, opacity: 1, duration: 0.45, ease: "power2.out" }, "-=0.2")
        .to(dots, { opacity: 0, duration: 0.35 }, "-=0.3")
        .to(sp, { x: 0, scale: 1, duration: 0.45, ease: "expo.out" })
        .fromTo(wm, { x: 14, opacity: 0, filter: "blur(8px)" }, { x: 0, opacity: 1, filter: "blur(0px)", duration: 0.45, ease: "expo.out" }, "-=0.35");
    }
  },
  {
    id: "AE-10",
    cat: "aestudy",
    creator: "@limitless.media_",
    role: "Hook",
    easing: "expo.out burst + 3D drift",
    refUrl: "https://www.tiktok.com/@limitless.media_/video/7618283404907613460",
    tag: "@limitless.media_ · Particles",
    title: "3D Volumetric Particle Numeral (Blue → Ice-White)",
    desc: "ตัวเลขยักษ์สร้างจากอนุภาคหลายพันจุดไล่สีน้ำเงินเข้มไปฟ้าขาวบนพื้นดำสนิท ซูมถอยช้า ๆ",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#000;display:flex;align-items:center;justify-content:center;overflow:hidden;">
      <div class="a10-cloud" style="position:absolute;font-size:96px;font-weight:900;background:radial-gradient(circle at 50% 25%,#1d8cf8 15%,#93c5fd 60%,#e0f2fe 95%);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 0 18px rgba(29,140,248,0.55));letter-spacing:-0.05em;mask-image:radial-gradient(circle,#000 1.3px,transparent 1.8px);-webkit-mask-image:radial-gradient(circle,#000 1.3px,transparent 1.8px);mask-size:4.5px 4.5px;-webkit-mask-size:4.5px 4.5px;">2.5</div>
      <div class="a10-row" style="position:relative;z-index:2;display:flex;align-items:center;gap:6px;text-shadow:0 0 14px #000;">
        <div style="width:16px;height:16px;background:linear-gradient(90deg,#8b7bff,#38bdf8);clip-path:polygon(50% 0%,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0% 50%,38% 38%);"></div>
        <span style="color:#fff;font-size:18px;font-weight:600;">PM 2.5</span>
      </div>
    </div>`,
    animate: (el) => {
      const c = el.querySelector(".a10-cloud");
      const r = el.querySelector(".a10-row");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.3 })
        .fromTo(c, { scale: 0.78, opacity: 0.2 }, { scale: 1.08, opacity: 1, duration: 0.5, ease: "expo.out" })
        .to(c, { scale: 0.94, duration: 1.4, ease: "sine.inOut" })
        .fromTo(r, { scale: 0.88 }, { scale: 1.02, duration: 1.9, ease: "sine.inOut" }, 0);
    }
  },
  {
    id: "AE-11",
    cat: "aestudy",
    creator: "@limitless.media_",
    role: "Prompt UI",
    easing: "power3.inOut zoom + expo.in slam",
    refUrl: "https://www.tiktok.com/@limitless.media_/video/7618283404907613460",
    tag: "@limitless.media_ · Upload",
    title: "Camera Pull-Back Prompt + Hand-Drag Blue Flood Slam",
    desc: "ดึงกล้องถอยจากโคลสอัปหัวข้อ มือลากไฟล์ฟ้าเข้าช่อง Prompt จนสว่างฟ้าทั้งแถบแล้วกระแทกหดเข้ากลาง",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#020409;display:flex;align-items:center;justify-content:center;overflow:hidden;">
      <div class="a11-cam" style="width:188px;display:flex;flex-direction:column;gap:6px;">
        <div style="font-size:10px;color:#fff;font-weight:600;">✦ ทำไมฝุ่นไทยเยอะขึ้น?</div>
        <div class="a11-bar" style="position:relative;height:34px;border-radius:10px;background:#14161b;border:1px solid rgba(255,255,255,0.12);overflow:hidden;display:flex;align-items:center;padding:0 10px;font-size:9px;color:#94a3b8;">
          <span>Ask PM2.5...</span>
          <div class="a11-blue" style="position:absolute;inset:0;background:linear-gradient(180deg,#60a5fa,#3b82f6);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:10px;opacity:0;box-shadow:0 0 24px rgba(59,130,246,0.9);">Upload Document</div>
        </div>
      </div>
      <div class="a11-doc" style="position:absolute;bottom:8px;width:22px;height:28px;border-radius:5px;background:linear-gradient(155deg,#60a5fa,#2563eb);box-shadow:0 0 16px rgba(59,130,246,0.9);opacity:0;"></div>
    </div>`,
    animate: (el) => {
      const cam = el.querySelector(".a11-cam");
      const blue = el.querySelector(".a11-blue");
      const doc = el.querySelector(".a11-doc");
      const bar = el.querySelector(".a11-bar");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.45 })
        .set(bar, { scaleX: 1, rotation: 0 })
        .fromTo(cam, { scale: 1.75, x: 36, y: 20 }, { scale: 1, x: 0, y: 0, duration: 0.9, ease: "power3.inOut" })
        .fromTo(doc, { y: 34, opacity: 0, rotation: -14 }, { y: -14, opacity: 1, rotation: 0, duration: 0.45, ease: "expo.out" })
        .to(blue, { opacity: 1, duration: 0.25 }, "-=0.25")
        .to(doc, { y: -32, scale: 0.4, opacity: 0, duration: 0.25 }, "+=0.25")
        .to(bar, { scaleX: 0.42, rotation: 5, filter: "blur(3px)", duration: 0.28, ease: "expo.in" }, "-=0.18")
        .to(bar, { filter: "blur(0px)", opacity: 0, duration: 0.15 });
    }
  },
  {
    id: "AE-12",
    cat: "aestudy",
    creator: "@limitless.media_",
    role: "Showcase",
    easing: "synced 360° halo + 3D cyan scan",
    refUrl: "https://www.tiktok.com/@limitless.media_/video/7618283404907613460",
    tag: "@limitless.media_ · Halo + 3D",
    title: "Glowing Analyzing Halo Ring → 3D Cyan-Scan Card",
    desc: "ปุ่ม Analyzing กระจกฝ้าพร้อมวงแหวนแสงน้ำเงินยักษ์หมุน 360° ด้านหลัง ตัดเข้าการ์ด 3D สแกนแสงฟ้า",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#01040a;display:flex;align-items:center;justify-content:center;overflow:hidden;perspective:500px;">
      <div class="a12-halo" style="position:absolute;width:104px;height:104px;border-radius:50%;border:10px solid #0e7afe;filter:blur(12px);opacity:0.9;"></div>
      <div class="a12-pill" style="position:relative;z-index:2;padding:9px 18px;border-radius:14px;background:rgba(16,54,112,0.85);border:1.5px solid rgba(147,197,253,0.85);box-shadow:0 0 26px rgba(37,99,235,0.65);color:#fff;font-size:12px;font-weight:600;display:flex;align-items:center;gap:8px;">
        <span style="width:12px;height:12px;border-radius:50%;border:2px solid #38bdf8;border-top-color:transparent;display:inline-block;" class="a12-sp"></span>
        <span>Analyzing...</span>
      </div>
      <div class="a12-card" style="position:absolute;z-index:3;width:118px;height:112px;border-radius:12px;background:linear-gradient(160deg,#1c212c,#0d1016);border:1px solid rgba(255,255,255,0.22);padding:10px;opacity:0;overflow:hidden;">
        <div class="a12-scan" style="position:absolute;left:0;right:0;top:-24px;height:28px;background:radial-gradient(ellipse,rgba(56,189,248,0.65),transparent);filter:blur(6px);"></div>
        <div style="font-size:9px;font-weight:700;color:#fff;margin-bottom:6px;">สรุป PM2.5 ไทย</div>
        <div style="font-size:8px;color:#38bdf8;font-weight:700;">01 สาเหตุหลัก</div>
        <div style="height:4px;width:85%;background:rgba(255,255,255,0.18);border-radius:4px;margin:4px 0 8px;"></div>
        <div style="font-size:8px;color:#93c5fd;font-weight:700;">02 แนวทางแก้ไข</div>
        <div style="height:4px;width:72%;background:rgba(255,255,255,0.18);border-radius:4px;margin-top:4px;"></div>
      </div>
    </div>`,
    animate: (el) => {
      const halo = el.querySelector(".a12-halo");
      const pill = el.querySelector(".a12-pill");
      const sp = el.querySelector(".a12-sp");
      const card = el.querySelector(".a12-card");
      const scan = el.querySelector(".a12-scan");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.4 })
        .set(card, { opacity: 0 })
        .set([pill, halo], { opacity: 1 })
        .fromTo(halo, { scale: 0.55, opacity: 0.25 }, { scale: 1.15, opacity: 0.95, duration: 1.0, ease: "power2.inOut" }, 0)
        .to(sp, { rotation: 360, duration: 1.0, ease: "none" }, 0)
        .to([pill, halo], { opacity: 0, scale: 0.85, duration: 0.22 }, 1.05)
        .fromTo(card, { opacity: 0, rotateY: 26, rotateX: 12, scale: 1.18 }, { opacity: 1, rotateY: -8, rotateX: 3, scale: 1, duration: 0.65, ease: "expo.out" }, 1.15)
        .fromTo(scan, { y: 0 }, { y: 120, duration: 0.75, ease: "power2.inOut" }, 1.2);
    }
  },

  // =========================================================================
  // REF 04: @justdodani — Masked Slide-Up Kinetic Captions (2 Shots: AE-13 .. AE-14)
  // =========================================================================
  {
    id: "AE-13",
    cat: "aestudy",
    creator: "@justdodani",
    role: "Kinetic Type",
    easing: "cubic ease-out + feathered mask",
    refUrl: "https://www.tiktok.com/@justdodani/video/7627199821148900630",
    tag: "@justdodani · Captions",
    title: "Feathered Mask Slide-Up Word Follower",
    desc: "ข้อความพุ่งขึ้นจากขอบ Mask เบลอนุ่มแบบ AnimCurves Cubic ใน DaVinci/AE พร้อม Motion Blur",
    stageClass: "cam-bg",
    html: `<div style="display:flex;flex-direction:column;align-items:center;gap:2px;">
      <div style="overflow:hidden;height:24px;mask-image:linear-gradient(180deg,transparent,black 24%,black 80%,transparent);-webkit-mask-image:linear-gradient(180deg,transparent,black 24%,black 80%,transparent);">
        <div class="a13-l1" style="font-size:17px;font-weight:800;color:#fff;letter-spacing:-0.02em;">30 seconds</div>
      </div>
      <div style="overflow:hidden;height:24px;mask-image:linear-gradient(180deg,transparent,black 24%,black 80%,transparent);-webkit-mask-image:linear-gradient(180deg,transparent,black 24%,black 80%,transparent);">
        <div class="a13-l2" style="font-size:17px;font-weight:800;color:#fff;letter-spacing:-0.02em;">to build</div>
      </div>
    </div>`,
    animate: (el) => {
      const l1 = el.querySelector(".a13-l1");
      const l2 = el.querySelector(".a13-l2");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.55 })
        .fromTo(l1, { y: 24, filter: "blur(4px)" }, { y: 0, filter: "blur(0px)", duration: 0.48, ease: "power3.out" })
        .fromTo(l2, { y: 24, filter: "blur(4px)" }, { y: 0, filter: "blur(0px)", duration: 0.48, ease: "power3.out" }, "-=0.32")
        .to([l1, l2], { y: -24, opacity: 0, duration: 0.35, ease: "power3.in" }, "+=0.65");
    }
  },
  {
    id: "AE-14",
    cat: "aestudy",
    creator: "@justdodani",
    role: "Kinetic Type",
    easing: "expo.out + yellow highlight",
    refUrl: "https://www.tiktok.com/@justdodani/video/7627199821148900630",
    tag: "@justdodani · Highlight",
    title: "Dual-Tone Stacked Slide Caption (White + Yellow)",
    desc: "ซับสไตล์ Talking-Head สองบรรทัด บรรทัดหลักสีขาว บรรทัดคำคีย์เวิร์ดสไลด์ขึ้นสีเหลืองทอง",
    stageClass: "cam-bg",
    html: `<div style="display:flex;flex-direction:column;align-items:center;line-height:1.15;">
      <div class="a14-a" style="font-size:16px;font-weight:800;color:#fff;">comment</div>
      <div class="a14-b" style="font-size:20px;font-weight:900;color:#facc15;text-shadow:0 4px 16px rgba(250,204,21,0.35);">slide</div>
    </div>`,
    animate: (el) => {
      const a = el.querySelector(".a14-a");
      const b = el.querySelector(".a14-b");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.55 })
        .fromTo(a, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "expo.out" })
        .fromTo(b, { y: 22, opacity: 0, scale: 0.85 }, { y: 0, opacity: 1, scale: 1, duration: 0.46, ease: "back.out(1.7)" }, "-=0.22");
    }
  },

  // =========================================================================
  // REF 05: @studioznak — Minimal Text Presets on Pastel Aura (3 Shots: AE-15 .. AE-17)
  // =========================================================================
  {
    id: "AE-15",
    cat: "aestudy",
    creator: "@studioznak",
    role: "Kinetic Type",
    easing: "power4.out opposing fade",
    refUrl: "https://www.tiktok.com/@studioznak/video/7641630784293539104",
    tag: "@studioznak · Fade",
    title: "Pastel Corner Aura + Opposing Fade Up / Down",
    desc: "พื้นขาวออร่าพาสเทลเขียวมิ้นต์-ม่วงลาเวนเดอร์ สลับ Fade Up และ Fade Down นุ่มละมุน",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:radial-gradient(circle at 12% 15%,rgba(190,242,100,0.32),transparent 45%),radial-gradient(circle at 88% 88%,rgba(196,181,253,0.38),transparent 48%),#ffffff;display:flex;align-items:center;justify-content:center;gap:6px;font-size:16px;font-weight:700;color:#111;">
      <span class="a15-1">Fade</span><span class="a15-2" style="color:#64748b;">Up</span>
    </div>`,
    animate: (el) => {
      const a = el.querySelector(".a15-1");
      const b = el.querySelector(".a15-2");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.45 })
        .call(() => { b.textContent = "Up"; })
        .fromTo(a, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, ease: "expo.out" })
        .fromTo(b, { y: 16, opacity: 0, filter: "blur(5px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.48, ease: "expo.out" }, "-=0.28")
        .to(b, { y: -14, opacity: 0, duration: 0.25, delay: 0.45 })
        .call(() => { b.textContent = "Down"; })
        .fromTo(b, { y: -16, opacity: 0, filter: "blur(5px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.48, ease: "expo.out" });
    }
  },
  {
    id: "AE-16",
    cat: "aestudy",
    creator: "@studioznak",
    role: "Kinetic Type",
    easing: "expo.out tracking squeeze",
    refUrl: "https://www.tiktok.com/@studioznak/video/7641630784293539104",
    tag: "@studioznak · Tracking",
    title: "Tracking Expand → Squeeze Snap Reveal",
    desc: "ช่องไฟตัวอักษรขยายกว้างแล้วรูดหดเข้าหากันพร้อมเบลอคมแบบมินิมอล",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:radial-gradient(circle at 12% 15%,rgba(190,242,100,0.3),transparent 45%),radial-gradient(circle at 88% 88%,rgba(196,181,253,0.35),transparent 48%),#fff;display:flex;align-items:center;justify-content:center;">
      <div class="a16-t" style="font-size:17px;font-weight:700;color:#0f172a;">Tracking</div>
    </div>`,
    animate: (el) => {
      const t = el.querySelector(".a16-t");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.55 })
        .fromTo(t, { scaleX: 1.45, opacity: 0, filter: "blur(6px)" }, { scaleX: 1, opacity: 1, filter: "blur(0px)", duration: 0.65, ease: "expo.out" })
        .to(t, { scaleX: 0.88, opacity: 0, filter: "blur(5px)", duration: 0.4, ease: "power2.in" }, "+=0.6");
    }
  },
  {
    id: "AE-17",
    cat: "aestudy",
    creator: "@studioznak",
    role: "Kinetic Type",
    easing: "staggered RGB chromatic snap",
    refUrl: "https://www.tiktok.com/@studioznak/video/7641630784293539104",
    tag: "@studioznak · RGB",
    title: "Chromatic RGB Color-Shift Letter Stagger",
    desc: "ตัวอักษรโผล่ทีละตัวพร้อมขอบสีฟ้า-แดง Chromatic Fringe ก่อนล็อกเป็นสีดำคม",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:radial-gradient(circle at 12% 15%,rgba(190,242,100,0.28),transparent 45%),radial-gradient(circle at 88% 88%,rgba(196,181,253,0.32),transparent 48%),#fff;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:700;color:#111;">
      <span class="a17-w">With</span>&nbsp;<span class="a17-c">C</span><span class="a17-c">o</span><span class="a17-c">l</span><span class="a17-c">o</span><span class="a17-c">r</span><span class="a17-c">s</span>
    </div>`,
    animate: (el) => {
      const cs = el.querySelectorAll(".a17-c");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.55 })
        .fromTo(cs, { opacity: 0, x: 8, color: "#ef4444", textShadow: "-3px 0 #38bdf8, 3px 0 #f43f5e" }, { opacity: 1, x: 0, color: "#111111", textShadow: "0px 0 transparent", stagger: 0.07, duration: 0.42, ease: "expo.out" });
    }
  },

  // =========================================================================
  // REF 06: @karlozyx (Hera Launch Film) — 4 Shots (AE-18 .. AE-21)
  // =========================================================================
  {
    id: "AE-18",
    cat: "aestudy",
    creator: "@karlozyx",
    role: "Hook",
    easing: "expo.out warm horizon glow",
    refUrl: "https://www.tiktok.com/@karlozyx/video/7630538726120148246",
    tag: "@karlozyx · Horizon",
    title: "Warm Burnt-Orange Horizon Glow + Blurred Question",
    desc: "พื้นดำไล่ขอบฟ้าสีส้มอำพันอุ่น ๆ พาดหัวคำถามเรืองแสงค่อย ๆ คมชัดกลางจอ",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:radial-gradient(ellipse at 50% 110%,#d96b38 0%,#6e2b14 38%,#050506 72%);display:flex;align-items:center;justify-content:center;overflow:hidden;">
      <div class="a18-t" style="font-size:14px;font-weight:700;color:#fff;text-shadow:0 0 18px rgba(251,146,60,0.7);">Text to Motion Graphics?</div>
    </div>`,
    animate: (el) => {
      const t = el.querySelector(".a18-t");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .fromTo(t, { opacity: 0, scale: 0.92, filter: "blur(8px)" }, { opacity: 1, scale: 1.03, filter: "blur(0px)", duration: 0.85, ease: "expo.out" })
        .to(t, { opacity: 0, y: -10, duration: 0.35 }, "+=0.6");
    }
  },
  {
    id: "AE-19",
    cat: "aestudy",
    creator: "@karlozyx",
    role: "Prompt UI",
    easing: "live waveform scrub + coral CTA",
    refUrl: "https://www.tiktok.com/@karlozyx/video/7630538726120148246",
    tag: "@karlozyx · Audio UI",
    title: "Dark Glass Voiceover Waveform Scrubber + Import CTA",
    desc: "กล่องอัดเสียงกระจกมืดพร้อมคลื่นเสียงขยับจริง เส้น Playhead สีแดงสไลด์ และปุ่ม Import สีส้มคอรัล",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#09090b;display:flex;align-items:center;justify-content:center;">
      <div style="width:154px;height:104px;border-radius:20px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.16);padding:12px;display:flex;flex-direction:column;justify-content:space-between;">
        <div style="position:relative;height:44px;display:flex;align-items:center;justify-content:center;gap:3px;">
          <div class="a19-ph" style="position:absolute;left:18px;top:0;bottom:0;width:2px;background:#ef4444;box-shadow:0 0 8px #ef4444;"></div>
          <span class="a19-b" style="width:3px;height:16px;background:#ef4444;border-radius:2px;"></span>
          <span class="a19-b" style="width:3px;height:30px;background:#ef4444;border-radius:2px;"></span>
          <span class="a19-b" style="width:3px;height:22px;background:#fff;border-radius:2px;"></span>
          <span class="a19-b" style="width:3px;height:38px;background:#fff;border-radius:2px;"></span>
          <span class="a19-b" style="width:3px;height:18px;background:#fff;border-radius:2px;"></span>
          <span class="a19-b" style="width:3px;height:34px;background:#fff;border-radius:2px;"></span>
          <span class="a19-b" style="width:3px;height:26px;background:#fff;border-radius:2px;"></span>
          <span class="a19-b" style="width:3px;height:14px;background:#fff;border-radius:2px;"></span>
        </div>
        <div style="display:flex;align-items:center;justify-content:center;gap:8px;">
          <span style="width:18px;height:18px;border-radius:50%;background:#27272a;display:inline-flex;align-items:center;justify-content:center;color:#fff;font-size:8px;">■</span>
          <span style="width:20px;height:20px;border-radius:50%;background:#f95738;display:inline-flex;align-items:center;justify-content:center;color:#fff;font-size:8px;">❚❚</span>
          <span style="padding:3px 9px;border-radius:6px;background:#f95738;color:#fff;font-size:9px;font-weight:700;">Import</span>
        </div>
      </div>
    </div>`,
    animate: (el) => {
      const ph = el.querySelector(".a19-ph");
      const bs = el.querySelectorAll(".a19-b");
      return gsap.timeline({ repeat: -1 })
        .fromTo(ph, { x: 0 }, { x: 94, duration: 1.8, ease: "none" }, 0)
        .to(bs, { scaleY: 0.45, stagger: { each: 0.08, yoyo: true, repeat: 3 }, duration: 0.28, ease: "sine.inOut" }, 0);
    }
  },
  {
    id: "AE-20",
    cat: "aestudy",
    creator: "@karlozyx",
    role: "Showcase",
    easing: "back.out(1.6) coral pill stack",
    refUrl: "https://www.tiktok.com/@karlozyx/video/7630538726120148246",
    tag: "@karlozyx · Pills",
    title: "Coral-Red Stacked Style Selector Pills",
    desc: "ปุ่มสไตล์สีส้มคอรัล 4 ชั้นเรียงแนวตั้งบนพื้นขาว เด้งเข้าทีละปุ่มพร้อมแรงกดเลือก",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;">
      <div class="a20-p" style="width:104px;height:22px;border-radius:7px;background:#ff4f38;color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;padding-left:10px;box-shadow:0 4px 10px rgba(255,79,56,0.28);">Calm</div>
      <div class="a20-p" style="width:104px;height:22px;border-radius:7px;background:#ff4f38;color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;padding-left:10px;box-shadow:0 4px 10px rgba(255,79,56,0.28);">Cinematic</div>
      <div class="a20-p" style="width:104px;height:22px;border-radius:7px;background:#ff4f38;color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;padding-left:10px;box-shadow:0 4px 10px rgba(255,79,56,0.28);">Punchy</div>
      <div class="a20-p" style="width:104px;height:22px;border-radius:7px;background:#ff4f38;color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;padding-left:10px;box-shadow:0 4px 10px rgba(255,79,56,0.28);">Corporate</div>
    </div>`,
    animate: (el) => {
      const ps = el.querySelectorAll(".a20-p");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.45 })
        .fromTo(ps, { y: 18, opacity: 0, scale: 0.86 }, { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.4, ease: "back.out(1.7)" })
        .to(ps[1], { scale: 1.09, background: "#e11d48", duration: 0.25 }, "+=0.35")
        .to(ps[1], { scale: 1, background: "#ff4f38", duration: 0.25 }, "+=0.35");
    }
  },
  {
    id: "AE-21",
    cat: "aestudy",
    creator: "@karlozyx",
    role: "Finale",
    easing: "bounding-box drag -> coral cut",
    refUrl: "https://www.tiktok.com/@karlozyx/video/7630538726120148246",
    tag: "@karlozyx · Editor",
    title: "Canvas Bounding-Box Select → Coral Brand Finale",
    desc: "กรอบ Bounding Box สีส้มลากเลือกข้อความกลางหน้า Canvas แล้วตัดเข้าหน้าแบรนด์สีคอรัลเต็มจอ",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#fafafa;display:flex;align-items:center;justify-content:center;overflow:hidden;">
      <div class="a21-box" style="padding:6px 14px;border:1.5px solid #ff4f38;position:relative;font-size:18px;font-weight:900;color:#111;">
        PM 2.5
        <span style="position:absolute;top:-3px;left:-3px;width:5px;height:5px;background:#ff4f38;"></span>
        <span style="position:absolute;top:-3px;right:-3px;width:5px;height:5px;background:#ff4f38;"></span>
        <span style="position:absolute;bottom:-3px;left:-3px;width:5px;height:5px;background:#ff4f38;"></span>
        <span style="position:absolute;bottom:-3px;right:-3px;width:5px;height:5px;background:#ff4f38;"></span>
      </div>
      <div class="a21-end" style="position:absolute;inset:0;background:#ff533d;display:flex;align-items:center;justify-content:center;gap:8px;color:#fff;font-size:20px;font-weight:800;opacity:0;">✦ Hera Edu</div>
    </div>`,
    animate: (el) => {
      const box = el.querySelector(".a21-box");
      const end = el.querySelector(".a21-end");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .set(end, { opacity: 0 })
        .fromTo(box, { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "expo.out" })
        .to(box, { scale: 1.12, duration: 0.35, ease: "power2.inOut" }, "+=0.25")
        .to(end, { opacity: 1, duration: 0.28 }, "+=0.2")
        .fromTo(end, { scale: 1.06 }, { scale: 1, duration: 0.55, ease: "expo.out" }, "-=0.25");
    }
  },

  // =========================================================================
  // REF 07: @__mcvisuals__ (Opal Dark Glass UI) — 4 Shots (AE-22 .. AE-25)
  // =========================================================================
  {
    id: "AE-22",
    cat: "aestudy",
    creator: "@__mcvisuals__",
    role: "Data",
    easing: "3D tilt + cyan neon ignite",
    refUrl: "https://www.tiktok.com/@__mcvisuals__/video/7688729748096290080",
    tag: "@__mcvisuals__ · Chart",
    title: "3D-Tilted Dark Bar Chart + Glowing Cyan Peak & Avg Line",
    desc: "กราฟแท่งโหมดมืดเอียง 3 มิติพร้อมเส้นประ avg และแท่งไฮไลต์สว่างสีฟ้า Cyan นีออน",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#06070a;display:flex;align-items:center;justify-content:center;perspective:420px;overflow:hidden;">
      <div class="a22-g" style="width:186px;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.09);position:relative;">
        <div style="position:absolute;left:12px;right:12px;top:44px;border-top:1px dashed rgba(255,255,255,0.35);"></div>
        <div style="display:flex;align-items:flex-end;justify-content:space-between;height:66px;gap:6px;">
          <div style="flex:1;height:36px;border-radius:4px;background:#262932;"></div>
          <div style="flex:1;height:26px;border-radius:4px;background:#262932;"></div>
          <div style="flex:1;height:40px;border-radius:4px;background:#262932;"></div>
          <div class="a22-hi" style="flex:1;height:56px;border-radius:4px;background:linear-gradient(180deg,#38bdf8,#06b6d4);box-shadow:0 0 18px rgba(6,182,212,0.85);"></div>
          <div style="flex:1;height:46px;border-radius:4px;background:#262932;"></div>
          <div style="flex:1;height:32px;border-radius:4px;background:#262932;"></div>
        </div>
      </div>
    </div>`,
    animate: (el) => {
      const g = el.querySelector(".a22-g");
      const hi = el.querySelector(".a22-hi");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.4 })
        .fromTo(g, { rotateX: 34, scale: 0.9 }, { rotateX: 6, scale: 1.04, duration: 0.85, ease: "expo.out" })
        .fromTo(hi, { scaleY: 0.2, transformOrigin: "bottom" }, { scaleY: 1, duration: 0.65, ease: "expo.out" }, "-=0.55");
    }
  },
  {
    id: "AE-23",
    cat: "aestudy",
    creator: "@__mcvisuals__",
    role: "Data",
    easing: "rolling counter + glowing pill rim",
    refUrl: "https://www.tiktok.com/@__mcvisuals__/video/7688729748096290080",
    tag: "@__mcvisuals__ · Score",
    title: "Neon Ring Pill Counters + Bracket → Hero Score",
    desc: "แคปซูลตัวเลขขอบเรืองแสงสีม่วง-ขาวเชื่อมด้วยปีกกาไฟไปสู่ตัวเลขคะแนนสรุปด้านบน",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:radial-gradient(circle at 50% 25%,rgba(167,139,250,0.22),#06070a 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;">
      <div style="font-size:24px;font-weight:800;color:#fff;letter-spacing:-0.02em;">Score <span class="a23-sc" style="color:#c4b5fd;">34</span> ▲</div>
      <div style="width:140px;height:10px;border-top:1.5px solid rgba(255,255,255,0.45);border-left:1.5px solid rgba(255,255,255,0.45);border-right:1.5px solid rgba(255,255,255,0.45);border-radius:6px 6px 0 0;"></div>
      <div style="display:flex;gap:8px;">
        <div class="a23-p" style="padding:5px 12px;border-radius:99px;background:rgba(255,255,255,0.06);border:1.5px solid #c4b5fd;box-shadow:0 0 14px rgba(196,181,253,0.45);color:#fff;font-size:11px;font-weight:700;">☽ 67</div>
        <div class="a23-p" style="padding:5px 12px;border-radius:99px;background:rgba(255,255,255,0.06);border:1.5px solid #93c5fd;box-shadow:0 0 14px rgba(147,197,253,0.45);color:#fff;font-size:11px;font-weight:700;">⏳ 43</div>
      </div>
    </div>`,
    animate: (el) => {
      const sc = el.querySelector(".a23-sc");
      const ps = el.querySelectorAll(".a23-p");
      const obj = { v: 12 };
      return gsap.timeline({ repeat: -1, repeatDelay: 0.45 })
        .fromTo(ps, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.14, duration: 0.45, ease: "back.out(1.7)" })
        .to(obj, { v: 84, duration: 0.9, ease: "expo.out", onUpdate: () => { sc.textContent = Math.round(obj.v); } }, "-=0.25");
    }
  },
  {
    id: "AE-24",
    cat: "aestudy",
    creator: "@__mcvisuals__",
    role: "Showcase",
    easing: "RGB rim glow + glass lock snap",
    refUrl: "https://www.tiktok.com/@__mcvisuals__/video/7688729748096290080",
    tag: "@__mcvisuals__ · Lock",
    title: "Frosted Squircle RGB Rim → Translucent Unlock Morph",
    desc: "ไอคอนทรง Squircle ขอบไฟนีออนฟ้า-แดง แปลงร่างเป็นแม่กุญแจกระจกฝ้าปลดล็อก",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#06070a;display:flex;align-items:center;justify-content:center;">
      <div class="a24-sq" style="width:62px;height:62px;border-radius:18px;background:rgba(255,255,255,0.06);border:1.5px solid rgba(255,255,255,0.3);box-shadow:-4px 0 18px rgba(56,189,248,0.5),4px 0 18px rgba(244,63,94,0.5);display:flex;align-items:center;justify-content:center;">
        <div class="a24-lk" style="font-size:24px;filter:drop-shadow(0 0 10px rgba(255,255,255,0.8));">🔒</div>
      </div>
    </div>`,
    animate: (el) => {
      const sq = el.querySelector(".a24-sq");
      const lk = el.querySelector(".a24-lk");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .call(() => { lk.textContent = "🔒"; })
        .fromTo(sq, { scale: 0.78, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "expo.out" })
        .to(sq, { scale: 1.12, boxShadow: "0 0 28px rgba(167,139,250,0.85)", duration: 0.35 }, "+=0.3")
        .call(() => { lk.textContent = "🔓"; })
        .to(sq, { scale: 1, duration: 0.35, ease: "back.out(2)" });
    }
  },
  {
    id: "AE-25",
    cat: "aestudy",
    creator: "@__mcvisuals__",
    role: "Finale",
    easing: "backlit glass pill -> brand cut",
    refUrl: "https://www.tiktok.com/@__mcvisuals__/video/7688729748096290080",
    tag: "@__mcvisuals__ · CTA",
    title: "Luminous Gradient Glass Pill (▶ Start) → Minimal Brand",
    desc: "ปุ่ม Start กระจกใสไล่สีม่วง-เทาเรืองแสงขอบบน กดแล้วซูมตัดเข้าชื่อแบรนด์มินิมอล",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:radial-gradient(circle at 50% 0%,rgba(139,92,246,0.22),#06070a 65%);display:flex;align-items:center;justify-content:center;">
      <div class="a25-btn" style="padding:10px 36px;border-radius:99px;background:linear-gradient(135deg,rgba(148,163,184,0.35),rgba(129,140,248,0.42));border:1px solid rgba(255,255,255,0.38);box-shadow:0 12px 30px rgba(99,102,241,0.3);color:#fff;font-size:13px;font-weight:700;">▶ Start</div>
      <div class="a25-wm" style="position:absolute;color:#fff;font-size:22px;font-weight:800;letter-spacing:-0.02em;opacity:0;">Opal Studio</div>
    </div>`,
    animate: (el) => {
      const btn = el.querySelector(".a25-btn");
      const wm = el.querySelector(".a25-wm");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .set(wm, { opacity: 0 })
        .fromTo(btn, { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "expo.out" })
        .to(btn, { scale: 0.92, duration: 0.14 }, "+=0.45")
        .to(btn, { scale: 1.35, opacity: 0, filter: "blur(6px)", duration: 0.28, ease: "expo.in" })
        .fromTo(wm, { scale: 0.88, opacity: 0, filter: "blur(6px)" }, { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.45, ease: "expo.out" }, "-=0.1");
    }
  },

  // =========================================================================
  // REF 08: @stepan.straufvfx (Gemini Ocean VFX) — 3 Shots (AE-26 .. AE-28)
  // =========================================================================
  {
    id: "AE-26",
    cat: "aestudy",
    creator: "@stepan.straufvfx",
    role: "Hook",
    easing: "diagonal mesh aura + prism swoop",
    refUrl: "https://www.tiktok.com/@stepan.straufvfx/video/7717725885213871383",
    tag: "@stepan.straufvfx · Aura",
    title: "Diagonal Blue-Emerald Mesh Aura + Rainbow Prism Swoop",
    desc: "แสงเมชสีน้ำเงิน-เขียวมรกตเฉียงมุมซ้าย พริซึมสีรุ้งพุ่งกวาดผ่านคำสำคัญกลางจอ",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:radial-gradient(circle at 12% 30%,rgba(59,130,246,0.72),transparent 46%),radial-gradient(circle at 8% 78%,rgba(16,185,129,0.58),transparent 42%),#020306;display:flex;align-items:center;justify-content:center;overflow:hidden;">
      <div style="font-size:14px;font-weight:700;color:#fff;"><span style="color:#60a5fa;">Everything</span> starts with <span class="a26-o">One</span></div>
      <div class="a26-pr" style="position:absolute;width:24px;height:14px;border-radius:4px;background:linear-gradient(120deg,#f59e0b,#ef4444,#3b82f6,#10b981);filter:blur(1px);box-shadow:0 0 18px rgba(56,189,248,0.85);"></div>
    </div>`,
    animate: (el) => {
      const pr = el.querySelector(".a26-pr");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.4 })
        .fromTo(pr, { x: -120, y: -38, rotation: -35, scale: 0.6 }, { x: 120, y: 28, rotation: 45, scale: 1.35, duration: 1.15, ease: "power3.inOut" });
    }
  },
  {
    id: "AE-27",
    cat: "aestudy",
    creator: "@stepan.straufvfx",
    role: "Prompt UI",
    easing: "floating prism + wide dark prompt",
    refUrl: "https://www.tiktok.com/@stepan.straufvfx/video/7717725885213871383",
    tag: "@stepan.straufvfx · Prompt",
    title: "Wide Dark Glass Prompt + Floating Rainbow Diamond",
    desc: "แถบ Prompt ยาวบางสีน้ำเงินเข้มพร้อมเพชรรุ้งลอยด้านบนและปุ่มส่งลูกศรสีน้ำเงิน",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:radial-gradient(circle at 35% 45%,#0c2454,#02040a 68%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;">
      <div class="a27-d" style="width:18px;height:18px;background:conic-gradient(#38bdf8,#10b981,#f59e0b,#ef4444,#38bdf8);clip-path:polygon(50% 0%,100% 50%,50% 100%,0% 50%);filter:blur(0.4px);"></div>
      <div style="width:190px;height:28px;border-radius:99px;background:rgba(15,23,42,0.75);border:1px solid rgba(147,197,253,0.28);padding:0 8px 0 12px;display:flex;align-items:center;justify-content:space-between;font-size:9px;color:#cbd5e1;">
        <span class="a27-t">+ make ocean visuals</span>
        <span class="a27-go" style="width:18px;height:18px;border-radius:50%;background:#3b82f6;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:9px;">↑</span>
      </div>
    </div>`,
    animate: (el) => {
      const d = el.querySelector(".a27-d");
      const go = el.querySelector(".a27-go");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.3 })
        .to(d, { y: -6, rotation: 180, duration: 1.1, ease: "sine.inOut", yoyo: true, repeat: 1 })
        .to(go, { scale: 1.25, boxShadow: "0 0 16px #38bdf8", duration: 0.25, yoyo: true, repeat: 1 }, 0.9);
    }
  },
  {
    id: "AE-28",
    cat: "aestudy",
    creator: "@stepan.straufvfx",
    role: "Showcase",
    easing: "expo.out DOF card dock",
    refUrl: "https://www.tiktok.com/@stepan.straufvfx/video/7717725885213871383",
    tag: "@stepan.straufvfx · Cards",
    title: "Halftone Night Sky + Orbiting DOF Cards Docking",
    desc: "การ์ดภาพ 4 ใบบินเข้ามาจากความเบลอ 3 มิติแล้วเรียงจอดเป็นแถวใต้ข้อความตอบกลับ AI",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:radial-gradient(circle at 50% 20%,#162b5c,#03060e 74%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;overflow:hidden;">
      <div style="font-size:10px;color:#e2e8f0;font-weight:600;">✦ Here are your visual slides:</div>
      <div style="display:flex;gap:6px;">
        <div class="a28-c" style="width:36px;height:40px;border-radius:7px;background:linear-gradient(135deg,#0284c7,#0f172a);border:1px solid rgba(56,189,248,0.45);"></div>
        <div class="a28-c" style="width:36px;height:40px;border-radius:7px;background:linear-gradient(135deg,#0369a1,#1e293b);border:1px solid rgba(56,189,248,0.45);"></div>
        <div class="a28-c" style="width:36px;height:40px;border-radius:7px;background:linear-gradient(135deg,#1d4ed8,#0f172a);border:1px solid rgba(56,189,248,0.45);"></div>
        <div class="a28-c" style="width:36px;height:40px;border-radius:7px;background:linear-gradient(135deg,#0ea5e9,#0c4a6e);border:1px solid rgba(56,189,248,0.45);"></div>
      </div>
    </div>`,
    animate: (el) => {
      const cs = el.querySelectorAll(".a28-c");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .fromTo(cs, { x: 70, y: -32, scale: 1.3, opacity: 0, filter: "blur(6px)" }, { x: 0, y: 0, scale: 1, opacity: 1, filter: "blur(0px)", stagger: 0.12, duration: 0.6, ease: "expo.out" });
    }
  },

  // =========================================================================
  // REF 09: @graftmotion (Red-Glow Search & Pin UI) — 3 Shots (AE-29 .. AE-31)
  // =========================================================================
  {
    id: "AE-29",
    cat: "aestudy",
    creator: "@graftmotion",
    role: "Hook",
    easing: "expo.out + scarlet aura bloom",
    refUrl: "https://www.tiktok.com/@graftmotion/video/7614891874532199694",
    tag: "@graftmotion · Hook",
    title: "Pure White Hook + Blooming Red Backlight Keyword",
    desc: "ข้อความดำหนาบนพื้นขาวสนิท พร้อมออร่าไฟสีแดงฟุ้งหลังคีย์เวิร์ดตัวแดงโดดเด่น",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#fff;display:flex;align-items:center;justify-content:center;">
      <div class="a29-g" style="position:absolute;right:54px;width:72px;height:52px;border-radius:50%;background:radial-gradient(circle,rgba(239,68,68,0.55),transparent 72%);filter:blur(10px);"></div>
      <div class="a29-t" style="position:relative;z-index:2;font-size:16px;font-weight:800;color:#111;">lacking <span style="color:#ef4444;">Ideas for</span></div>
    </div>`,
    animate: (el) => {
      const g = el.querySelector(".a29-g");
      const t = el.querySelector(".a29-t");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.45 })
        .fromTo(t, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, ease: "expo.out" })
        .fromTo(g, { scale: 0.4, opacity: 0 }, { scale: 1.2, opacity: 1, duration: 0.55, ease: "expo.out" }, "-=0.25");
    }
  },
  {
    id: "AE-30",
    cat: "aestudy",
    creator: "@graftmotion",
    role: "Prompt UI",
    easing: "blue-halo search + masonry card zoom",
    refUrl: "https://www.tiktok.com/@graftmotion/video/7614891874532199694",
    tag: "@graftmotion · Search",
    title: "Blue-Halo Search Typing → Masonry Pin Grid Zoom",
    desc: "แถบค้นหาเรืองแสงฟ้าอ่อน พิมพ์คำค้นหาแล้วการ์ด Masonry หลายขนาดเด้งขึ้นก่อนซูมการ์ดเด่นเข้าหน้าจอ",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:10px;overflow:hidden;">
      <div style="width:146px;height:22px;border-radius:99px;background:#f1f5f9;box-shadow:0 0 18px rgba(56,189,248,0.65),inset 0 0 0 1px rgba(56,189,248,0.35);display:flex;align-items:center;padding:0 10px;font-size:9px;color:#334155;font-weight:600;">🔍 UI animations</div>
      <div style="display:flex;gap:6px;align-items:flex-start;">
        <div class="a30-hero" style="width:54px;height:64px;border-radius:8px;background:linear-gradient(135deg,#2563eb,#38bdf8);box-shadow:0 6px 14px rgba(37,99,235,0.28);padding:6px;color:#fff;font-size:8px;font-weight:800;">Practice<br/>Better.</div>
        <div class="a30-side" style="display:flex;flex-direction:column;gap:5px;">
          <div style="width:54px;height:28px;border-radius:7px;background:#1e293b;"></div>
          <div style="width:54px;height:31px;border-radius:7px;background:linear-gradient(135deg,#f59e0b,#111827);"></div>
        </div>
      </div>
    </div>`,
    animate: (el) => {
      const h = el.querySelector(".a30-hero");
      const s = el.querySelector(".a30-side");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .fromTo([h, s], { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.45, ease: "expo.out" })
        .to(s, { opacity: 0.25, filter: "blur(2px)", duration: 0.35 }, "+=0.3")
        .to(h, { scale: 1.32, x: 26, y: -4, duration: 0.55, ease: "expo.out" }, "-=0.35");
    }
  },
  {
    id: "AE-31",
    cat: "aestudy",
    creator: "@graftmotion",
    role: "Finale",
    easing: "gloss sheen + tactile bounce",
    refUrl: "https://www.tiktok.com/@graftmotion/video/7614891874532199694",
    tag: "@graftmotion · Pill",
    title: "Glossy Red Action Pill (`Pinned`) + Sheen Sweep",
    desc: "ปุ่มแคปซูลสีแดงมันวาวมีแสงสะท้อนเฉียงกวาดผ่านพร้อมเด้งยืนยันสถานะ",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#fff;display:flex;align-items:center;justify-content:center;">
      <div class="a31-p" style="position:relative;padding:9px 30px;border-radius:11px;background:linear-gradient(180deg,#ff3b30,#dc2626);color:#fff;font-size:14px;font-weight:800;box-shadow:0 10px 24px rgba(220,38,38,0.38);overflow:hidden;">
        <span>Pinned</span>
        <div class="a31-sh" style="position:absolute;top:0;bottom:0;left:-30px;width:24px;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.65),transparent);transform:skewX(-24deg);"></div>
      </div>
    </div>`,
    animate: (el) => {
      const p = el.querySelector(".a31-p");
      const sh = el.querySelector(".a31-sh");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .fromTo(p, { scale: 0.75, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.42, ease: "back.out(2)" })
        .fromTo(sh, { x: 0 }, { x: 145, duration: 0.65, ease: "power2.inOut" }, "-=0.1");
    }
  },

  // =========================================================================
  // REF 10: @earnedits.motion (Acid-Lime Organic Studio) — 3 Shots (AE-32 .. AE-34)
  // =========================================================================
  {
    id: "AE-32",
    cat: "aestudy",
    creator: "@earnedits.motion",
    role: "Hook",
    easing: "organic lime blob + kinetic split",
    refUrl: "https://www.tiktok.com/@earnedits.motion/video/7682908603438746901",
    tag: "@earnedits.motion · Lime",
    title: "Organic Acid-Lime Blob Wash + Split-Weight Headline",
    desc: "พื้นขาวสะอาดตัดกับก้อนสีเขียวมะนาวออร์แกนิกเบลอฟุ้งด้านข้างและฟอนต์สีเขียวเข้ม-อ่อน",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#f7f8fa;display:flex;align-items:center;justify-content:center;overflow:hidden;">
      <div class="a32-b1" style="position:absolute;right:-26px;top:-22px;width:96px;height:96px;border-radius:42% 58% 62% 38%;background:#84cc16;filter:blur(8px);opacity:0.85;"></div>
      <div class="a32-b2" style="position:absolute;left:-28px;bottom:-26px;width:84px;height:84px;border-radius:58% 42% 48% 52%;background:#a3e635;filter:blur(10px);opacity:0.75;"></div>
      <div class="a32-t" style="position:relative;z-index:2;font-size:15px;font-weight:800;color:#14532d;">Filming <span style="color:#84cc16;">Anything</span></div>
    </div>`,
    animate: (el) => {
      const b1 = el.querySelector(".a32-b1");
      const b2 = el.querySelector(".a32-b2");
      const t = el.querySelector(".a32-t");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.3 })
        .fromTo(t, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "expo.out" }, 0)
        .to(b1, { x: -12, y: 10, rotation: 25, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: 1 }, 0)
        .to(b2, { x: 10, y: -10, rotation: -20, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: 1 }, 0);
    }
  },
  {
    id: "AE-33",
    cat: "aestudy",
    creator: "@earnedits.motion",
    role: "Prompt UI",
    easing: "neon green press -> pulse square",
    refUrl: "https://www.tiktok.com/@earnedits.motion/video/7682908603438746901",
    tag: "@earnedits.motion · Generate",
    title: "Macro Neon-Green `Generate ✨` → Frosted Pulse Box",
    desc: "ซูมมาโครที่ปุ่ม Generate สีเขียวนีออนสว่าง แล้วตัดเข้ากล่องสี่เหลี่ยมมืดเต้นคำว่า Generating",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:radial-gradient(circle at 80% 50%,rgba(132,204,22,0.38),#060904 65%);display:flex;align-items:center;justify-content:center;overflow:hidden;">
      <div class="a33-btn" style="padding:12px 22px;border-radius:12px;background:#22c55e;color:#f7fee7;font-size:13px;font-weight:800;box-shadow:0 0 32px rgba(34,197,94,0.85);">Generate ✨</div>
      <div class="a33-sq" style="position:absolute;width:96px;height:96px;border-radius:14px;background:radial-gradient(circle,rgba(255,255,255,0.22),#171915);border:1px solid rgba(255,255,255,0.18);display:flex;align-items:center;justify-content:center;color:#bef264;font-size:12px;font-weight:800;opacity:0;">Generating</div>
    </div>`,
    animate: (el) => {
      const btn = el.querySelector(".a33-btn");
      const sq = el.querySelector(".a33-sq");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.4 })
        .set(sq, { opacity: 0 })
        .fromTo(btn, { scale: 0.85, opacity: 0 }, { scale: 1.05, opacity: 1, duration: 0.4, ease: "expo.out" })
        .to(btn, { scale: 0.9, duration: 0.12 }, "+=0.25")
        .to(btn, { scale: 1.3, opacity: 0, duration: 0.22 })
        .fromTo(sq, { scale: 0.78, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "expo.out" })
        .to(sq, { scale: 1.08, duration: 0.45, yoyo: true, repeat: 1, ease: "sine.inOut" });
    }
  },
  {
    id: "AE-34",
    cat: "aestudy",
    creator: "@earnedits.motion",
    role: "Finale",
    easing: "expo.out 3D glossy folder rise",
    refUrl: "https://www.tiktok.com/@earnedits.motion/video/7682908603438746901",
    tag: "@earnedits.motion · Folder",
    title: "3D Glossy Blue Folder Pop-Up Under Bold Headline",
    desc: "โฟลเดอร์สีฟ้ามันวาว 3 มิติเลื่อนขึ้นจากขอบล่างใต้พาดหัวสีดำ-เขียว สำหรับแจกไฟล์/สรุปบทเรียน",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#f8fafc;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:20px;overflow:hidden;">
      <div style="font-size:14px;font-weight:800;color:#111;">Editors <span style="color:#16a34a;">Grab the Kit</span></div>
      <div class="a34-f" style="margin-top:14px;width:108px;height:76px;border-radius:12px;background:radial-gradient(circle at 65% 35%,#93c5fd,#0284c7 52%,#0c4a6e 100%);box-shadow:0 16px 32px rgba(2,132,199,0.45);position:relative;">
        <div style="position:absolute;top:-10px;left:0;width:44px;height:14px;border-radius:8px 8px 0 0;background:#0369a1;"></div>
      </div>
    </div>`,
    animate: (el) => {
      const f = el.querySelector(".a34-f");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .fromTo(f, { y: 80, scale: 0.86 }, { y: 0, scale: 1, duration: 0.62, ease: "expo.out" })
        .to(f, { y: -6, duration: 0.55, ease: "sine.inOut", yoyo: true, repeat: 1 });
    }
  },

  // =========================================================================
  // REF 11: @kreatively.ke (High-Energy Red Kinetic Collage) — 3 Shots (AE-35 .. AE-37)
  // =========================================================================
  {
    id: "AE-35",
    cat: "aestudy",
    creator: "@kreatively.ke",
    role: "Hook",
    easing: "fast orbital swirl + zoom center",
    refUrl: "https://www.tiktok.com/@kreatively.ke/video/7645240334447938830",
    tag: "@kreatively.ke · Swirl",
    title: "High-Speed Circular Image Carousel Around Question",
    desc: "วงแหวนภาพประกอบหมุนวนเร็วรอบคำถามตรงกลาง เหมาะเปิดคลิปแนะนำหัวข้อ/สินค้าแบบตื่นเต้น",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;">
      <div class="a35-w" style="position:absolute;width:118px;height:118px;">
        <div style="position:absolute;top:0;left:47px;width:24px;height:24px;border-radius:6px;background:#ef4444;"></div>
        <div style="position:absolute;right:6px;top:24px;width:24px;height:24px;border-radius:6px;background:#f59e0b;"></div>
        <div style="position:absolute;right:6px;bottom:24px;width:24px;height:24px;border-radius:6px;background:#fb7185;"></div>
        <div style="position:absolute;bottom:0;left:47px;width:24px;height:24px;border-radius:6px;background:#dc2626;"></div>
        <div style="position:absolute;left:6px;bottom:24px;width:24px;height:24px;border-radius:6px;background:#ea580c;"></div>
        <div style="position:absolute;left:6px;top:24px;width:24px;height:24px;border-radius:6px;background:#f97316;"></div>
      </div>
      <div style="position:relative;z-index:2;font-size:13px;font-weight:900;color:#111;background:rgba(255,255,255,0.88);padding:3px 8px;border-radius:6px;">พร้อมเริ่ม?</div>
    </div>`,
    animate: (el) => {
      const w = el.querySelector(".a35-w");
      return gsap.timeline({ repeat: -1 }).to(w, { rotation: 360, duration: 3.4, ease: "none" });
    }
  },
  {
    id: "AE-36",
    cat: "aestudy",
    creator: "@kreatively.ke",
    role: "Showcase",
    easing: "fast Y-blur vertical pill cascade",
    refUrl: "https://www.tiktok.com/@kreatively.ke/video/7645240334447938830",
    tag: "@kreatively.ke · Cascade",
    title: "Vertical Red Pill Cascade with Y-Motion Blur",
    desc: "แถบข้อความสีแดงเข้มไหลเด้งเรียงลงมาเร็วพร้อมโมชันเบลอแนวตั้ง เหมาะไล่จุดเด่น 3–4 ข้อ",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;overflow:hidden;">
      <div class="a36-b" style="padding:5px 16px;border-radius:99px;background:#dc2626;color:#fff;font-size:10px;font-weight:700;">1. ไอเสียดีเซล 52%</div>
      <div class="a36-b" style="padding:5px 16px;border-radius:99px;background:#b91c1c;color:#fff;font-size:10px;font-weight:700;">2. การเผาเกษตร 30%</div>
      <div class="a36-b" style="padding:5px 16px;border-radius:99px;background:#18181b;color:#fff;font-size:10px;font-weight:700;">3. กับดักฝาชีครอบ</div>
    </div>`,
    animate: (el) => {
      const bs = el.querySelectorAll(".a36-b");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.45 })
        .fromTo(bs, { y: -44, opacity: 0, filter: "blur(5px)" }, { y: 0, opacity: 1, filter: "blur(0px)", stagger: 0.14, duration: 0.36, ease: "expo.out" })
        .to(bs, { y: 44, opacity: 0, stagger: 0.08, duration: 0.25, ease: "expo.in" }, "+=0.65");
    }
  },
  {
    id: "AE-37",
    cat: "aestudy",
    creator: "@kreatively.ke",
    role: "Showcase",
    easing: "camera pan across white app grid",
    refUrl: "https://www.tiktok.com/@kreatively.ke/video/7645240334447938830",
    tag: "@kreatively.ke · App Grid",
    title: "App Card Grid Pan-Zoom + Slide-Up Option Rows",
    desc: "กล้องแพนซูมผ่านการ์ดเมนูแอปสีขาวสะอาด โฟกัสทีละตัวเลือกพร้อมปุ่ม CTA สีแดง",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#e5e7eb;display:flex;align-items:center;justify-content:center;overflow:hidden;">
      <div class="a37-g" style="display:flex;gap:8px;">
        <div style="width:68px;height:82px;border-radius:12px;background:#fff;padding:8px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;box-shadow:0 4px 12px rgba(0,0,0,0.06);">
          <div style="width:26px;height:26px;border-radius:50%;background:#f59e0b;"></div>
          <div style="font-size:8px;font-weight:700;color:#111;">N95 Mask</div>
          <div style="padding:2px 8px;border-radius:99px;background:#dc2626;color:#fff;font-size:7px;">Select</div>
        </div>
        <div style="width:68px;height:82px;border-radius:12px;background:#fff;padding:8px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;box-shadow:0 4px 12px rgba(0,0,0,0.06);">
          <div style="width:26px;height:26px;border-radius:50%;background:#10b981;"></div>
          <div style="font-size:8px;font-weight:700;color:#111;">HEPA Filter</div>
          <div style="padding:2px 8px;border-radius:99px;background:#dc2626;color:#fff;font-size:7px;">Select</div>
        </div>
      </div>
    </div>`,
    animate: (el) => {
      const g = el.querySelector(".a37-g");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.35 })
        .fromTo(g, { x: 26, scale: 0.9 }, { x: -24, scale: 1.15, duration: 1.4, ease: "power3.inOut", yoyo: true, repeat: 1 });
    }
  },

  // =========================================================================
  // REF 12: @rehmaneditor999 (Editorial Paper Grid & Shadow) — 3 Shots (AE-38 .. AE-40)
  // =========================================================================
  {
    id: "AE-38",
    cat: "aestudy",
    creator: "@rehmaneditor999",
    role: "Hook",
    easing: "paper curl drop + window shadow",
    refUrl: "https://www.tiktok.com/@rehmaneditor999/video/7542673196038802695",
    tag: "@rehmaneditor999 · Paper",
    title: "Pinned Paper Note + Window-Blinds Sunlight Shadow",
    desc: "กระดาษโน้ตปักหมุดแดงมุมพับบนพื้นกริดอบอุ่นพร้อมเงาแสงหน้าต่างพาดผ่าน สไตล์ Editorial",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background-color:#d8d5ce;background-image:linear-gradient(to right,rgba(0,0,0,0.08) 1px,transparent 1px),linear-gradient(to bottom,rgba(0,0,0,0.08) 1px,transparent 1px);background-size:20px 20px;display:flex;align-items:center;justify-content:center;overflow:hidden;">
      <div style="position:absolute;inset:0;background:linear-gradient(125deg,rgba(0,0,0,0.22) 0 22%,transparent 22% 48%,rgba(0,0,0,0.16) 48% 66%,transparent 66%);pointer-events:none;"></div>
      <div class="a38-p" style="position:relative;width:116px;height:94px;background:#f7f5f0;border-radius:4px 4px 16px 4px;box-shadow:0 12px 24px rgba(0,0,0,0.22);padding:16px 10px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">
        <div style="position:absolute;top:-5px;width:11px;height:11px;border-radius:50%;background:#dc2626;box-shadow:0 2px 5px rgba(0,0,0,0.35);"></div>
        <div style="font-size:10px;color:#475569;">Tired of</div>
        <div style="font-size:16px;font-weight:900;color:#dc2626;">hunting</div>
      </div>
    </div>`,
    animate: (el) => {
      const p = el.querySelector(".a38-p");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.45 })
        .fromTo(p, { y: -30, rotation: -6, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 0.6, ease: "expo.out" })
        .to(p, { y: 3, rotation: 1.5, duration: 0.85, ease: "sine.inOut", yoyo: true, repeat: 1 });
    }
  },
  {
    id: "AE-39",
    cat: "aestudy",
    creator: "@rehmaneditor999",
    role: "Kinetic Type",
    easing: "mixed sans + italic serif + curves",
    refUrl: "https://www.tiktok.com/@rehmaneditor999/video/7542673196038802695",
    tag: "@rehmaneditor999 · Serif",
    title: "Mixed Bold Sans + Italic Serif Over Ribbon Curves",
    desc: "ผสมฟอนต์ Sans หนากับฟอนต์ Serif ตัวเอียงคลาสสิกบนเส้นโค้งริบบิ้นโปร่งแสงสไตล์แมกกาซีน",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#e4e2dc;display:flex;align-items:center;justify-content:center;overflow:hidden;">
      <svg style="position:absolute;inset:0;width:100%;height:100%;" viewBox="0 0 240 140" fill="none">
        <path class="a39-l" d="M-10 20 Q120 120 250 15" stroke="rgba(15,23,42,0.18)" stroke-width="8"/>
        <path class="a39-l" d="M-10 120 Q120 20 250 125" stroke="rgba(15,23,42,0.14)" stroke-width="8"/>
      </svg>
      <div class="a39-t" style="position:relative;z-index:2;text-align:center;line-height:1.15;color:#111;">
        <div style="font-size:15px;font-weight:800;">Make your lesson</div>
        <div style="font-size:21px;font-family:Georgia,serif;font-style:italic;color:#1d4ed8;">stand out</div>
      </div>
    </div>`,
    animate: (el) => {
      const t = el.querySelector(".a39-t");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .fromTo(t, { scale: 0.88, opacity: 0, filter: "blur(5px)" }, { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.55, ease: "expo.out" });
    }
  },
  {
    id: "AE-40",
    cat: "aestudy",
    creator: "@rehmaneditor999",
    role: "Showcase",
    easing: "expo.out 4-tile puzzle interlock",
    refUrl: "https://www.tiktok.com/@rehmaneditor999/video/7542673196038802695",
    tag: "@rehmaneditor999 · Puzzle",
    title: "4-Piece Interlocking Puzzle Tile Snap Reveal",
    desc: "ชิ้นจิ๊กซอว์ 4 ชิ้นพุ่งเข้าประกบกันแน่นตรงกลาง เหมาะเล่าเรื่องปัจจัยหลายอย่างที่ประกอบกัน",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#dddad3;display:flex;align-items:center;justify-content:center;">
      <div style="display:grid;grid-template-columns:36px 36px;gap:3px;">
        <div class="a40-1" style="width:36px;height:36px;border-radius:6px;background:#1e1f24;color:#fff;font-size:14px;font-weight:900;display:flex;align-items:center;justify-content:center;">P</div>
        <div class="a40-2" style="width:36px;height:36px;border-radius:6px;background:#1e1f24;color:#fff;font-size:14px;font-weight:900;display:flex;align-items:center;justify-content:center;">M</div>
        <div class="a40-3" style="width:36px;height:36px;border-radius:6px;background:#1e1f24;color:#fbbf24;font-size:14px;font-weight:900;display:flex;align-items:center;justify-content:center;">2</div>
        <div class="a40-4" style="width:36px;height:36px;border-radius:6px;background:#1e1f24;color:#fbbf24;font-size:14px;font-weight:900;display:flex;align-items:center;justify-content:center;">.5</div>
      </div>
    </div>`,
    animate: (el) => {
      return gsap.timeline({ repeat: -1, repeatDelay: 0.55 })
        .fromTo(el.querySelector(".a40-1"), { x: -34, y: -24, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.5, ease: "expo.out" }, 0)
        .fromTo(el.querySelector(".a40-2"), { x: 34, y: -24, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.5, ease: "expo.out" }, 0.08)
        .fromTo(el.querySelector(".a40-3"), { x: -34, y: 24, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.5, ease: "expo.out" }, 0.16)
        .fromTo(el.querySelector(".a40-4"), { x: 34, y: 24, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.5, ease: "expo.out" }, 0.24);
    }
  },

  // =========================================================================
  // REF 13: @beingmayy (Apple Minimal Timer, Bezier & Health UI) — 2 Shots (AE-41 .. AE-42)
  // =========================================================================
  {
    id: "AE-41",
    cat: "aestudy",
    creator: "@beingmayy",
    role: "Data",
    easing: "expo.inOut pill morph (blue -> green)",
    refUrl: "https://www.tiktok.com/@beingmayy/video/7661728180885097749",
    tag: "@beingmayy · Timer",
    title: "Apple Countdown Ring Card → Green `Yes` Pill Morph",
    desc: "การ์ดนาฬิกาวงแหวนสีฟ้าสไตล์ Apple บนพื้นดำ หดรูปเนียน ๆ เป็นแคปซูลวงแหวนสีเขียวคำว่า Yes",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#0e0f12;display:flex;align-items:center;justify-content:center;">
      <div class="a41-box" style="width:166px;height:76px;border-radius:20px;background:#e5e7eb;display:flex;align-items:center;justify-content:center;gap:14px;padding:0 16px;">
        <div class="a41-ring" style="width:42px;height:42px;border-radius:50%;border:4px solid #38bdf8;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;color:#111;">01:00</div>
        <div class="a41-txt" style="font-size:13px;font-weight:800;color:#111;">Under 1m</div>
      </div>
    </div>`,
    animate: (el) => {
      const box = el.querySelector(".a41-box");
      const ring = el.querySelector(".a41-ring");
      const txt = el.querySelector(".a41-txt");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .call(() => { txt.textContent = "Under 1m"; })
        .set(box, { width: 166, height: 76, borderRadius: 20 })
        .set(ring, { borderColor: "#38bdf8", width: 42, height: 42 })
        .to(box, { width: 132, height: 46, borderRadius: 99, duration: 0.55, ease: "expo.inOut", delay: 0.55 })
        .to(ring, { borderColor: "#22c55e", width: 30, height: 30, duration: 0.55, ease: "expo.inOut" }, "<")
        .call(() => { txt.textContent = "Yes"; }, null, "-=0.25");
    }
  },
  {
    id: "AE-42",
    cat: "aestudy",
    creator: "@beingmayy",
    role: "Showcase",
    easing: "bezier speed-graph + heart pill morph",
    refUrl: "https://www.tiktok.com/@beingmayy/video/7661728180885097749",
    tag: "@beingmayy · Apple UI",
    title: "Apple Health Metric Pill → Pulsing Heart Morph",
    desc: "การ์ด Apple Health ไล่แถบวัดค่าแล้วแปลงร่างเป็นหัวใจสีชมพูแดงเต้นนุ่ม ๆ บนพื้นเทาอ่อน",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;background:#d8d8dc;display:flex;align-items:center;justify-content:center;">
      <div class="a42-card" style="width:158px;height:58px;border-radius:16px;background:rgba(248,248,250,0.92);box-shadow:0 10px 26px rgba(0,0,0,0.1);padding:10px 14px;display:flex;flex-direction:column;justify-content:space-between;">
        <div style="display:flex;justify-content:space-between;font-size:9px;font-weight:700;color:#f43f5e;"><span>♥ Air Health</span><span style="color:#94a3b8;">AQI</span></div>
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <span style="font-size:10px;font-weight:700;color:#111;">Good Air</span>
          <span style="width:42px;height:8px;border-radius:99px;background:#fda4af;display:inline-block;position:relative;overflow:hidden;"><span style="position:absolute;left:0;top:0;bottom:0;width:65%;background:#f43f5e;border-radius:99px;"></span></span>
        </div>
      </div>
      <div class="a42-heart" style="position:absolute;font-size:38px;color:#f43f5e;filter:drop-shadow(0 6px 18px rgba(244,63,94,0.45));opacity:0;">♥</div>
    </div>`,
    animate: (el) => {
      const card = el.querySelector(".a42-card");
      const h = el.querySelector(".a42-heart");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.45 })
        .set(h, { opacity: 0, scale: 0.5 })
        .fromTo(card, { scale: 0.88, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "expo.out" })
        .to(card, { scale: 0.55, opacity: 0, borderRadius: 99, duration: 0.35, ease: "expo.in" }, "+=0.55")
        .to(h, { opacity: 1, scale: 1.15, duration: 0.4, ease: "back.out(2)" }, "-=0.12")
        .to(h, { scale: 0.96, duration: 0.28, yoyo: true, repeat: 1 });
    }
  }
];
