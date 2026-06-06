"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { twMerge } from "tailwind-merge";
import { navLinks } from "@/lib/shared";
import { iconBtn } from "./site-header";

/**
 * Mobile navigation control for the home layout, passed to {@link SiteHeader}
 * as its `mobileTrigger`. The home page has no fumadocs sidebar, so this
 * hamburger opens our own navigation panel.
 *
 * @returns The home hamburger button and its slide-in drawer.
 */
export function HomeMobileMenu() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={twMerge(iconBtn, "hidden max-md:grid")}
      >
        <Menu className="size-[18px]" />
      </button>

      {open &&
        mounted &&
        createPortal(
          <>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 animate-fd-fade-in cursor-default bg-fd-background/30 backdrop-blur-xs"
            />

            <nav
              aria-label="Site navigation"
              className="fixed inset-y-0 right-0 z-40 flex w-[85%] max-w-[380px] animate-fd-sidebar-in flex-col border-s border-fd-border bg-fd-background shadow-lg [--fd-sidebar-drawer-offset:100%]"
            >
              <div className="flex h-14 items-center justify-end border-b border-fd-border px-3">
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className={iconBtn}
                >
                  <X className="size-[18px]" />
                </button>
              </div>

              <div className="flex flex-col gap-1 p-3">
                {navLinks.map((link) => {
                  const active = pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={twMerge(
                        "rounded-lg px-3 py-2.5 text-[0.9375rem] font-medium transition-colors hover:bg-fd-accent hover:text-fd-foreground",
                        active
                          ? "text-fd-foreground"
                          : "text-fd-muted-foreground",
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </nav>
          </>,
          document.body,
        )}
    </>
  );
}
