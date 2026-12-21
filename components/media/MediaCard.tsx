import Image from "next/image";
import Link from "next/link";
import { displayTitle, formatDuration } from "@/lib/format";

export function MediaCard({
  href,
  title,
  image,
  meta,
  durationSeconds,
  portrait = false,
}: {
  href: string;
  title: string;
  image: string | null;
  meta?: string | null;
  durationSeconds?: number | null;
  portrait?: boolean;
}) {
  const duration = formatDuration(durationSeconds ?? null);
  const label = displayTitle(title);

  return (
    <Link href={href} className={`media-card ${portrait ? "portrait-card" : ""}`}>
      <div className="relative overflow-hidden bg-[var(--bg-secondary)]">
        {image ? (
          <Image
            src={image}
            alt=""
            width={portrait ? 720 : 1280}
            height={portrait ? 1280 : 720}
          />
        ) : (
          <div className="aspect-video bg-[var(--bg-secondary)]" />
        )}
        {duration ? (
          <span className="absolute bottom-2 right-2 bg-[rgba(22,17,12,0.82)] px-1.5 py-0.5 text-xs">
            {duration}
          </span>
        ) : null}
      </div>
      <div className="pt-3">
        <p className="display text-[1.05rem] leading-snug">{label}</p>
        {meta ? <p className="mt-1 text-sm text-[var(--text-muted)]">{meta}</p> : null}
      </div>
    </Link>
  );
}
