import type { ReactNode } from "react";

// Waits above the page, out of sight, and slides in when the keyboard reaches it.
export function SkipLink(): ReactNode {
  return (
    <a
      href="#content"
      className="absolute top-space-2 left-space-4 z-10 inline-flex min-h-11 -translate-y-[200%] items-center rounded-control bg-accent px-space-4 text-meta font-semibold text-white transition-transform hover:bg-accent-hover focus:translate-y-0"
    >
      Skip to content
    </a>
  );
}
