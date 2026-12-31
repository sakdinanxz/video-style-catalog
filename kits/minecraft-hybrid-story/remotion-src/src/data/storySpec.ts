export type CraftItemId =
  | "glass"
  | "nether_star"
  | "obsidian"
  | "beacon"
  | null;

export interface CaptionCue {
  id: string;
  startFrame: number;
  endFrame: number;
  text: string;
  highlight?: string;
  theme: "dark" | "light";
  tag?: string;
}

export interface StorySpec {
  fps: number;
  width: number;
  height: number;
  totalFrames: number;
  beats: {
    gameplayIntro: { start: number; end: number };
    paperSlideIn: { start: number; duration: number };
    craftingUi: { start: number; end: number };
    bossTooltip: { start: number; end: number };
    paperWipeOut: { start: number; duration: number };
    lumibonCutIn: { start: number; end: number };
    outroCard: { start: number; end: number };
  };
  crafting: {
    title: string;
    outputLabel: string;
    grid: [
      [CraftItemId, CraftItemId, CraftItemId],
      [CraftItemId, CraftItemId, CraftItemId],
      [CraftItemId, CraftItemId, CraftItemId]
    ];
    output: CraftItemId;
    focusSlot: [number, number]; // [row, col] hovered for tooltip
  };
  tooltip: {
    itemName: string;
    rarityTag: string;
    bossName: string;
    thaiLines: string[];
    metaStats: { label: string; value: string }[];
  };
  captions: CaptionCue[];
}

export const STORY_SPEC: StorySpec = {
  fps: 60,
  width: 1280,
  height: 720,
  totalFrames: 1200, // 20.00s @ 60fps (<50s short-form storytelling blueprint)
  beats: {
    gameplayIntro: { start: 0, end: 270 }, // 0.00s - 4.50s (underlaps slide-in smoothly)
    paperSlideIn: { start: 226, duration: 36 }, // 3.77s - 4.37s
    craftingUi: { start: 240, end: 846 }, // 4.00s - 14.10s (Crafting + Boss Tooltip live on white paper)
    bossTooltip: { start: 540, end: 846 }, // 9.00s - 14.10s
    paperWipeOut: { start: 822, duration: 30 }, // 13.70s - 14.20s
    lumibonCutIn: { start: 828, end: 1110 }, // 13.80s - 18.50s
    outroCard: { start: 1092, end: 1200 }, // 18.20s - 20.00s
  },
  crafting: {
    title: "Crafting",
    outputLabel: "Beacon",
    // Authentic Minecraft Beacon 3x3 Recipe:
    // Row 0: Glass, Glass, Glass
    // Row 1: Glass, Nether Star, Glass
    // Row 2: Obsidian, Obsidian, Obsidian
    grid: [
      ["glass", "glass", "glass"],
      ["glass", "nether_star", "glass"],
      ["obsidian", "obsidian", "obsidian"],
    ],
    output: "beacon",
    focusSlot: [1, 1],
  },
  tooltip: {
    itemName: "Nether Star",
    rarityTag: "Boss Drop",
    bossName: "Wither",
    thaiLines: [
      "ดรอปจากการปราบบอส Wither เท่านั้น",
      "ใช้เป็นแกนกลางปลุกพลังแสง Beacon",
    ],
    metaStats: [
      { label: "ความหายาก", value: "ระดับตำนาน" },
      { label: "อัตราดรอป", value: "100% · 1 ชิ้น" },
    ],
  },
  captions: [
    {
      id: "c1",
      startFrame: 18,
      endFrame: 120,
      text: "อยากได้พลังแสง Beacon แบบนี้...",
      highlight: "Beacon",
      theme: "dark",
      tag: "ACT 01 · WORLD",
    },
    {
      id: "c2",
      startFrame: 124,
      endFrame: 224,
      text: "ก่อนอื่น ต้องรู้จักสูตรคราฟต์ของมันก่อน!",
      highlight: "สูตรคราฟต์",
      theme: "dark",
    },
    {
      id: "c3",
      startFrame: 264,
      endFrame: 410,
      text: "วาง Glass 5 ชิ้น + Obsidian 3 ก้อนเป็นฐาน",
      highlight: "Glass 5",
      theme: "light",
      tag: "CRAFTING 3×3",
    },
    {
      id: "c4",
      startFrame: 414,
      endFrame: 534,
      text: "และหัวใจสำคัญตรงกลาง... Nether Star!",
      highlight: "Nether Star!",
      theme: "light",
    },
    {
      id: "c5",
      startFrame: 556,
      endFrame: 700,
      text: "ซึ่งต้องปราบบอส Wither ให้ระเบิดเป็นควันขาวก่อน",
      highlight: "ควันขาว",
      theme: "light",
      tag: "BOSS DROP",
    },
    {
      id: "c6",
      startFrame: 704,
      endFrame: 816,
      text: "พอบอสล้ม ดาว Nether Star ก็จะดรอปออกมาทันที!",
      highlight: "Nether Star",
      theme: "light",
    },
    {
      id: "c7",
      startFrame: 858,
      endFrame: 985,
      text: "เอาไปวางบนพีระมิดเหล็ก แล้วปลุกพลังแสง...",
      highlight: "ปลุกพลังแสง",
      theme: "dark",
      tag: "HDR CUT-IN",
    },
    {
      id: "c8",
      startFrame: 990,
      endFrame: 1094,
      text: "แค่นี้ Beacon ระดับตำนานก็พร้อมลุย!",
      highlight: "Beacon",
      theme: "dark",
    },
  ],
};
