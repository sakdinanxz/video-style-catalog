#!/usr/bin/env node
/**
 * Procedural Stereo WAV Synth for 26.00s Minecraft Hybrid Story v3 Showcase
 * Synced to all 6 beats:
 *   0.00s - 4.50s: Daylight Village -> Villager Alert Sting (2.20s)
 *   4.27s - 14.13s: Paper Whoosh -> Crafting Pops -> Wither Crit Slash & White-Smoke Poof + XP Orbs
 *   13.70s - 18.40s: Paper Whip-Out -> Dramatic Red Underlit Bass Hit (13.80s) -> Deadpan Cabin Cut (15.60s)
 *   18.40s - 24.47s: Cherry Night Beacon Ignition Chord (19.67s) -> Zoomify Whoosh (20.20s) -> Chicken Plop! (21.33s)
 *   24.20s - 26.00s: Minimal Outro Slide & Warm Resolution Chord
 */

import fs from "node:fs";
import path from "node:path";

const SR = 48000;
const DURATION = 26.0;
const SAMPLES = Math.floor(SR * DURATION);
const L = new Float32Array(SAMPLES);
const R = new Float32Array(SAMPLES);

function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

let seed = 918273;
function rand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 0xffffffff;
}

function addTone(startSec, durSec, freqStart, freqEnd, amp, type = "sine", pan = 0) {
  const s0 = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  const panL = Math.cos(((pan + 1) * Math.PI) / 4);
  const panR = Math.sin(((pan + 1) * Math.PI) / 4);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const idx = s0 + i;
    if (idx < 0 || idx >= SAMPLES) continue;
    const t = i / len;
    const f = freqStart + (freqEnd - freqStart) * t;
    phase += (2 * Math.PI * f) / SR;
    let wave = 0;
    if (type === "sine") wave = Math.sin(phase);
    else if (type === "tri") wave = (2 / Math.PI) * Math.asin(Math.sin(phase));
    else if (type === "softsq") wave = Math.tanh(Math.sin(phase) * 2.2);
    const env = Math.sin(Math.min(1, t * 14) * (Math.PI / 2)) * Math.pow(1 - t, 1.75);
    const val = wave * env * amp;
    L[idx] += val * panL;
    R[idx] += val * panR;
  }
}

function addWhoosh(startSec, durSec, amp = 0.22, dir = 1) {
  const s0 = Math.floor(startSec * SR);
  const len = Math.floor(durSec * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const idx = s0 + i;
    if (idx < 0 || idx >= SAMPLES) continue;
    const t = i / len;
    const n = rand() * 2 - 1;
    const alpha = 0.04 + Math.sin(t * Math.PI) * 0.24;
    lp = lp + alpha * (n - lp);
    const env = Math.pow(Math.sin(t * Math.PI), 1.3);
    const pan = dir * (t * 2 - 1) * 0.7;
    const panL = Math.cos(((pan + 1) * Math.PI) / 4);
    const panR = Math.sin(((pan + 1) * Math.PI) / 4);
    L[idx] += lp * env * amp * panL;
    R[idx] += lp * env * amp * panR;
  }
}

// Warm C418-inspired Storytelling Pad Progression across 26s
const chords = [
  { t: 0.0, d: 4.6, notes: [261.63, 329.63, 392.0, 493.88] }, // Cmaj7 (peaceful village)
  { t: 4.5, d: 4.6, notes: [220.0, 261.63, 329.63, 392.0] },  // Am7 (crafting focus)
  { t: 8.9, d: 5.0, notes: [174.61, 220.0, 261.63, 329.63] }, // Fmaj7 (boss tooltip)
  { t: 13.8, d: 4.6, notes: [146.83, 220.0, 261.63, 329.63] }, // Dm9 (night cabin plan)
  { t: 18.4, d: 7.4, notes: [196.0, 246.94, 293.66, 392.0, 587.33] }, // Gadd9 (cherry beacon triumph)
];
for (const c of chords) {
  for (let ni = 0; ni < c.notes.length; ni++) {
    const f = c.notes[ni];
    addTone(c.t, c.d, f, f, 0.052, "sine", (ni - 1.5) * 0.24);
    addTone(c.t, c.d, f * 2, f * 2, 0.014, "tri", (1.5 - ni) * 0.24);
  }
}

// Beat 1B: Villager ECU Dramatic Snap-Cut + Eye Dart Sting (frame 132 = 2.20s, eye dart 3.23s)
addTone(2.2, 0.28, 165, 92, 0.26, "sine", 0);
addTone(2.6, 0.12, 440, 390, 0.12, "tri", -0.2);
addTone(3.23, 0.14, 390, 520, 0.14, "tri", 0.25);

