import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <LogoMark className="h-14 w-auto" alt="DeQuadraTech logo" />
        <h1 className="mt-6 font-display text-4xl font-bold sm:text-5xl">
          That page is in another quadrant
        </h1>
        <p className="mt-4 max-w-xl leading-relaxed text-ink/80">
          The page you asked for does not exist or has moved. Head back home,
          or tell us what you were looking for — we will point you right.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-sm bg-ink px-6 py-3.5 font-display font-bold text-paper transition-colors hover:bg-accent-strong"
          >
            Back to home
          </Link>
          <Link
            href="/contact"
            className="rounded-sm border border-ink px-6 py-3.5 font-display font-bold transition-colors hover:bg-ink hover:text-paper"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
