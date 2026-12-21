"use client";

import { useState } from "react";

export function WatchShare({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      className="watch-share"
      onClick={async () => {
        const url = window.location.href;
        try {
          if (navigator.share) {
            await navigator.share({ title, url });
            return;
          }
          await navigator.clipboard.writeText(url);
          setCopied(true);
        } catch {
          setCopied(false);
        }
      }}
    >
      {copied ? "লিংক কপি হয়েছে" : "শেয়ার করুন"}
    </button>
  );
}
