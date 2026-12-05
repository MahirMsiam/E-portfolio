import Image from "next/image";

type faviconType = {
  domain: string;
  alt: string;
};

export default function Favicon({ domain, alt }: faviconType) {
  function extractDomain(url: string) {
    try {
      const normalized = url.startsWith("http") ? url : `https://${url}`;
      const hostname = new URL(normalized).hostname.replace(/^www\./i, "");
      return hostname || undefined;
    } catch {
      return undefined;
    }
  }

  return (
    <Image
      className="mr-2"
      src={`https://www.google.com/s2/favicons?domain=${domain}`}
      width={17}
      height={17}
      alt={alt || extractDomain(domain) || ""}
    />
  );
}
