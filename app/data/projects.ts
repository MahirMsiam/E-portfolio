import type { ProjectType } from "@/types";

// slug becomes the URL: /projects/<slug>. Lowercase letters, numbers and dashes only.
export const projects: ProjectType[] = [
  {
    slug: "project-one",
    name: "Project One",
    tagline: "A one-line description of the project",
    logo: "/images/placeholder.png",
    projectUrl: "https://example.com",
    repository: "https://github.com/your-username/project-one",
    coverImage: { image: "/images/placeholder.png", alt: "Project One screenshot" },
    description: [
      "What the project is and why you built it.",
      "The interesting technical parts, and what you learned.",
    ],
  },
  {
    slug: "project-two",
    name: "Project Two",
    tagline: "A project with no live link or repo yet",
    description: ["Describe the project here."],
  },
];
