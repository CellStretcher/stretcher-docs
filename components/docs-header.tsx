"use client";

import { SidebarTrigger } from "fumadocs-ui/layouts/notebook/slots/sidebar";
import { Menu } from "lucide-react";
import { SiteHeader } from "./site-header";

/**
 * Documentation-specific variant of {@link SiteHeader}.
 *
 * The docs layout renders its header slot without props, so this component
 * self-positions the bar in the layout grid (row 1, spanning every column) to
 * produce a full-width header above the sidebar, content, and table of
 * contents. It also supplies the sidebar toggle button, which depends on the
 * docs layout context and therefore cannot live in the shared header.
 *
 * @returns The documentation navigation bar element.
 */
export function DocsHeader() {
  return (
    <SiteHeader
      className="[grid-area:1/1/2/-1]"
      mobileTrigger={
        <SidebarTrigger
          aria-label="Toggle sidebar"
          className="hidden size-9 cursor-pointer place-items-center rounded-lg border border-transparent text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-foreground max-[860px]:grid"
        >
          <Menu className="size-[18px]" />
        </SidebarTrigger>
      }
    />
  );
}
