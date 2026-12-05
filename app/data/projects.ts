import type { ProjectType } from "@/types";

// slug becomes the URL: /projects/<slug>. Lowercase letters, numbers and dashes only.
export const projects: ProjectType[] = [
  {
    slug: "ai-commerce-insights",
    coverImage: {
      image: "/images/projects/ai-commerce-insights.svg",
      alt: "Illustration of a sales dashboard with a forecast line and a low stock alert",
    },
    repository: "https://github.com/MahirMsiam/AI-Commerce",
    name: "AI-Commerce & Insights",
    tagline:
      "AI-assisted commerce workflow with Python, FastAPI, React, Ollama, and SQLite",
    description: [
      "Built an AI-assisted commerce workflow with Python, FastAPI, React, Ollama and SQLite for distributor orders, inventory visibility, forecasting, stock-out alerts and suggested orders.",
      "Added bilingual text-to-SQL business queries with safety checks, and an agent that reviews incoming messages with human approval before actions.",
    ],
  },
  {
    slug: "lawbot-legal-research-assistant",
    coverImage: {
      image: "/images/projects/lawbot-legal-research-assistant.svg",
      alt: "Illustration of a court judgment under a search lens beside scales of justice",
    },
    repository: "https://github.com/MahirMsiam/Trial",
    name: "LawBot – Legal Research Assistant",
    tagline:
      "RAG-based research prototype for Bangladeshi Supreme Court judgments",
    description: [
      "Built a RAG-based research prototype for Bangladeshi Supreme Court judgments using Python, FastAPI, FAISS, Sentence Transformers and SQLite, with PDF processing, conversational search, hybrid semantic and BM25 retrieval with rank fusion, and source references for evidence-grounded answers.",
    ],
  },
  {
    slug: "stark-vms",
    coverImage: {
      image: "/images/projects/stark-vms.svg",
      alt: "Illustration of a car beside a list of vehicle records",
    },
    repository: "https://github.com/MahirMsiam/Stark_VMS",
    name: "Stark VMS – Vehicle Management System",
    tagline:
      "Vehicle management system built with Java 21, Spring Boot, MySQL, and Flutter",
    description: [
      "Developed a vehicle management system with Java 21, Spring Boot, Spring Security, JWT, MySQL and Flutter: REST services for authentication, vehicle management, search, validation and centralized error handling, BCrypt hashing, JPA, Flyway migrations, and JUnit/Mockito/H2 tests.",
    ],
  },
  {
    slug: "niyog-ai",
    coverImage: {
      image: "/images/projects/niyog-ai.svg",
      alt: "Illustration of a candidate, a hiring funnel and a locked record",
    },
    name: "Niyog AI – AI-Powered Hiring",
    tagline:
      "Bilingual (Bangla and English) AI-powered hiring and audit-trail system",
    description: [
      "Takes a job vacancy from the career page to a confirmed new employee in one connected system, in Bangla and English. AI runs the high-volume early rounds, people make the final picks, and every decision leaves a record that can't be quietly changed.",
    ],
  },
  {
    slug: "g-taxi",
    coverImage: {
      image: "/images/projects/g-taxi.svg",
      alt: "Illustration of a taxi following a route on a city map",
    },
    name: "G-Taxi – Ride-Sharing App",
    tagline:
      "Ride-sharing mobile app built with Flutter, Firebase, and Google Maps API",
    description: [
      "Built with Flutter, Firebase and Google Maps API: authentication, ride data, map tracking and routes.",
    ],
  },
  {
    slug: "amar-khata",
    coverImage: {
      image: "/images/projects/amar-khata.svg",
      alt: "Illustration of a bilingual vehicle expense app with charts",
    },
    repository: "https://github.com/MahirMsiam/Amar-Khata",
    projectUrl: "https://amar-khata-one.vercel.app",
    name: "Amar Khata – Vehicle Expense PWA",
    tagline:
      "Bilingual (EN/BN) vehicle expense tracking PWA built with Next.js, TypeScript, and Firebase",
    description: [
      "Built with Next.js, TypeScript and Firebase as a PWA: bilingual (EN/BN) app with expense charts.",
    ],
  },
];
