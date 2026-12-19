import { Sora, JetBrains_Mono } from "next/font/google";

const sans = Sora({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const fontVariables = `${sans.variable} ${mono.variable}`;
