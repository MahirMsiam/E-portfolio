import Image from "next/image";
import type { TimelineEntry } from "@/types";
import { formatDate } from "../../utils/date";
import { sortNewest } from "../../utils/content";
import RefLink from "./RefLink";

// Timeline markup used by Activities.
export default function Timeline({
  items,
  fallbackIcon,
}: {
  items: TimelineEntry[];
  fallbackIcon: React.ReactNode;
}) {
  const logoBoxClass =
    "grid place-items-center dark:bg-primary-bg bg-secondary-bg border dark:border-zinc-800 border-zinc-200 min-h-[80px] min-w-[80px] p-2 rounded-md overflow-clip relative";

  return (
    <div className="grid lg:grid-cols-2 grid-cols-1 gap-x-12 gap-y-10">
      {sortNewest(items, (i) => i.startDate).map((item) => {
        const logo = item.logo ? (
          <Image
            src={item.logo}
            className="object-cover duration-300"
            alt={`${item.name} logo`}
            width={50}
            height={50}
          />
        ) : (
          <span className="text-3xl text-zinc-500" aria-hidden="true">
            {fallbackIcon}
          </span>
        );

        return (
          <div
            key={`${item.name}-${item.startDate}`}
            className="flex items-start lg:gap-x-6 gap-x-4 max-w-2xl relative before:absolute before:bottom-0 before:top-[5rem] before:left-9 before:w-[1px] before:h-[calc(100%-70px)] dark:before:bg-zinc-800 before:bg-zinc-200"
          >
            {item.url ? (
              <RefLink
                href={item.url}
                className={logoBoxClass}
                aria-label={`${item.name} website`}
              >
                {logo}
              </RefLink>
            ) : (
              <div className={logoBoxClass}>{logo}</div>
            )}
            <div className="flex flex-col items-start">
              <h3 className="text-xl font-semibold">{item.name}</h3>
              <p>{item.role}</p>
              <time
                dateTime={item.startDate}
                className="text-sm text-zinc-500 mt-2 tracking-widest uppercase"
              >
                {formatDate(item.startDate)} -{" "}
                {item.endDate ? (
                  formatDate(item.endDate)
                ) : (
                  <span className="dark:text-primary-color text-tertiary-color">
                    Present
                  </span>
                )}
              </time>
              <p className="tracking-tight dark:text-zinc-400 text-zinc-600 my-4">
                {item.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
