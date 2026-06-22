"use client";

import { type ComponentProps, useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

/**
 * Reveals its children with a fade-and-rise transition the first time they
 * scroll into view.
 *
 * The motion itself lives in the `.reveal` rules in `app/global.css`, which are
 * disabled under `prefers-reduced-motion`; this component only toggles the
 * `data-shown` state. When reduced motion is requested the content is shown
 * immediately without observing the viewport.
 *
 * @param props - Standard `div` props plus the stagger delay.
 * @param props.delay - Delay before the transition starts, in milliseconds.
 *   Use increasing values across siblings to stagger their entrance.
 * @param props.className - Additional classes merged onto the `.reveal` wrapper.
 * @param props.style - Inline styles merged after the transition delay, which is
 *   applied from `delay`.
 * @returns The wrapper element.
 */
export function Reveal({
  delay = 0,
  className,
  style,
  ...props
}: ComponentProps<"div"> & { delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-shown={shown}
      className={twMerge("reveal", className)}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...props}
    />
  );
}
