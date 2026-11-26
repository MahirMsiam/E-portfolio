import type { ProfileType } from "@/types";

export const profile: ProfileType = {
  fullName: "Your Name",
  headline: "Software developer, student & lifelong learner",
  shortBio:
    "I'm Your Name, a software developer who enjoys building things for the web. Replace this short bio in app/data/profile.ts.",
  location: "Your City",
  email: "you@example.com",
  resumeURL: "/resume.pdf",
  // Optional: an online résumé page. When empty, "View Résumé" opens the PDF.
  resumeViewURL: undefined,
  profileImage: { image: "/images/placeholder.png", alt: "Your Name" },
  fullBio: [
    "Replace this paragraph with the first part of your bio. Each string in fullBio becomes one paragraph on the About page.",
    "A second paragraph: what you're working on, what you're studying, and what you'd like to do next.",
  ],
};
