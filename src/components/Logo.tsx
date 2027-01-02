import Image from "next/image";
import { site } from "@/lib/site";

/**
 * Official DeQuadraTech DQ logo (supplied by owner).
 * Web copy: /public/logo.png (transparent, cropped from the original
 * archived at assets/brand/DQ_logo-original.png).
 */
export function LogoMark({
  className = "h-9 w-auto",
  alt = "",
  priority = false,
}: {
  className?: string;
  alt?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/logo.png"
      alt={alt}
      width={640}
      height={473}
      priority={priority}
      className={className}
    />
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  const mark = <LogoMark priority />;
  return (
    <span className="inline-flex items-center gap-2.5">
      {dark ? (
        // The logo's charcoal letters need a light tile on the dark footer.
        <span className="inline-flex rounded-md bg-white p-1.5">{mark}</span>
      ) : (
        mark
      )}
      <span
        className={`font-display text-lg font-bold tracking-tight ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        {site.name}
      </span>
    </span>
  );
}
