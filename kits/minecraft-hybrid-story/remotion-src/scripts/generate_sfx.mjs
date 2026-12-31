#!/usr/bin/env node
/**
 * Procedural Stereo WAV Synth for Minecraft Hybrid Story 20.00s Demo
 * Generates chill storytelling synth pad + crisp synced SFX:
 *   - Paper slide whooshes (3.77s, 13.70s)
 *   - Staggered Minecraft Crafting slot pop clicks (4.50s - 6.80s)
 *   - Nether Star sparkle + Beacon output chime (6.47s, 7.10s)
 *   - Tooltip pop + Sword crit slash + Wither white-smoke defeat poof + XP chimes (9.00s - 12.20s)
 *   - HDR Beacon Beam ignition chord (15.10s)
 */

import fs from "node:fs";
import path from "node:path";

const SR = 48000;
const DURATION = 20.0;
const SAMPLES = Math.floor(SR * DURATION);
const L = new Float32Array(SAMPLES);
const R = new Float32Array(SAMPLES);

function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

// Deterministic PRNG for repeatable paper/smoke noise
let seed = 133791;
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
    const env = Math.sin(Math.min(1, t * 14) * (Math.PI / 2)) * Math.pow(1 - t, 1.8);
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

// 1. Warm Chill Storytelling Lo-Fi Chord Bed (C418-inspired warm pads)
const chords = [
  { t: 0.0, d: 4.5, notes: [261.63, 329.63, 392.0, 493.88] }, // Cmaj7
  { t: 4.2, d: 4.8, notes: [220.0, 261.63, 329.63, 392.0] }, // Am7
  { t: 8.8, d: 5.0, notes: [174.61, 220.0, 261.63, 329.63] }, // Fmaj7
  { t: 13.7, d: 6.2, notes: [196.0, 246.94, 293.66, 392.0, 587.33] }, // Gadd9 epic warm lift
];
for (const c of chords) {
  for (let ni = 0; ni < c.notes.length; ni++) {
    const f = c.notes[ni];
    addTone(c.t, c.d, f, f, 0.055, "sine", (ni - 1.5) * 0.25);
    addTone(c.t, c.d, f * 2, f * 2, 0.015, "tri", (1.5 - ni) * 0.25);
  }
}

// 2. Paper Slide-In Whoosh (frame 226 = 3.77s)
addWhoosh(3.76, 0.42, 0.28, -1);

// 3. Staggered Crafting 3x3 Slot Pops (baseFrame 240 = 4.00s)
const slotFrames = [270, 278, 286, 294, 302, 324, 334, 344];
slotFrames.forEach((f, i) => {
  const sec = f / 60;
  addTone(sec, 0.09, 520 + i * 38, 760 + i * 42, 0.16, "tri", (i % 3 - 1) * 0.35);
});

// Nether Star Hero Drop (frame 388 = 6.47s)
addTone(388 / 60, 0.45, 784, 1568, 0.18, "sine", 0);
addTone(392 / 60, 0.52, 1174.66, 1568, 0.12, "tri", 0.2);

// Output Beacon Crafted Chime (frame 426 = 7.10s)
addTone(426 / 60, 0.55, 659.25, 659.25, 0.15, "sine", 0.3);
addTone(431 / 60, 0.65, 987.77, 987.77, 0.15, "sine", 0.35);
addTone(436 / 60, 0.78, 1318.5, 1318.5, 0.14, "sine", 0.4);

// 4. Tooltip Pop (frame 540 = 9.00s)
addTone(9.0, 0.14, 420, 680, 0.15, "sine", 0.35);

// Sword Crit Slash inside Boss Tooltip (frame 540 + 52 = 592 = 9.87s)
addWhoosh(9.8, 0.18, 0.26, 1);
addTone(9.87, 0.16, 280, 95, 0.28, "softsq", 0.25);
addTone(9.88, 0.22, 1280, 880, 0.14, "tri", 0.25);

// Wither White-Smoke Poof (frame 540 + 110 = 650 = 10.83s)
addWhoosh(10.83, 0.52, 0.32, 0);
addTone(10.83, 0.38, 150, 52, 0.26, "sine", 0.2);

// Nether Star Loot + XP Orbs Chimes (frame 660..695 = 11.00s - 11.60s)
addTone(11.02, 0.45, 1046.5, 1046.5, 0.14, "sine", 0.3);
addTone(11.12, 0.45, 1318.5, 1318.5, 0.14, "sine", 0.2);
addTone(11.24, 0.55, 1568.0, 1568.0, 0.14, "sine", 0.4);
addTone(11.38, 0.5, 2093.0, 2093.0, 0.1, "sine", 0.25);

// 5. Paper Whip-Out Transition into HDR Cut-In (frame 822 = 13.70s)
addWhoosh(13.68, 0.38, 0.3, 1);

// 6. HDR Beacon Beam Ignition Power-Up Chord (frame 828 + 78 = 906 = 15.10s)
addTone(15.1, 1.8, 130.81, 130.81, 0.22, "sine", 0);
addTone(15.1, 2.2, 523.25, 1046.5, 0.16, "tri", -0.2);
addTone(15.14, 2.4, 783.99, 1567.98, 0.14, "sine", 0.2);
addTone(15.2, 2.5, 1046.5, 2093.0, 0.12, "sine", 0);
addWhoosh(15.08, 0.65, 0.22, 0);

// 7. Outro Card Soft Slide (frame 1092 = 18.20s)
addWhoosh(18.18, 0.32, 0.18, -1);
addTone(18.3, 0.9, 523.25, 523.25, 0.1, "sine", 0);
addTone(18.4, 1.0, 783.99, 783.99, 0.09, "sine", 0);

// Soft fade-out last 0.4s
for (let i = Math.floor(19.6 * SR); i < SAMPLES; i++) {
  const g = (SAMPLES - i) / (0.4 * SR);
  L[i] *= g;
  R[i] *= g;
}

// Write 16-bit PCM Stereo WAV
const outWav = path.resolve("public/audio.wav");
fs.mkdirSync(path.dirname(outWav), { recursive: true });
const dataBytes = SAMPLES * 4;
const buf = Buffer.alloc(44 + dataBytes);
buf.write("RIFF", 0);
buf.writeUInt32LE(36 + dataBytes, 4);
buf.write("WAVE", 8);
buf.write("fmt ", 12);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20); // PCM
buf.writeUInt16LE(2, 22); // Stereo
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
console.log(`Generated ${outWav} (${(buf.length / 1024).toFixed(1)} KB)`);
