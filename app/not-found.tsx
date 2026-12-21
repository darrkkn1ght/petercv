import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-5 pt-24 text-center">
      <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
        Error 404
      </p>
      <h1 className="mt-4 font-serif-display text-5xl text-[var(--ink)] sm:text-7xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--ink-muted)]">
        The route you requested doesn&apos;t exist or has moved. Return to the homepage or
        browse the project directory.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-[var(--bg)]"
        >
          Return Home
        </Link>
        <Link
          href="/work"
          className="rounded-full border border-[var(--border-strong)] px-6 py-3 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)]"
        >
          Browse Work →
        </Link>
      </div>
    </main>
  );
}
