export const TECHNOLOGIES = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "Prisma",
  "Tailwind CSS",
  "Authentication",
  "Docker",
  "AWS",
  "Python",
  "Java",
  "C/C++",
  "Go",
  "Rust",
] as const;

export type technologies = (typeof TECHNOLOGIES)[number];
