export interface FeaturedProject {
  slug: string;
  title: string;
  category: string;
  description: string;
  software: string[];
  year: string;
  tags: string[];
  image: string;
  width: number;
  height: number;
}

export const featuredWork: FeaturedProject[] = [
  {
    slug: "mclaren-artura",
    title: "McLaren Artura",
    category: "Automotive Campaign",
    description:
      "A high-performance product campaign built around light, motion, and precision engineering — pairing hybrid supercar detailing with a monumental, glow-lit wordmark set against natural terrain.",
    software: ["Photoshop", "Illustrator"],
    year: "2025",
    tags: ["Automotive", "Advertising", "Poster"],
    image: "/images/work/mclaren-artura.png",
    width: 2245,
    height: 1587,
  },
  {
    slug: "athens-acropolis",
    title: "Athens — Acropolis",
    category: "Editorial / Travel",
    description:
      "A heritage travel poster where a painter's brushstroke sweeps across the frame to reveal the Parthenon — treating history as something still being composed, not just documented.",
    software: ["Photoshop", "Illustrator"],
    year: "2025",
    tags: ["Editorial", "Travel", "Typography"],
    image: "/images/work/athens-acropolis.png",
    width: 2245,
    height: 1587,
  },
  {
    slug: "boost-harmony",
    title: "Boost — Pure Harmony",
    category: "Product Campaign",
    description:
      "A cinematic lifestyle campaign for Boost's wireless headphones — warm library tones, deliberate posture, and restrained gold type built to read as premium audio, not just hardware.",
    software: ["Photoshop"],
    year: "2025",
    tags: ["Product", "Lifestyle", "Advertising"],
    image: "/images/work/boost-harmony.png",
    width: 1122,
    height: 1402,
  },
  {
    slug: "samsung-s26-ultra",
    title: "Samsung S26 Ultra",
    category: "Tech Product Campaign",
    description:
      "A concept launch key visual for Galaxy S26 Ultra — deep burgundy backdrop, deliberate framing, and a headline built to sit comfortably next to Samsung's own brand system.",
    software: ["Photoshop"],
    year: "2025",
    tags: ["Tech", "Product", "Advertising"],
    image: "/images/work/samsung-s26-ultra.png",
    width: 1086,
    height: 1448,
  },
  {
    slug: "iphone-17-pro",
    title: "iPhone 17 Pro",
    category: "Tech Product Campaign",
    description:
      "A concept Apple key visual built on oversized dimensional type and glass — restrained, confident, and engineered to feel indistinguishable from an official launch asset.",
    software: ["Photoshop", "Illustrator"],
    year: "2025",
    tags: ["Tech", "Product", "Advertising"],
    image: "/images/work/iphone-17-pro.png",
    width: 1122,
    height: 1402,
  },
  {
    slug: "zero-storm",
    title: "Zero — Sound First",
    category: "Product Campaign",
    description:
      "A dark, gold-lit product story for Zero's wireless headphones — sculptural staging, oversized reversed-out type, and a spec grid designed to close the sale without a single wasted word.",
    software: ["Photoshop", "Illustrator"],
    year: "2025",
    tags: ["Product", "Advertising", "Poster"],
    image: "/images/work/zero-storm.png",
    width: 1122,
    height: 1402,
  },
];
