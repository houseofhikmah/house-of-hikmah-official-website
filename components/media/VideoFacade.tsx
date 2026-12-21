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
      <div className={`player-frame ${portrait ? "player-frame-portrait" : ""}`}>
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
    <div className={`player-frame ${portrait ? "player-frame-portrait" : ""}`}>
      {poster ? (
        <Image
          src={poster}
          alt=""
          width={portrait ? 720 : 1280}
          height={portrait ? 1280 : 720}
          className={portrait ? "still-letterbox" : "player-poster"}
        />
      ) : null}
      <div className="player-scrim" />
      <div className="player-actions">
        <button
          id={portrait ? undefined : "watch-play"}
          type="button"
          className="play-control"
          onClick={() => setActive(true)}
        >
          <span className="play-control-mark" aria-hidden="true" />
          ভিডিও চালান
        </button>
        <a href={youtubeWatchUrl(youtubeId)} className="player-youtube" rel="noreferrer">
          ইউটিউবে দেখুন
        </a>
      </div>
    </div>
  );
}
