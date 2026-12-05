import type { CertificationType } from "@/types";

// Certifications page (/certifications), newest first by issueDate when provided.
// Dates: "YYYY-MM-DD" or "YYYY-MM". issuerLogo, issueDate, expiryDate, credentialId, credentialUrl are optional.
export const certifications: CertificationType[] = [
  {
    name: "CS50",
    issuer: "Harvard",
  },
  {
    name: "Prompt Engineering",
    issuer: "Vanderbilt",
  },
  {
    name: "Building Bridges Through Leadership Training",
    issuer: "BYLC",
  },
];
