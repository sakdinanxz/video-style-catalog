#!/usr/bin/env node
/**
 * Auto-sync & AES-256-GCM encrypt portable .md skill files for EVERY style in video-style-catalog/index.html.
 *
 * Password lookup order:
 *   1. process.env.SKILL_DL_PASS
 *   2. ./.download-key (local gitignored file, chmod 600)
 *
 * Usage:
 *   node /Users/dovyqwe/video-style-catalog/sync_downloads.mjs
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const INDEX_HTML = path.join(ROOT, "index.html");
const DOWNLOADS_DIR = path.join(ROOT, "downloads");
const KEY_FILE = path.join(ROOT, ".download-key");
const ITERATIONS = 120000;

const SKILL_ROOTS = [
  "/Users/dovyqwe/.agents/skills",
  "/Users/dovyqwe/.gemini/config/plugins/claude-skills/skills",
  "/Users/dovyqwe/.claude/skills",
  "/Users/dovyqwe/.gemini/config/plugins/superpowers/skills",
  path.join(ROOT, "skills"),
];

// Explicit style-id -> skill folder(s) mapping (auto-fallback parses skillLabel for any future style!)
const STYLE_TO_SKILLS = {
  "diorama-25d-cinema": ["diorama-25d-cinema"],
  "remotion-cartoon-replica": ["remotion-cartoon-replica"],
  "ai-bento-popout-60fps": ["ai-bento-popout-60fps"],
  "ig-edit": ["ig-edit"],
  "minecraft-3char-cinema-16x9": ["minecraft-3char-cinema-16x9"],
  "minecraft-vertical-1m-zombie": ["minecraft-vertical-1m-zombie"],
  "minecraft-3d-viral-cover": ["minecraft-3d-viral-cover"],
  "minecraft-horizontal-16x9": ["minecraft-horizontal-16x9"],
  "minecraft-shader-clone-16x9": ["minecraft-shader-clone-16x9"],
  "minecraft-remotion-bsl-replica-16x9": ["minecraft-remotion-bsl-replica-16x9"],
  "minecraft-hybrid-story-16x9": ["minecraft-hybrid-story-16x9"],
  "hybrid-25d-camera": ["hybrid-25d-camera"],
  "minecraft-stickman": ["minecraft-stickman"],
  "minecraft-stickman-cover": ["minecraft-stickman-cover"],
  "shopee-mode-a": ["shopee100ai"],
  "shopee-mode-b": ["shopee100ai"],
  "shopee-mode-c": ["shopee100ai"],
  "shopee-mode-d": ["shopee100ai"],
  "shopee-mode-f": ["shopee100ai"],
  "shopee-mode-fp": ["shopee100ai"],
  "shopee-mode-g": ["shopee100ai"],
  "shopee-mode-h": ["shopee100ai"],
  "shopee-mode-i": ["shopee100ai"],
  "tiktok-mode-a": ["tiktok-workflow-portable"],
  "tiktok-mode-b": ["tiktok-workflow-portable"],
  "tiktok-mode-b-v4": ["__CUSTOM_MODE_B_V4__"],
  "tiktok-mode-b-v5": ["__CUSTOM_MODE_B_V5__"],
  "tiktok-mode-b-v6": ["__CUSTOM_MODE_B_V6__"],
  "clay-visual-explainer": ["clay-visual-explainer"],
  "tiktok-mode-b-v2-hookmix": ["tiktok-workflow-portable"],
  "ai100dohype": ["ai100dohype"],
  "pm-style-1": ["product-motion-styles"],
  "pm-style-2": ["product-motion-styles"],
  "pm-style-3": ["product-motion-styles"],
  "pm-style-4": ["product-motion-styles"],
  "kinetic-talking-head": ["kinetic-talking-head"],
  "capcut-edit-personal": ["capcut-edit"],
  "tiktok-team-7": ["tiktok-team"],
  "explainer-132-styles": ["doorless-explainer-video"],
  "vox-photo-collage": ["vox"],
  "procedural-animate": ["animate"],
  "infographic-chart-motion": ["animated-infographic", "chart-animation"],
  "ghost-editor-auto": ["ghost-editor"],
  "short-youtube-broll-clips": ["editing", "short-editing", "youtube-editing", "broll", "clips"],
  "short-translate-dub": ["short-translate"],
  "publish-zernio": ["publish", "zernio-publish"],
};

function readPassword() {
  if (process.env.SKILL_DL_PASS && process.env.SKILL_DL_PASS.trim()) {
    return process.env.SKILL_DL_PASS.trim();
  }
  if (fs.existsSync(KEY_FILE)) {
    const k = fs.readFileSync(KEY_FILE, "utf8").trim();
    if (k) return k;
  }
  throw new Error("Missing password: set SKILL_DL_PASS env var or create local gitignored .download-key");
}

function findSkillMd(skillName) {
  if (skillName === "__CUSTOM_MODE_B_V4__") {
    const custom = "/Users/dovyqwe/.agents/skills/tiktok-workflow-mode-b-v4/SKILL.md";
    if (fs.existsSync(custom)) return custom;
    return findSkillMd("tiktok-workflow");
  }
  if (skillName === "__CUSTOM_MODE_B_V5__") {
    const custom = "/Users/dovyqwe/.agents/skills/tiktok-workflow-mode-b-v5/SKILL.md";
    if (fs.existsSync(custom)) return custom;
    return findSkillMd("tiktok-workflow");
  }
  if (skillName === "__CUSTOM_MODE_B_V6__") {
    const custom = "/Users/dovyqwe/.agents/skills/tiktok-workflow-mode-b-v6/SKILL.md";
    if (fs.existsSync(custom)) return custom;
    return findSkillMd("tiktok-workflow");
  }
  if (skillName === "minecraft-remotion-bsl-replica-16x9") {
    const inRepo = path.join(ROOT, "kits", "minecraft-remotion-bsl-replica", "SKILL.md");
    if (fs.existsSync(inRepo)) return inRepo;
  }
  if (skillName === "minecraft-hybrid-story-16x9") {
    const inRepo = path.join(ROOT, "kits", "minecraft-hybrid-story", "SKILL.md");
    if (fs.existsSync(inRepo)) return inRepo;
  }
  for (const root of SKILL_ROOTS) {
    const candidate = path.join(root, skillName, "SKILL.md");
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

function resolveSkillNamesForStyle(style) {
  if (STYLE_TO_SKILLS[style.id]) return STYLE_TO_SKILLS[style.id];
  // Auto-discover for any newly added card in index.html!
  const candidates = new Set();
  candidates.add(style.id);
  if (style.skillLabel) {
    for (const part of style.skillLabel.split(/[\/,&+]/)) {
      const clean = part.trim().toLowerCase();
      if (clean) candidates.add(clean);
    }
  }
  if (style.skill) candidates.add(style.skill);

  const found = [];
  for (const c of candidates) {
    if (findSkillMd(c)) found.push(c);
  }
  return found;
}

function stripFrontmatter(raw) {
  const m = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?/);
  if (!m) return { frontmatter: "", body: raw.trim() };
  return { frontmatter: m[1].trim(), body: raw.slice(m[0].length).trim() };
}

function extractStylesFromHtml(html) {
  const m = html.match(/const STYLES = (\[[\s\S]*?\n    \]);/);
  if (!m) throw new Error("Could not find `const STYLES = [...]` in index.html");
  const ctx = {};
  return vm.runInNewContext(`(${m[1]})`, ctx);
}

function buildPortableMarkdown(style) {
  const skillNames = resolveSkillNamesForStyle(style);

  // Special case: our handcrafted standalone Mode B v4 / v5 / v6 .md
  if (
    skillNames.length === 1 &&
    (skillNames[0] === "__CUSTOM_MODE_B_V4__" ||
      skillNames[0] === "__CUSTOM_MODE_B_V5__" ||
      skillNames[0] === "__CUSTOM_MODE_B_V6__")
  ) {
    const p = findSkillMd(skillNames[0]);
    return {
      markdown: fs.readFileSync(p, "utf8"),
      sources: [p],
    };
  }

  const loaded = [];
  for (const sn of skillNames) {
    const p = findSkillMd(sn);
    if (p) {
      loaded.push({ name: sn, path: p, raw: fs.readFileSync(p, "utf8") });
    }
  }

  const safeDesc = String(style.desc || style.title || "")
    .replace(/\s+/g, " ")
    .replace(/"/g, '\\"');
  const today = new Date().toISOString().slice(0, 10);

  const headerLines = [
    "---",
    `name: ${style.id}`,
    `description: "${safeDesc}"`,
    "---",
    "",
    `# ${style.title}`,
    "",
    `> **Video Style Catalog Export** • สไตล์: \`${style.id}\` • สกิลต้นทาง: \`${style.skillLabel}\` • อัปเดต: ${today}`,
    "",
    "## คำสั่งเรียกใช้งานด่วน (Prompt Template)",
    "",
    "```text",
    style.prompt,
    "```",
    "",
    "## สรุปสไตล์ & สเปกหลัก",
    "",
    `- **อัตราส่วน:** ${style.ratio}`,
    `- **Engine:** ${style.engine}`,
    `- **เหมาะกับ:** ${style.bestFor}`,
    ...(style.features || []).map((f) => `- **จุดเด่น:** ${f}`),
    ...(style.specs || []).map((sp) => `- **สเปก:** ${sp}`),
    "",
    "## วิธีติดตั้งสกิลนี้บนเครื่องอื่น (Portable Setup)",
    "",
    `1. เปลี่ยนชื่อไฟล์ \`${style.id}.md\` เป็น \`SKILL.md\` แล้ววางในโฟลเดอร์สกิลของเครื่องปลายทาง:`,
    `   - **Antigravity / Personal Skills:** \`~/.agents/skills/${style.id}/SKILL.md\``,
    `   - **Claude Code / Claude Skills:** \`~/.claude/skills/${style.id}/SKILL.md\``,
    "2. หรือแนบไฟล์ `.md` นี้ลงในแชท AI แล้วก๊อปปี้คำสั่งด้านบนไปใช้งานได้ทันที",
    "",
  ];

  const bodySections = [];
  if (loaded.length === 1) {
    const { body } = stripFrontmatter(loaded[0].raw);
    bodySections.push("---", "", `<!-- Full SKILL.md from ${loaded[0].name} -->`, "", body);
  } else if (loaded.length > 1) {
    bodySections.push("---", "", `# คู่มือ SKILL.md ฉบับเต็ม (รวม ${loaded.length} สกิลในชุดนี้)`);
    for (const item of loaded) {
      const { body } = stripFrontmatter(item.raw);
      bodySections.push("", "---", "", `## [Skill: ${item.name}]`, "", body);
    }
  }

  return {
    markdown: [...headerLines, ...bodySections, ""].join("\n"),
    sources: loaded.map((x) => x.path),
  };
}

function encryptPayload(plaintext, filename, password) {
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const key = crypto.pbkdf2Sync(password, salt, ITERATIONS, 32, "sha256");
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const enc = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  const combined = Buffer.concat([enc, tag]);
  return {
    v: 1,
    alg: "AES-256-GCM",
    kdf: "PBKDF2-SHA256",
    iterations: ITERATIONS,
    filename,
    salt: salt.toString("base64"),
    iv: iv.toString("base64"),
    data: combined.toString("base64"),
  };
}

function tryDecryptExisting(encPath, password) {
  if (!fs.existsSync(encPath)) return null;
  try {
    const p = JSON.parse(fs.readFileSync(encPath, "utf8"));
    const key = crypto.pbkdf2Sync(password, Buffer.from(p.salt, "base64"), p.iterations, 32, "sha256");
    const buf = Buffer.from(p.data, "base64");
    const dec = crypto.createDecipheriv("aes-256-gcm", key, Buffer.from(p.iv, "base64"));
    dec.setAuthTag(buf.subarray(buf.length - 16));
    const plain = Buffer.concat([dec.update(buf.subarray(0, buf.length - 16)), dec.final()]).toString("utf8");
    return { filename: p.filename, content: plain };
  } catch {
    return null;
  }
}

function formatThaiTimestamp() {
  const now = new Date();
  const y = now.getFullYear();
  const mo = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const h = String(now.getHours()).padStart(2, "0");
  const mi = String(now.getMinutes()).padStart(2, "0");
  return `${y}-${mo}-${d} ${h}:${mi}`;
}

function main() {
  const password = readPassword();
  const html = fs.readFileSync(INDEX_HTML, "utf8");
  const styles = extractStylesFromHtml(html);

  fs.mkdirSync(DOWNLOADS_DIR, { recursive: true });

  const keepFiles = new Set(["manifest.json"]);
  const manifestItems = [];
  let updatedCount = 0;

  for (const style of styles) {
    const { markdown, sources } = buildPortableMarkdown(style);
    const filename =
      style.id === "tiktok-mode-b-v4"
        ? "tiktok-workflow-mode-b-v4.md"
        : style.id === "tiktok-mode-b-v5"
          ? "tiktok-workflow-mode-b-v5.md"
          : style.id === "tiktok-mode-b-v6"
            ? "tiktok-workflow-mode-b-v6.md"
            : `${style.id}.md`;
    const encName = `${style.id}.enc.json`;
    const encPath = path.join(DOWNLOADS_DIR, encName);
    keepFiles.add(encName);

    const existing = tryDecryptExisting(encPath, password);
    if (!existing || existing.content !== markdown || existing.filename !== filename) {
      const payload = encryptPayload(markdown, filename, password);
      fs.writeFileSync(encPath, JSON.stringify(payload) + "\n", "utf8");
      updatedCount++;
    }

    manifestItems.push({
      id: style.id,
      filename,
      bytes: Buffer.byteLength(markdown, "utf8"),
      sources: sources.map((p) => path.basename(path.dirname(p))),
    });
  }

  // Remove stale .enc.json files for deleted cards
  let removedCount = 0;
  for (const fn of fs.readdirSync(DOWNLOADS_DIR)) {
    if (!keepFiles.has(fn) && fn.endsWith(".enc.json")) {
      fs.unlinkSync(path.join(DOWNLOADS_DIR, fn));
      removedCount++;
    }
  }

  const manifestPath = path.join(DOWNLOADS_DIR, "manifest.json");
  const prevManifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : null;
  const manifestChanged =
    updatedCount > 0 ||
    removedCount > 0 ||
    !prevManifest ||
    JSON.stringify(prevManifest.items) !== JSON.stringify(manifestItems);

  if (manifestChanged) {
    const manifest = {
      updatedAt: formatThaiTimestamp(),
      count: manifestItems.length,
      items: manifestItems,
    };
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  }

  const missingSrc = manifestItems.filter((x) => x.sources.length === 0).map((x) => x.id);
  console.log(`Synced ${manifestItems.length} styles (updated: ${updatedCount}, removed: ${removedCount}) in ${DOWNLOADS_DIR}`);
  if (missingSrc.length) {
    console.warn("Styles with metadata-only (no SKILL.md matched):", missingSrc);
  } else {
    console.log("100% of styles backed by live SKILL.md files!");
  }
}

main();
