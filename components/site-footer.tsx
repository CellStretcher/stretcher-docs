import Link from "next/link";
import { githubUrl, navLinks } from "@/lib/shared";
import { BrandMark } from "./brand-mark";
import { GithubIcon } from "./github-icon";

/**
 * Global site footer. Renders the brand mark, the primary navigation links,
 * and a link to the source repository. Mounted once in the root layout so it
 * appears on every page.
 *
 * @returns The footer element.
 */
export function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-fd-border">
      <div className="mx-auto flex max-w-[1408px] flex-col items-center gap-4 px-[22px] py-8 text-[13px] text-fd-muted-foreground sm:flex-row sm:justify-between">
        <div className="flex items-center gap-[9px] font-medium text-fd-foreground">
          <BrandMark className="size-[22px] rounded-md" />
          <span>Stretcher</span>
        </div>
        <div className="flex items-center gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-fd-foreground"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub"
            className="inline-flex items-center transition-colors hover:text-fd-foreground"
          >
            <GithubIcon className="size-[18px]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
