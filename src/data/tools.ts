export type Tool = { name: string; file: string };

/** Logo diekstrak dari LOGO TOOLS.svg milik Rihdo. */
export const tools: Tool[] = [
  { name: "CorelDRAW", file: "coreldraw" },
  { name: "Affinity", file: "affinity" },
  { name: "Canva", file: "canva" },
  { name: "Ibis Paint", file: "ibispaint" },
  { name: "Adobe Lightroom", file: "lightroom" },
  { name: "CapCut", file: "capcut" },
  { name: "Alight Motion", file: "alightmotion" },
  { name: "Pinterest", file: "pinterest" },
  { name: "Claude", file: "claude" },
  { name: "ChatGPT", file: "chatgpt" },
  { name: "Gemini", file: "gemini" },
  { name: "VS Code", file: "vscode" },
  { name: "Microsoft Word", file: "word" },
  { name: "Microsoft Excel", file: "excel" },
  { name: "File Explorer", file: "explorer" },
];

export const toolSrc = (file: string) => `/tools/${file}.webp`;
