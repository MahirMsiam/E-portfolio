import { Url } from "next/dist/shared/lib/router/router";
import Link from "next/link";
import { HTMLAttributeAnchorTarget } from "react";

export default function RefLink({
  href,
  children,
  className,
  target = "_blank",
  "aria-label": ariaLabel,
}: {
  href: Url;
  children?: React.ReactNode;
  className?: string;
  target?: HTMLAttributeAnchorTarget;
  "aria-label"?: string;
}) {
  return (
    <Link
      href={href}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      target={target}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}
