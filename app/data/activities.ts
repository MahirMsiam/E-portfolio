import type { TimelineEntry } from "@/types";

// Extracurricular Activities page (/activities), newest first by startDate.
// name = activity or organisation, role = what you did. logo, url, endDate are optional.
export const activities: TimelineEntry[] = [
  {
    name: "University Coding Club",
    role: "Lead Organizer",
    logo: "/images/placeholder.png",
    url: "https://example.com",
    startDate: "2023-01-15",
    endDate: "2024-06-30",
    description: "What you did, what you organised, and the impact it had.",
  },
  {
    name: "Community Volunteering",
    role: "Volunteer",
    startDate: "2024-08",
    description: "An activity with no logo or link, and still ongoing.",
  },
];
