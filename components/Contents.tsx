"use client";

import { useEffect, useState } from "react";

/** Contents list for long pages. Marks the section being read. */
export function Contents({ items }: { items: { id: string; label: string }[] }) {
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    // The section crossing a band just below the pinned header is the current one.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    for (const { id } of items) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="contents" aria-label="On this page">
      <div className="contents-label">On this page</div>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} aria-current={current === item.id ? "true" : undefined}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
