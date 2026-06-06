"use client";

import { House } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { twMerge } from "tailwind-merge";
import { docsRoute } from "@/lib/shared";

/**
 * Persistent "Documentation" home link rendered as the docs sidebar banner.
 *
 * The guide folders are `root: true`, so fumadocs scopes the sidebar to the
 * active guide and hides the top-level docs index. This banner keeps a link
 * back to that index ({@link docsRoute}) visible above every guide's tree.
 *
 * @returns The sidebar banner link element.
 */
export function DocsSidebarBanner() {
  const pathname = usePathname();
  const active = pathname === docsRoute;

  return (
    <Link
      href={docsRoute}
      className={twMerge(
        "flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium transition-colors hover:bg-fd-accent hover:text-fd-foreground",
        active
          ? "bg-fd-primary/10 text-fd-primary"
          : "text-fd-muted-foreground",
      )}
    >
      <House className="size-4 shrink-0" />
      Documentation
    </Link>
  );
}
