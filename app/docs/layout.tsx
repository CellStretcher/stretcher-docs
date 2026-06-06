import { DocsLayout } from "fumadocs-ui/layouts/notebook";
import { DocsHeader } from "@/components/docs-header";
import { DocsSidebarBanner } from "@/components/docs-sidebar-banner";
import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";

/**
 * Layout for the documentation routes. Wraps pages in the fumadocs notebook
 * layout with a top navigation bar, provides the page tree to the sidebar, and
 * supplies the documentation navigation bar as the header slot.
 *
 * @param props - Layout props.
 * @param props.children - The active documentation page.
 * @returns The documentation layout element.
 */
export default function Layout({ children }: LayoutProps<"/docs">) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      {...baseOptions()}
      nav={{ mode: "top" }}
      slots={{ header: DocsHeader }}
      tabs={false}
      sidebar={{ banner: <DocsSidebarBanner /> }}
    >
      {children}
    </DocsLayout>
  );
}
