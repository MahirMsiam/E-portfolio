export type ProfileType = {
  fullName: string;
  headline: string;
  shortBio: string;
  location: string;
  email: string;
  resumeURL: string;
  resumeViewURL?: string;
  profileImage: { image: string; alt: string };
  fullBio: string[];
};

export type TimelineEntry = {
  name: string;
  role: string;
  logo?: string;
  url?: string;
  startDate: string;
  endDate?: string;
  description: string;
};

export type ProjectType = {
  slug: string;
  name: string;
  tagline: string;
  logo?: string;
  projectUrl?: string;
  repository?: string;
  coverImage?: { image: string; alt: string };
  description: string[];
};

export type CertificationType = {
  name: string;
  issuer: string;
  issuerLogo?: string;
  issueDate?: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
};

export type UsageSection = {
  title: string;
  items: { name: string; url: string; note?: string }[];
};
