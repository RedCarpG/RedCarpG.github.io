import chroniq from "../assets/img/projects/chroniq.webp";
import chatroom from "../assets/img/projects/chatroom.webp";
import tictactoe from "../assets/img/projects/tictactoe.webp";
import lostviking from "../assets/img/projects/lostviking.webp";
import bebarball from "../assets/img/projects/BeBarBall.webp";
import discordBot from "../assets/img/projects/discord-bot.webp";
import post0 from "../assets/img/projects/post0.webp";
import post1 from "../assets/img/projects/post1.webp";
import post2 from "../assets/img/projects/post2.webp";
import post3 from "../assets/img/projects/post3.webp";
import art0 from "../assets/img/projects/art0.webp";
import banner0 from "../assets/img/projects/banner0.webp";
import banner1 from "../assets/img/projects/banner1.webp";
import banner2 from "../assets/img/projects/banner2.webp";
import banner3 from "../assets/img/projects/banner3.webp";
import banner4 from "../assets/img/projects/banner4.webp";

/** ChroniQ starts in Chinese; lang=en asks it for English. */
export const CHRONIQ_URL = "https://redcarpg.github.io/ChroniQ/?lang=en";
export const LOST_VIKING_URL = "https://redcarpg.github.io/LostViking-pygame/";

export type Work = {
  id: string;
  title: string;
  description: string;
  tools: string[];
  /** Colour taken from the work itself, used for the card's hover state. */
  accent: string;
  image?: string;
  /** "contain" for small images that should not be cropped or enlarged. */
  imageFit?: "cover" | "contain";
  /** Lines shown instead of an image. */
  coverLines?: string[];
  repo?: string;
  link?: { href: string; label: string };
};

export type WorkGroup = { id: string; title: string; lead: string; works: Work[] };

const chroniqWork: Work = {
  id: "chroniq",
  title: "ChroniQ",
  description:
    "Calendar, night sky and chart reading in the browser. Lunar dates, moon phases, a star map and three chart systems, computed on the device and usable offline.",
  tools: ["React", "TypeScript", "Vite", "PWA"],
  accent: "#d8bf8c",
  image: chroniq,
  repo: "https://github.com/RedCarpG/ChroniQ",
  link: { href: CHRONIQ_URL, label: "Open" },
};

const lostVikingWork: Work = {
  id: "lost-viking",
  title: "Lost Viking",
  description:
    "A vertical shooter set in the StarCraft II universe: six stages, two bosses, a ship that transforms to switch weapons. Runs on the desktop and in the browser.",
  tools: ["Python", "Pygame", "pygbag", "Aseprite"],
  accent: "#9b7fe6",
  image: lostviking,
  repo: "https://github.com/RedCarpG/LostViking-pygame",
  link: { href: LOST_VIKING_URL, label: "Play" },
};

const skillsWork: Work = {
  id: "agent-skills",
  title: "Agent Skills",
  description:
    "Ten skills for AI coding agents such as Claude Code, Cursor and Codex. Each one comes out of a real project and ships with scripts and evals.",
  tools: ["Claude Code", "Cursor", "Codex", "Node.js"],
  accent: "#f59e0b",
  coverLines: [
    "frontend-verification",
    "animation-capture",
    "immersive-cultural-ui",
    "live2d-vrm-animation",
    "vrm-model-conversion",
    "tauri-sidecar-desktop",
    "multi-session-dev",
  ],
  repo: "https://github.com/RedCarpG/redcarpg-skills",
};

export const featuredWorks: Work[] = [chroniqWork, lostVikingWork, skillsWork];

export const workGroups: WorkGroup[] = [
  {
    id: "web-ai",
    title: "Web & AI",
    lead: "Things that run in a browser, and tools for working with AI.",
    works: [
      chroniqWork,
      skillsWork,
      {
        id: "chat-room",
        title: "Global Chat Room",
        description: "A real-time chat room open to everyone who visits.",
        tools: ["Next.js", "Firebase", "TypeScript", "SCSS"],
        accent: "#4ade80",
        image: chatroom,
        repo: "https://github.com/RedCarpG/Website-Chat_Demo",
        link: { href: "https://website-chat-demo.vercel.app/", label: "Open" },
      },
      {
        id: "discord-bot",
        title: "Discord AI Bot",
        description: "A Discord bot that answers through the OpenAI API.",
        tools: ["Node.js", "discord.js", "OpenAI API"],
        accent: "#facc15",
        image: discordBot,
        imageFit: "contain",
        repo: "https://github.com/RedCarpG/cirra-discord",
      },
    ],
  },
  {
    id: "games",
    title: "Games",
    lead: "Small games, most of them with my own art.",
    works: [
      lostVikingWork,
      {
        id: "tic-tac-toe",
        title: "Tic Tac Toe",
        description: "Tic-tac-toe in the browser, with pieces and cursors I designed in Figma.",
        tools: ["React", "JavaScript", "CSS", "Figma"],
        accent: "#f9a8d4",
        image: tictactoe,
        repo: "https://github.com/RedCarpG/JavaScript-Game-TicTacToe",
        link: { href: "https://redcarpg.github.io/JavaScript-Game-TicTacToe/", label: "Play" },
      },
      {
        id: "bebarball",
        title: "BeBarBall",
        description: "A two-paddle ball game, my first game in Pygame.",
        tools: ["Python", "Pygame"],
        accent: "#e4e4e7",
        image: bebarball,
        repo: "https://github.com/RedCarpG/Python-Pygame-Bebarball",
      },
    ],
  },
];

export type DesignImage = { src: string; alt: string; width: number; height: number };

export const posters: DesignImage[] = [
  { src: post2, alt: "Poster 1", width: 1459, height: 1920 },
  { src: post0, alt: "Poster 2", width: 539, height: 709 },
  { src: post1, alt: "Poster 3", width: 539, height: 709 },
  { src: post3, alt: "Poster 4", width: 497, height: 674 },
  { src: art0, alt: "Illustration", width: 1080, height: 1920 },
];

export const banners: DesignImage[] = [
  { src: banner0, alt: "E-commerce banner 1", width: 1920, height: 700 },
  { src: banner1, alt: "E-commerce banner 2", width: 1920, height: 700 },
  { src: banner2, alt: "E-commerce banner 3", width: 1920, height: 700 },
  { src: banner3, alt: "E-commerce banner 4", width: 1920, height: 700 },
  { src: banner4, alt: "E-commerce banner 5", width: 1920, height: 700 },
];
