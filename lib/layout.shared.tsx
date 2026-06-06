import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { appName, githubUrl } from "./shared";

/**
 * Builds the configuration shared by every fumadocs layout (home and
 * documentation).
 *
 * The visible navigation bar is supplied separately through each layout's
 * `slots` prop, so the `nav.title` here serves only as a fallback.
 *
 * @returns Base layout props: the navigation title and the source repository URL.
 */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: appName,
    },
    githubUrl,
  };
}
