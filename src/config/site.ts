// src/config/site.ts

export const siteConfig = {
  name: "BugsBC",
  shortName: "BugsBC",
  description:
    "Connect with experienced developers to solve coding problems faster. Post issues, receive expert solutions, and pay only for accepted fixes.",
  tagline: "Get unstuck. Keep building.",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ogImage: "/og-image.png",
  logo: "/logo.svg",
  favicon: "/favicon.ico",
  creator: "Pratyaksh Gupta",
  keywords: [
    "BugsBC",
    "Debugging",
    "Code Review",
    "Programming Help",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "Developers",
    "Bug Fixing",
    "Coding Marketplace",
  ],
  links: {
    github: "",
    linkedin: "",
    twitter: "",
    discord: "",
  },
  support: {
    email: "support@bugbc.dev",
  },
} as const;

export type SiteConfig = typeof siteConfig;
