"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="page-head">
      <h1>This page didn&apos;t load</h1>
      <p className="page-text">
        Try again, or go back to <Link href="/">the front page</Link>.
      </p>
      <button onClick={reset} className="button" style={{ marginTop: 24 }}>
        Try again
      </button>
    </main>
  );
}
