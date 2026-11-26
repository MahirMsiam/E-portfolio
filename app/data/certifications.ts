import type { CertificationType } from "@/types";

// Certifications page (/certifications), newest first by issueDate.
// Dates: "YYYY-MM-DD" or "YYYY-MM". issuerLogo, expiryDate, credentialId, credentialUrl are optional.
export const certifications: CertificationType[] = [
  {
    name: "Example Cloud Certification",
    issuer: "Issuer Name",
    issuerLogo: "/images/placeholder.png",
    issueDate: "2025-03-10",
    credentialId: "ABC-123",
    credentialUrl: "https://www.credly.com/badges/example?source=linked_in",
  },
  {
    name: "Example Course Certificate",
    issuer: "Another Issuer",
    issueDate: "2024-11",
  },
  {
    name: "Example Expiring Certification",
    issuer: "Issuer Name",
    issuerLogo: "/images/placeholder.png",
    issueDate: "2023-05-01",
    expiryDate: "2026-05-01",
  },
];
