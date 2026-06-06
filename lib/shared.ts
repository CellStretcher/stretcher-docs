/** Human-readable application name, used in branding and metadata. */
export const appName = "Stretcher";

/** Base path under which all documentation pages are served. */
export const docsRoute = "/docs";

/** Base path for the generated Open Graph images of documentation pages. */
export const docsImageRoute = "/og/docs";

/** Base path for the Markdown text representation of documentation pages. */
export const docsContentRoute = "/llms.mdx/docs";

/** URL of the source repository, linked from the header and footer. */
export const githubUrl = "https://github.com/CellStretcher";

/**
 * Primary navigation links shown in the header and footer.
 *
 * Each entry has a display `label` and a destination `href`. The Developer
 * Guide link lands on the developer guide overview, where readers choose
 * between the API and UI introductions.
 */
export const navLinks = [
  { label: "User Guide", href: "/docs/user-guide" },
  { label: "Developer Guide", href: "/docs/developer-guide" },
];

/**
 * Repository coordinates used to build per-page source links on documentation
 * pages.
 *
 * @property user - Repository owner or organization.
 * @property repo - Repository name.
 * @property branch - Branch on which the documentation source lives.
 */
export const gitConfig = {
  user: "CellStretcher",
  repo: "stretcher-docs",
  branch: "main",
};
