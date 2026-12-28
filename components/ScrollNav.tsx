"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/** A row of links that may scroll sideways. Brings the current one into view. */
export function ScrollNav({ children, label, className }: { children: ReactNode; label: string; className: string }) {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const nav = ref.current;
    const active = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !active) return;
    const margin = parseFloat(getComputedStyle(nav).paddingLeft);
    nav.scrollLeft = active.offsetLeft - nav.offsetLeft - margin;
  }, [pathname]);

  return (
    <nav ref={ref} className={className} aria-label={label}>
      {children}
    </nav>
  );
}
