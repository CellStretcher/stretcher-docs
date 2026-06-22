import { RootProvider } from "fumadocs-ui/provider/next";
import "./global.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";

/**
 * Site-wide metadata. The title template prefixes each page's own title with
 * the site name (for example "Stretcher Docs | Installation"), while pages
 * without a title fall back to the bare site name.
 */
export const metadata: Metadata = {
  title: {
    template: "Stretcher Docs | %s",
    default: "Stretcher Docs",
  },
};

/** Geist sans-serif font, exposed as the `--font-geist` CSS variable. */
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

/** Geist monospace font, exposed as the `--font-geist-mono` CSS variable. */
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

/**
 * Root layout. Establishes the document shell, registers the application fonts,
 * wraps the content in the fumadocs provider, and renders the global footer on
 * every page.
 *
 * @param props - Layout props.
 * @param props.children - The active route's content.
 * @returns The document shell.
 */
export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex flex-col min-h-screen font-sans">
        <RootProvider>{children}</RootProvider>
        <SiteFooter />
      </body>
    </html>
  );
}
