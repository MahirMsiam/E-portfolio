import Link from "next/link";
import { usage } from "../../data/usage";
import Favicon from "../../utils/favicon";
import RefLink from "../shared/RefLink";

// Markup mirrors the old CustomPortableTextFavicon.
export default function Usage() {
  return (
    <section className="max-w-2xl">
      <div className="mb-8">
        <h2 className="text-4xl mb-4 font-bold tracking-tight">Usage</h2>
        <p className="dark:text-zinc-400 text-zinc-600 max-w-xl">
          Tools, technologies and gadgets I use on a daily basis but not limited
          to.
        </p>
      </div>
      {usage.map((section) => {
        const sectionId = section.title.toLowerCase().replaceAll(" ", "-");
        return (
          <div key={section.title}>
            <h3
              id={sectionId}
              className="font-incognito before:content-['#'] before:hidden hover:before:inline before:absolute before:-left-5 before:text-2xl before:top-1/2 before:-translate-y-1/2 before:opacity-80 dark:before:text-zinc-500 before:text-zinc-400 relative inline-block font-semibold tracking-tight text-2xl mt-6 mb-2"
            >
              <Link href={`#${sectionId}`}>
                {section.title}
              </Link>
            </h3>
          <ul className="list-none mt-2 ml-2 dark:text-zinc-400 text-zinc-600">
            {section.items.map((item) => (
              <li key={item.name} className="mb-4 ">
                <RefLink
                  href={item.url}
                  className="font-medium inline-flex items-center justify-start gap-x-1 dark:text-blue-400 text-blue-500 underline"
                >
                  <Favicon domain={item.url} alt={item.url} />
                  {item.name}
                </RefLink>
                {item.note && <> - {item.note}</>}
              </li>
            ))}
          </ul>
          </div>
        );
      })}
    </section>
  );
}
