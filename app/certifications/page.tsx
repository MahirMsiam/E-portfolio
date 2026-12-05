import Image from "next/image";
import { Metadata } from "next";
import { HiBadgeCheck } from "react-icons/hi";
import { certifications } from "../data/certifications";
import { site } from "../data/site";
import { formatMonthYear, sortNewest } from "../utils/content";
import PageHeading from "../components/shared/PageHeading";
import EmptyState from "../components/shared/EmptyState";
import RefLink from "../components/shared/RefLink";
import { Slide } from "../animation/Slide";

const description = `Certifications and credentials earned by ${site.name}`;

export const metadata: Metadata = {
  title: "Certifications",
  description,
  openGraph: {
    title: `Certifications | ${site.name}`,
    description,
    url: "/certifications",
    siteName: site.name,
    locale: "en-US",
    type: "website",
    images: site.ogImage,
  },
};

// Same card classes as the Projects grid.
const cardClass =
  "flex items-center gap-x-4 dark:bg-primary-bg bg-zinc-50 border border-transparent dark:hover:border-zinc-700 hover:border-zinc-200 p-4 rounded-lg";

export default function Certifications() {
  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6">
      <PageHeading
        title="Certifications"
        description="Courses, exams and credentials I've completed. Click a card to verify the credential where a link is available."
      />

      <Slide delay={0.1}>
        {certifications.length > 0 ? (
          <section className="grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 mb-12">
            {sortNewest(certifications, (c) => c.issueDate ?? "").map((cert) => {
              const body = (
                <>
                  {cert.issuerLogo ? (
                    <Image
                      src={cert.issuerLogo}
                      width={60}
                      height={60}
                      alt={cert.issuer}
                      className="dark:bg-zinc-800 bg-zinc-100 rounded-md p-2 object-contain"
                    />
                  ) : (
                    <div className="dark:bg-primary-bg bg-zinc-50 border border-transparent dark:hover:border-zinc-700 hover:border-zinc-200 p-2 rounded-lg text-3xl text-zinc-500">
                      <HiBadgeCheck aria-hidden="true" />
                    </div>
                  )}
                  <div>
                    <h2 className="text-lg tracking-wide mb-1">{cert.name}</h2>
                    <div className="text-sm dark:text-zinc-400 text-zinc-600">
                      {cert.issuer}
                      {cert.issueDate && ` · ${formatMonthYear(cert.issueDate)}`}
                      {cert.expiryDate &&
                        ` – Expires ${formatMonthYear(cert.expiryDate)}`}
                    </div>
                    {cert.credentialId && (
                      <p className="text-xs dark:text-zinc-500 text-zinc-500 mt-1">
                        ID: {cert.credentialId}
                      </p>
                    )}
                  </div>
                </>
              );
              const key = `${cert.name}-${cert.issuer}`;
              return cert.credentialUrl ? (
                <RefLink key={key} href={cert.credentialUrl} className={cardClass}>
                  {body}
                </RefLink>
              ) : (
                <div key={key} className={cardClass}>
                  {body}
                </div>
              );
            })}
          </section>
        ) : (
          <EmptyState value="Certifications" />
        )}
      </Slide>
    </main>
  );
}
