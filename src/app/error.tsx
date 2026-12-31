"use client";

export default function ErrorBoundary({ reset }: { reset: () => void }) {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">
          Something hit a snag on our end
        </h1>
        <p className="mt-4 max-w-xl leading-relaxed text-ink/80">
          Sorry about that. Trying again often fixes it — and if it keeps
          happening, we would genuinely like to know.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 rounded-sm bg-ink px-6 py-3.5 font-display font-bold text-paper transition-colors hover:bg-accent-strong"
        >
          Try again
        </button>
      </div>
    </section>
  );
}
