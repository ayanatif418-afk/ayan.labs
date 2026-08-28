export interface SoftwareItem {
  name: string;
  image: string;
  tags: string[];
}

export const software: SoftwareItem[] = [
  {
    name: "Illustrator",
    image: "/images/software/illustrator.webp",
    tags: ["Brand Identity", "Vector Design", "Advertising Design"],
  },
  {
    name: "Photoshop",
    image: "/images/software/photoshop.webp",
    tags: ["Photo Compositing", "Retouching", "Campaign Art"],
  },
  {
    name: "Canva",
    image: "/images/software/canva.webp",
    tags: ["Rapid Layouts", "Social Templates", "Client Drafts"],
  },
  {
    name: "Cursor",
    image: "/images/software/cursor.jpeg",
    tags: ["AI Pair Programming", "Full-Stack Builds"],
  },
  {
    name: "Claude",
    image: "/images/software/claude.webp",
    tags: ["AI-Assisted Development", "Content & Copy"],
  },
  {
    name: "ChatGPT",
    image: "/images/software/chatgpt.webp",
    tags: ["Research", "Ideation", "Debugging"],
  },
  {
    name: "Codex",
    image: "/images/software/codex.webp",
    tags: ["AI Coding Agent", "Automation"],
  },
  {
    name: "Antigravity",
    image: "/images/software/antigravity.png",
    tags: ["AI Development Workflow"],
  },
  {
    name: "Google AI Studio",
    image: "/images/software/google-ai-studio.webp",
    tags: ["Prompt Engineering", "AI Prototyping"],
  },
];
