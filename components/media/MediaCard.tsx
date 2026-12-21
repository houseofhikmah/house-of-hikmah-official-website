import Link from "next/link";
import { MediaStill } from "@/components/media/MediaStill";
import { formatDuration, siteTitle } from "@/lib/format";

export function MediaCard({
  href,
  title,
  websiteTitle,
  image,
  meta,
  durationSeconds,
  portrait = false,
}: {
  href: string;
  title: string;
  websiteTitle?: string | null;
  image: string | null;
  meta?: string | null;
  durationSeconds?: number | null;
  portrait?: boolean;
}) {
  const duration = formatDuration(durationSeconds ?? null);
  const label = siteTitle(title, websiteTitle);

  return (
    <Link href={href} className={`media-card ${portrait ? "portrait-card" : ""}`}>
      <span className="media-card-still">
        {image ? (
          <MediaStill src={image} alt="" portrait={portrait} letterboxed={portrait} />
        ) : (
          <span className={portrait ? "still still-portrait" : "still still-landscape"} />
        )}
        {duration ? <span className="media-card-duration">{duration}</span> : null}
      </span>
      <span className="media-card-copy">
        <span className="display media-card-title">{label}</span>
        {meta ? <span className="media-card-meta">{meta}</span> : null}
      </span>
    </Link>
  );
}
