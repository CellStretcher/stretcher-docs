import { HomeLayout } from "fumadocs-ui/layouts/home";
import { HomeHeader } from "@/components/home-header";
import { baseOptions } from "@/lib/layout.shared";

/**
 * Layout for the home route. Wraps the page in the fumadocs home layout and
 * supplies the shared navigation bar as the header slot.
 *
 * @param props - Layout props.
 * @param props.children - The home page content.
 * @returns The home layout element.
 */
export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <HomeLayout {...baseOptions()} slots={{ header: HomeHeader }}>
      {children}
    </HomeLayout>
  );
}