// Beat 2: Paper Slide-In (frame 256 = 4.27s) + Crafting 3x3 Slot Pops (baseFrame 270 = 4.50s)
addWhoosh(4.26, 0.42, 0.28, -1);
const slotFrames = [300, 308, 316, 324, 332, 354, 364, 374];
slotFrames.forEach((f, i) => {
  addTone(f / 60, 0.09, 520 + i * 38, 760 + i * 42, 0.16, "tri", ((i % 3) - 1) * 0.35);
});
// Nether Star Hero Drop (frame 418 = 6.97s) + Beacon Output (frame 456 = 7.60s)
addTone(418 / 60, 0.45, 784, 1568, 0.18, "sine", 0);
addTone(422 / 60, 0.52, 1174.66, 1568, 0.12, "tri", 0.2);
addTone(456 / 60, 0.55, 659.25, 659.25, 0.15, "sine", 0.3);
addTone(461 / 60, 0.65, 987.77, 987.77, 0.15, "sine", 0.35);
addTone(466 / 60, 0.78, 1318.5, 1318.5, 0.14, "sine", 0.4);

// Beat 3: Boss Tooltip (frame 534 = 8.90s)
addTone(534 / 60, 0.14, 420, 680, 0.15, "sine", 0.35);
// Sword Crit Slash (534 + 52 = 586 = 9.77s)
addWhoosh(9.7, 0.18, 0.26, 1);
addTone(9.77, 0.16, 280, 95, 0.28, "softsq", 0.25);
addTone(9.78, 0.22, 1280, 880, 0.14, "tri", 0.25);
// Wither White-Smoke Poof (534 + 110 = 644 = 10.73s)
addWhoosh(10.73, 0.52, 0.32, 0);
addTone(10.73, 0.38, 150, 52, 0.26, "sine", 0.2);
// Nether Star + XP Orbs Chimes (10.92s - 11.30s)
addTone(10.92, 0.45, 1046.5, 1046.5, 0.14, "sine", 0.3);
addTone(11.02, 0.45, 1318.5, 1318.5, 0.14, "sine", 0.2);
addTone(11.14, 0.55, 1568.0, 1568.0, 0.14, "sine", 0.4);
addTone(11.28, 0.5, 2093.0, 2093.0, 0.1, "sine", 0.25);

// Beat 4: Paper Whip-Out (frame 822 = 13.70s) -> Dramatic Red Reveal (13.80s) -> Deadpan Cabin Cut (15.60s)
addWhoosh(13.68, 0.36, 0.3, 1);
addTone(13.82, 0.65, 110, 58, 0.3, "sine", 0);
addTone(15.6, 0.14, 330, 440, 0.14, "tri", 0);
addTone(16.1, 0.1, 440, 494, 0.08, "sine", 0.3);

// Beat 5: Cherry Night Cut-In (18.40s) -> Beacon Ignition (1104 + 76 = 1180 = 19.67s)
addWhoosh(18.38, 0.28, 0.2, 0);
addTone(19.67, 1.8, 130.81, 130.81, 0.22, "sine", 0);
addTone(19.67, 2.2, 523.25, 1046.5, 0.16, "tri", -0.2);
addTone(19.71, 2.4, 783.99, 1567.98, 0.14, "sine", 0.2);
addTone(19.77, 2.5, 1046.5, 2093.0, 0.12, "sine", 0);
addWhoosh(19.65, 0.62, 0.22, 0);

// Zoomify Whip-Zoom Whoosh (1104 + 108 = 1212 = 20.20s)
addWhoosh(20.18, 0.35, 0.22, -1);

// Cheeky Chicken Landing Plop + Cluck Boing! (1104 + 176 = 1280 = 21.33s)
addTone(21.48, 0.14, 320, 620, 0.2, "tri", 0.1);
addTone(21.62, 0.12, 880, 640, 0.16, "sine", 0.15);
addTone(21.76, 0.16, 740, 980, 0.14, "tri", 0.1);

// Beat 6: Outro Slide (frame 1452 = 24.20s)
addWhoosh(24.18, 0.32, 0.18, -1);
addTone(24.3, 1.1, 523.25, 523.25, 0.1, "sine", 0);
addTone(24.42, 1.2, 783.99, 783.99, 0.09, "sine", 0);

// Soft fade-out last 0.4s
for (let i = Math.floor(25.6 * SR); i < SAMPLES; i++) {
  const g = (SAMPLES - i) / (0.4 * SR);
  L[i] *= g;
  R[i] *= g;
}

const outWav = path.resolve("public/audio.wav");
fs.mkdirSync(path.dirname(outWav), { recursive: true });
const dataBytes = SAMPLES * 4;
const buf = Buffer.alloc(44 + dataBytes);
buf.write("RIFF", 0);
buf.writeUInt32LE(36 + dataBytes, 4);
buf.write("WAVE", 8);
buf.write("fmt ", 12);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write("data", 36);
buf.writeUInt32LE(dataBytes, 40);

for (let i = 0; i < SAMPLES; i++) {
  const vl = Math.round(clamp(L[i], -0.98, 0.98) * 32767);
  const vr = Math.round(clamp(R[i], -0.98, 0.98) * 32767);
  buf.writeInt16LE(vl, 44 + i * 4);
  buf.writeInt16LE(vr, 44 + i * 4 + 2);
}

fs.writeFileSync(outWav, buf);
console.log(`Generated ${outWav} (${(buf.length / 1024).toFixed(1)} KB, ${DURATION}s)`);
