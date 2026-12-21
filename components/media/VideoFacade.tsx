"use client";

import Image from "next/image";
import { useState } from "react";
import { youtubeEmbedUrl, youtubeWatchUrl } from "@/lib/format";

export function VideoFacade({
  youtubeId,
  title,
  poster,
  portrait = false,
}: {
  youtubeId: string;
  title: string;
  poster: string | null;
  portrait?: boolean;
}) {
  const [active, setActive] = useState(false);

  if (active) {
    return (
      <div className={`${portrait ? "aspect-[9/16]" : "aspect-video"} overflow-hidden bg-black`}>
        <iframe
          className="h-full w-full"
          src={youtubeEmbedUrl(youtubeId)}
          title={title}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-black ${portrait ? "aspect-[9/16]" : "aspect-video"}`}>
      {poster ? (
        <Image
          src={poster}
          alt=""
          width={portrait ? 720 : 1280}
          height={portrait ? 1280 : 720}
          className="h-full w-full object-cover"
        />
      ) : null}
      <div className="absolute inset-0 bg-[rgba(22,17,12,0.28)]" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setActive(true)}
        >
          ভিডিও চালান
        </button>
        <a
          href={youtubeWatchUrl(youtubeId)}
          className="text-sm text-[var(--cream)]"
          rel="noreferrer"
        >
          YouTube-এ দেখুন
        </a>
      </div>
    </div>
  );
}
