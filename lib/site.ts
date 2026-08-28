export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const SITE_NAME = "Ayan Labs";
export const SITE_DESCRIPTION =
  "Ayan Atif — Creative Developer, Graphic Designer, and Brand Builder based in Karachi, Pakistan. Branding, advertising, product campaigns, and web experiences.";
