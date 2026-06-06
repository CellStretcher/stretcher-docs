import { twMerge } from "tailwind-merge";

/**
 * Renders the Stretcher brand glyph: the membrane-stretch icon on a rounded,
 * blue-gradient tile. Used by the site header and footer.
 *
 * @param props - Component props.
 * @param props.className - Additional Tailwind classes merged onto the tile,
 *   for example to override its size (the footer uses a smaller variant).
 * @returns The brand mark element.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={twMerge(
        "grid size-[26px] shrink-0 place-items-center rounded-[7px] bg-[linear-gradient(150deg,var(--color-fd-primary),color-mix(in_srgb,var(--color-fd-primary)_60%,hsl(190_90%_55%)))] shadow-[0_1px_2px_rgba(15,18,22,0.05),inset_0_1px_0_rgba(255,255,255,0.25)]",
        className,
      )}
    >
      <svg
        className="size-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        role="img"
      >
        <title>Stretcher</title>
        <path d="M5 8.5v7M19 8.5v7" />
        <path d="M8.5 12h7" />
        <path d="M8.5 12l2-2M8.5 12l2 2M15.5 12l-2-2M15.5 12l-2 2" />
      </svg>
    </span>
  );
}
