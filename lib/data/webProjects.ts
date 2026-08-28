export interface WebProject {
  name: string;
  description: string;
  url: string;
  stack: string[];
  image: string | null;
  width: number;
  height: number;
}

export const webProjects: WebProject[] = [
  {
    name: "FHM",
    description: "A Pakistani womenswear storefront — 'Where Tradition Meets Elegance,' built as a full shop flow from browse to checkout.",
    url: "https://fashion-websites.vercel.app",
    stack: ["Next.js", "React", "Tailwind CSS"],
    image: "/images/web/fashion-websites.png",
    width: 1909,
    height: 874,
  },
  {
    name: "Romanzo",
    description: "An Italian-inspired fashion label site — serif wordmark, muted rose palette, and a slow, editorial homepage carousel.",
    url: "https://romanzo.vercel.app",
    stack: ["Next.js", "React", "Tailwind CSS"],
    image: "/images/web/romanzo.png",
    width: 1918,
    height: 879,
  },
  {
    name: "Sajawat Mahal",
    description: "A bilingual storefront for handcrafted resin art — black-and-gold palette with Urdu type standing alongside English.",
    url: "https://sajawat-mahal-vq67.vercel.app",
    stack: ["Next.js", "React", "Tailwind CSS"],
    image: "/images/web/sajawat-mahal.png",
    width: 1918,
    height: 882,
  },
  {
    name: "The Webcade",
    description: "A neon arcade hub of playable browser games — Snake, Tetris, Flappy Bird — built for pure front-end interaction.",
    url: "https://arcade-websites.vercel.app",
    stack: ["JavaScript", "HTML Canvas", "CSS"],
    image: "/images/web/arcade-websites.png",
    width: 1918,
    height: 880,
  },
  {
    name: "Lynx",
    description: "A wearables storefront pitched around precision and style, with a dark UI and a WhatsApp-first support flow.",
    url: "https://lynx-ruddy.vercel.app",
    stack: ["Next.js", "React", "Tailwind CSS"],
    image: "/images/web/lynx.png",
    width: 1918,
    height: 874,
  },
  {
    name: "Drip",
    description: "A streetwear drop site built around bold graffiti type and moody studio photography for a graphic-tee capsule.",
    url: "https://dripofficial.vercel.app",
    stack: ["Next.js", "React", "Tailwind CSS"],
    image: "/images/web/drip.png",
    width: 1918,
    height: 879,
  },
  {
    name: "Auravé",
    description: "'Western Luxury Meets Pakistani Streets' — a watches-and-accessories storefront with cinematic street photography.",
    url: "https://aurave.vercel.app",
    stack: ["Next.js", "React", "Tailwind CSS"],
    image: "/images/web/aurave.png",
    width: 1918,
    height: 877,
  },
  {
    name: "Ayan Sub",
    description: "An earlier self-directed build, kept live as a marker of where this practice started.",
    url: "https://ayansub.laovable.app",
    stack: ["React", "Tailwind CSS"],
    image: null,
    width: 1918,
    height: 880,
  },
];
