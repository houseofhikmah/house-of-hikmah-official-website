import Image from "next/image";

export function MediaStill({
  src,
  alt,
  portrait = false,
  letterboxed = false,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  portrait?: boolean;
  letterboxed?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const frame = portrait || letterboxed ? "still still-portrait" : "still still-landscape";

  return (
    <span className={`${frame} ${className}`.trim()}>
      <Image
        src={src}
        alt={alt}
        width={portrait || letterboxed ? 720 : 1280}
        height={portrait || letterboxed ? 1280 : 720}
        priority={priority}
        className={letterboxed ? "still-letterbox" : undefined}
      />
    </span>
  );
}
