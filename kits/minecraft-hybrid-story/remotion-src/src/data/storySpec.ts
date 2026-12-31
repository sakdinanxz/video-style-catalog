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
    villageIntro: { start: number; end: number };
    paperSlideIn: { start: number; duration: number };
    craftingUi: { start: number; end: number };
    bossTooltip: { start: number; end: number };
    paperWipeOut: { start: number; duration: number };
    cabinStaging: { start: number; end: number };
    cherryCutIn: { start: number; end: number };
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
    focusSlot: [number, number];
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
  totalFrames: 1560, // 26.00s @ 60fps — full 6-beat showcase combining 11.39 + 11.40 + 11.41 + Hybrid UI
  beats: {
    villageIntro: { start: 0, end: 292 }, // 0.00s - 4.87s (Shot 1A Village + Shot 1B Villager ECU DOF)
    paperSlideIn: { start: 256, duration: 34 }, // 4.27s - 4.83s
    craftingUi: { start: 270, end: 848 }, // 4.50s - 14.13s
    bossTooltip: { start: 534, end: 848 }, // 8.90s - 14.13s
    paperWipeOut: { start: 822, duration: 28 }, // 13.70s - 14.17s
    cabinStaging: { start: 828, end: 1104 }, // 13.80s - 18.40s (Shot 4A Red Reveal + Shot 4B Flat Cabin Wide)
    cherryCutIn: { start: 1104, end: 1468 }, // 18.40s - 24.47s (Shot 5A Beacon Ignition + Shot 5B Zoomify DOF + Chicken)
    outroCard: { start: 1452, end: 1560 }, // 24.20s - 26.00s
  },
  crafting: {
    title: "Crafting",
    outputLabel: "Beacon",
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
      startFrame: 14,
      endFrame: 126,
      text: "หมู่บ้านกำลังสงบสุขอยู่ดีๆ...",
      highlight: "หมู่บ้าน",
      theme: "dark",
    },
    {
      id: "c2",
      startFrame: 138,
      endFrame: 254,
      text: "จู่ๆ ลุงวิลลาเจอร์ก็หันขวับ... ฝูง Pillager บุก!",
      highlight: "Pillager",
      theme: "dark",
    },
    {
      id: "c3",
      startFrame: 288,
      endFrame: 422,
      text: "ต้องรีบคราฟต์ Beacon: Glass 5 + Obsidian 3",
      highlight: "Beacon",
      theme: "light",
    },
    {
      id: "c4",
      startFrame: 428,
      endFrame: 526,
      text: "แล้ววาง Nether Star ไว้ตรงกลาง!",
      highlight: "Nether Star",
      theme: "light",
    },
    {
      id: "c5",
      startFrame: 552,
      endFrame: 696,
      text: "ต้องปราบบอส Wither ให้ระเบิดเป็นควันขาวก่อน",
      highlight: "ควันขาว",
      theme: "light",
    },
    {
      id: "c6",
      startFrame: 702,
      endFrame: 816,
      text: "พอบอสล้ม ดาว Nether Star ก็จะดรอปออกมาทันที",
      highlight: "Nether Star",
      theme: "light",
    },
    {
      id: "c7",
      startFrame: 842,
      endFrame: 932,
      text: "ได้ดาวมาแล้ว... คืนนี้แหละได้เวลาเอาคืน!",
      highlight: "เอาคืน!",
      theme: "dark",
    },
    {
      id: "c8",
      startFrame: 944,
      endFrame: 1094,
      text: "วางแผนหน้าบ้านกับลุงให้เรียบร้อย...",
      highlight: "หน้าบ้าน",
      theme: "dark",
    },
    {
      id: "c9",
      startFrame: 1122,
      endFrame: 1255,
      text: "จุดลำแสง Beacon กลางป่าซากุระ!",
      highlight: "Beacon",
      theme: "dark",
    },
    {
      id: "c10",
      startFrame: 1268,
      endFrame: 1442,
      text: "พร้อมลุย... เดี๋ยว ไก่ขึ้นไปทำอะไรบนหัว?!",
      highlight: "บนหัว?!",
      theme: "dark",
    },
  ],
};
