import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-head">
      <h1>This page isn&apos;t here</h1>
      <p className="page-text">
        It may have moved. Try <Link href="/search">search</Link>, or go back to{" "}
        <Link href="/">the front page</Link>.
      </p>
    </main>
  );
}
