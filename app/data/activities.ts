import type { TimelineEntry } from "@/types";

// Extracurricular Activities page (/activities), newest first by startDate.
// name = activity or organisation, role = what you did. logo, url, endDate are optional.
export const activities: TimelineEntry[] = [
  {
    name: "AIUB English Club",
    role: "President",
    startDate: "2025-03",
    endDate: "2026-07",
    description:
      "Led club initiatives and coordinated members and event operations promoting communication, language learning and leadership.",
  },
  {
    name: "AIESEC Dhaka Northeast",
    role: "Member",
    startDate: "2026",
    description:
      "Youth leadership, organizational development and community-focused activities.",
  },
  {
    name: "Project Angona",
    role: "Project Lead",
    startDate: "2024-11",
    endDate: "2024-12",
    description:
      "Led a menstrual-health awareness initiative engaging 1,000+ individuals in 17 days through offline and online outreach.",
  },
  {
    name: "AIUB Research for Development Club",
    role: "Organizer",
    startDate: "2023-09",
    description:
      "Supported research-focused events and workshops; encouraged collaboration among students and faculty.",
  },
  {
    name: "Youth Collaboration Camp",
    role: "Director of Operations",
    startDate: "2020-08",
    endDate: "2022-07",
    description:
      "Managed planning, schedules, logistics and participant experience; coordinated cross-functional teams and led department heads.",
  },
];
