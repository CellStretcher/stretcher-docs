import {
  Activity,
  ArrowRight,
  Blocks,
  CircleCheck,
  type LucideIcon,
  MapPin,
  Move,
  PlugZap,
  Terminal,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

// Hero CTA Links
const getStartedHref = "/docs/user-guide/getting-started";
const developerHref = "/docs/developer-guide";

/**
 * Feature highlights shown on the landing page. Each entry maps to a section of
 * the user guide;
 */
const features: {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Live visualization",
    description:
      "Monitor the device position, motion and saved points in real time.",
    href: "/docs/user-guide/home/visualization",
    icon: Activity,
  },
  {
    title: "Manual controls",
    description:
      "Move and operate the stretcher manually.",
    href: "/docs/user-guide/home/manual-controls",
    icon: Move,
  },
  {
    title: "Protocol editor",
    description:
      "Add, arrange and configure steps to build a stretch protocol.",
    href: "/docs/user-guide/editor/building-protocols",
    icon: Blocks,
  },
  {
    title: "Run & validate",
    description:
      "Select, validate and run a protocol on the device.",
    href: "/docs/user-guide/home/running-protocols",
    icon: CircleCheck,
  },
  {
    title: "Saved points",
    description:
      "Save, manage and jump to stored positions on the membrane.",
    href: "/docs/user-guide/home/saved-points",
    icon: MapPin,
  },
  {
    title: "Guided setup",
    description:
      "Connect a device, initialize it and align the microscope.",
    href: "/docs/user-guide/getting-started/setup-device",
    icon: PlugZap,
  },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:ring-offset-2 focus-visible:ring-offset-fd-background";

/**
 * Landing page for the Stretcher documentation site.
 *
 * Presents the application as a whole through a framed screenshot of the start
 * page, links into the getting started flow and the developer guide, and
 * summarizes the main features with links into the user guide.
 *
 * @returns The home page element.
 */
export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="mx-auto w-full max-w-[1408px] px-[22px] pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-fd-primary/20 bg-fd-primary/10 px-3 py-1 text-xs font-medium text-fd-primary">
              <span className="size-1.5 rounded-full bg-fd-primary" />
              <span className="font-mono">v1.0.0</span> is now available
            </span>
          </Reveal>
          <Reveal delay={80} className="mt-5">
            <h1 className="text-4xl font-semibold tracking-tight text-fd-foreground sm:text-5xl md:text-6xl">
              Run your experiments with the new StretcherUI
            </h1>
          </Reveal>
          <Reveal delay={160} className="mt-5">
            <p className="mx-auto max-w-2xl text-base text-fd-muted-foreground sm:text-lg">
              StretcherUI is the latest application for using the stretcher.
              Monitor the device live, move it manually, build protocols and
              keep track of every point of interest on the membrane.
            </p>
          </Reveal>
          <Reveal
            delay={240}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link
              href={getStartedHref}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90 sm:w-auto ${focusRing}`}
            >
              Get started
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href={developerHref}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-lg border border-fd-border bg-fd-card px-5 py-2.5 font-mono text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent sm:w-auto ${focusRing}`}
            >
              <Terminal className="size-4" />
              Developer Guide
            </Link>
          </Reveal>
        </div>

        {/* Framed start-page screenshot */}
        <Reveal
          delay={120}
          className="relative mx-auto mt-14 max-w-5xl sm:mt-16"
        >
          <div
            aria-hidden
            className="-z-10 absolute inset-x-[10%] top-[-8%] bottom-[12%] rounded-full bg-fd-primary/15 blur-3xl"
          />
          <Image
            src="/images/home/home.png"
            alt="The Stretcher app showing the home tab with the device visualization, manual controls, a running protocol and saved points."
            width={2704}
            height={1928}
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="h-auto w-full [filter:drop-shadow(0_24px_40px_rgba(15,18,22,0.18))]"
          />
        </Reveal>
      </section>

      {/* Features */}
      <section className="mx-auto w-full max-w-[1408px] px-[22px] py-12 sm:py-16">
        <Reveal className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-fd-primary/20 bg-fd-primary/10 px-3 py-1 text-xs font-medium text-fd-primary">
            Features
          </span>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-fd-foreground sm:text-3xl">
            Everything you need to experiment
          </h2>
          <p className="mt-3 text-fd-muted-foreground">
            From the first connection to a finished run, StretcherUI covers every
            step. Set up the device, build and validate protocols,
            control the stretcher manually and keep track of interesting points.
          </p>
        </Reveal>

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <li key={feature.title}>
                <Reveal delay={index * 70} className="h-full">
                  <Link
                    href={feature.href}
                    className={`group flex h-full flex-col rounded-xl border border-fd-border bg-fd-card p-5 transition-colors hover:border-fd-border-strong hover:bg-fd-accent ${focusRing}`}
                  >
                    <span className="grid size-10 place-items-center rounded-lg bg-fd-primary/10 text-fd-primary">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-4 font-medium text-fd-foreground">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-fd-muted-foreground">
                      {feature.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-fd-primary">
                      Learn more
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
