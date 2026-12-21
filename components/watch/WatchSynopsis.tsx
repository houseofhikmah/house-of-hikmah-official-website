"use client";

import { useState } from "react";
import { MarkdownBody } from "@/components/editorial/MarkdownBody";

function splitOverview(content: string) {
  const blocks = content
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);
  return {
    lead: blocks[0] ?? content,
    rest: blocks.slice(1).join("\n\n"),
  };
}

export function WatchSynopsis({ content }: { content: string }) {
  const { lead, rest } = splitOverview(content);
  const [open, setOpen] = useState(false);

  return (
    <div className="watch-synopsis">
      <MarkdownBody content={open || !rest ? content : lead} invert />
      {rest ? (
        <button
          type="button"
          className="watch-more"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "কম দেখান" : "আরও পড়ুন"}
        </button>
      ) : null}
    </div>
  );
}
