import type { UsageSection } from "@/types";

// "Usage" section on the About page. Each item shows the site's favicon next to its name.
export const usage: UsageSection[] = [
  {
    title: "Technologies",
    items: [
      { name: "TypeScript", url: "https://www.typescriptlang.org", note: "my main language" },
      { name: "Next.js", url: "https://nextjs.org" },
    ],
  },
  {
    title: "Tools",
    items: [{ name: "VS Code", url: "https://code.visualstudio.com", note: "editor" }],
  },
];
