import type { ProfileType } from "@/types";

export const profile: ProfileType = {
  fullName: "Mahir Mahmud Siam",
  headline: "Computer Science & Engineering | Software • AI • Leadership",
  shortBio:
    "Computer Science and Engineering student at American International University–Bangladesh with experience in software development, AI-enabled applications, project management, product analysis and organizational leadership.",
  location: "Dhaka, Bangladesh",
  email: "mahirmahmudsiam@gmail.com",
  resumeURL: "/resume.pdf",
  // Optional: an online résumé page. When empty, "View Résumé" opens the PDF.
  resumeViewURL: undefined,
  profileImage: { image: "/images/placeholder.png", alt: "Mahir Mahmud Siam" },
  fullBio: [
    "I'm a Computer Science and Engineering student at American International University–Bangladesh (AIUB) (2023 – Present, expected graduation 2027), with a CGPA of 3.41/4.00 and 121 credits completed.",
    "I have experience in software development, AI-enabled applications, project management, product analysis, and organizational leadership. I enjoy building practical software systems—from RAG and text-to-SQL pipelines to full-stack web and mobile apps—and using automation to improve workflows.",
    "Previously, I completed my Higher Secondary Certificate (Science) at Dhaka Imperial College (GPA 4.92/5.00) and Secondary School Certificate (Science) at Rajdhani Ideal School and College (GPA 4.62/5.00). I am fluent in English and Bengali.",
  ],
};
