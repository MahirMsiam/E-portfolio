import type { UsageSection } from "@/types";

// "Usage" section on the About page. Each item shows the site's favicon next to its name.
export const usage: UsageSection[] = [
  {
    title: "Languages & Frameworks",
    items: [
      { name: "Python", url: "https://www.python.org", note: "AI, RAG & FastAPI backends" },
      { name: "FastAPI", url: "https://fastapi.tiangolo.com" },
      { name: "Java & Spring Boot", url: "https://spring.io/projects/spring-boot" },
      { name: "React", url: "https://react.dev" },
      { name: "Flutter", url: "https://flutter.dev" },
      { name: "NestJS", url: "https://nestjs.com" },
      { name: "Node.js", url: "https://nodejs.org" },
    ],
  },
  {
    title: "Databases, AI & Tools",
    items: [
      { name: "PostgreSQL", url: "https://www.postgresql.org" },
      { name: "MySQL", url: "https://www.mysql.com" },
      { name: "SQLite", url: "https://www.sqlite.org" },
      { name: "Redis", url: "https://redis.io" },
      { name: "Firebase", url: "https://firebase.google.com" },
      { name: "Docker", url: "https://www.docker.com" },
      { name: "Ollama", url: "https://ollama.com" },
    ],
  },
];
