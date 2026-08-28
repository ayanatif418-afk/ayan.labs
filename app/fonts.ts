import { Bebas_Neue, Inter, Fraunces } from "next/font/google";
import localFont from "next/font/local";

export const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

export const generalSans = localFont({
  variable: "--font-general-sans",
  display: "swap",
  src: [
    { path: "./fonts/general-sans/GeneralSans-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/general-sans/GeneralSans-medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/general-sans/GeneralSans-semibold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/general-sans/GeneralSans-bold.woff2", weight: "700", style: "normal" },
  ],
});
