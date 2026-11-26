import type { TimelineEntry } from "@/types";

// Shown on the home page under "Work Experience", newest first by startDate.
// Dates: "YYYY-MM-DD" or "YYYY-MM". Leave endDate out for a current role.
export const jobs: TimelineEntry[] = [
  {
    name: "Company Name",
    role: "Software Developer",
    logo: "/images/placeholder.png",
    url: "https://example.com",
    startDate: "2024-09-01",
    description: "What you do here, in one or two sentences.",
  },
  {
    name: "Previous Company",
    role: "Frontend Intern",
    logo: "/images/placeholder.png",
    url: "https://example.com",
    startDate: "2023-06-01",
    endDate: "2024-08-31",
    description: "What you did here, in one or two sentences.",
  },
];
