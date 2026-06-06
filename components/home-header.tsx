"use client";

import { HomeMobileMenu } from "./home-mobile-menu";
import { SiteHeader } from "./site-header";

/**
 * Home-specific variant of {@link SiteHeader}.
 *
 * Mirrors {@link DocsHeader}: the home layout renders its header slot without
 * props, so this wrapper injects the mobile trigger. Because the home page has
 * no fumadocs sidebar, its hamburger opens a dropdown of the navigation links
 * ({@link HomeMobileMenu}) rather than a sidebar drawer.
 *
 * @returns The home navigation bar element.
 */
export function HomeHeader() {
  return <SiteHeader mobileTrigger={<HomeMobileMenu />} />;
}
