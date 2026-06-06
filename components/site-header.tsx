"use client";

import { useSearchContext } from "fumadocs-ui/contexts/search";
import { Moon, Search, Sun } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useState,
} from "react";
import { twMerge } from "tailwind-merge";
import { githubUrl, navLinks } from "@/lib/shared";
import { BrandMark } from "./brand-mark";
import { GithubIcon } from "./github-icon";

/**
 * Shared Tailwind classes for the square icon buttons (theme toggle, repository
 * link, and the mobile hamburger triggers in {@link DocsHeader} and the home
 * menu). Exported so those triggers stay visually identical to a single source.
 */
export const iconBtn =
  "grid size-9 cursor-pointer place-items-center rounded-lg border border-transparent text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-foreground";

/** Props for {@link SiteHeader}, extending the native `header` element props. */
type SiteHeaderProps = ComponentProps<"header"> & {
  /**
   * Optional control rendered at the end of the action group. Documentation
   * pages pass the sidebar toggle here; the home page omits it.
   */
  mobileTrigger?: ReactNode;
};

/**
 * Global site navigation bar. Shows the brand mark, the primary navigation
 * links, a search trigger, a theme toggle, and a link to the source repository.
 *
 * Used as the header slot of both the home and documentation layouts. Because
 * the documentation layout positions its header slot inside a CSS grid, callers
 * may pass `className` to place the element (see {@link DocsHeader}).
 *
 * @param props - Header element props.
 * @param props.mobileTrigger - Optional trailing control, such as the
 *   documentation sidebar toggle.
 * @param props.className - Extra classes merged onto the `header` element.
 * @returns The navigation bar element.
 */
export function SiteHeader({ mobileTrigger, className }: SiteHeaderProps) {
  const { setOpenSearch } = useSearchContext();
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  // next-themes only knows the resolved theme on the client; render the icon
  // after mount to avoid a hydration mismatch.
  useEffect(() => setMounted(true), []);

  return (
    <header
      className={twMerge(
        "sticky top-0 z-30 h-14 border-b border-fd-border bg-fd-background/80 backdrop-blur-md",
        className,
      )}
    >
      <div className="mx-auto flex h-full max-w-[1408px] items-center gap-3 px-4 md:gap-[22px] md:px-[22px]">
        <Link
          className="flex items-center gap-[9px] text-[15px] font-semibold tracking-tight text-fd-foreground"
          href="/"
        >
          <BrandMark />
          <span>Stretcher</span>
        </Link>

        <nav className="flex items-center gap-1 max-md:hidden">
          {navLinks.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.label}
                className={`rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors hover:bg-fd-accent hover:text-fd-foreground ${
                  active ? "text-fd-foreground" : "text-fd-muted-foreground"
                }`}
                href={link.href}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex-1" />

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpenSearch(true)}
            className="flex h-9 min-w-[200px] cursor-pointer items-center gap-2 rounded-lg border border-fd-border bg-fd-muted py-0 pl-[11px] pr-2 text-[13.5px] text-fd-muted-foreground transition-colors hover:border-[var(--color-fd-border-strong)] max-md:w-9 max-md:min-w-0 max-md:justify-center max-md:px-0"
          >
            <Search className="size-4 shrink-0" />
            <span className="flex-1 text-left max-md:hidden">
              Search documentation…
            </span>
            <span className="rounded-[5px] border border-fd-border bg-fd-background px-1.5 py-px font-mono text-[11px] text-fd-muted-foreground max-md:hidden">
              ⌘K
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            aria-label="Toggle theme"
            className={iconBtn}
          >
            {mounted &&
              (resolvedTheme === "dark" ? (
                <Sun className="size-[18px]" />
              ) : (
                <Moon className="size-[18px]" />
              ))}
          </button>

          <a
            className={iconBtn}
            href={githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub"
          >
            <GithubIcon className="size-[18px]" />
          </a>

          {mobileTrigger}
        </div>
      </div>
    </header>
  );
}
