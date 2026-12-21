"use client";

import Fuse from "fuse.js";
import { useMemo, useState } from "react";
import { MediaCard } from "@/components/media/MediaCard";

export type ExploreItem = {
  slug: string;
  title: string;
  websiteTitle?: string | null;
  language?: "bn" | "en";
  series: string | null;
  seriesTitle: string | null;
  type: "long-video" | "short";
  thumbnail: string | null;
  durationSeconds: number | null;
  publishedAt: string | null;
  tags: string[];
  overview?: string;
};

export function ExploreClient({
  items,
  seriesOptions,
}: {
  items: ExploreItem[];
  seriesOptions: { slug: string; title: string }[];
}) {
  const [query, setQuery] = useState("");
  const [series, setSeries] = useState("all");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("latest");

  const fuse = useMemo(
    () =>
      new Fuse(items, {
        keys: [
          { name: "title", weight: 0.4 },
          { name: "websiteTitle", weight: 0.25 },
          { name: "seriesTitle", weight: 0.2 },
          { name: "tags", weight: 0.2 },
          { name: "overview", weight: 0.05 },
        ],
        threshold: 0.22,
        ignoreLocation: true,
        minMatchCharLength: 2,
      }),
    [items],
  );

  const results = useMemo(() => {
    let next = query.trim() ? fuse.search(query.trim()).map((hit) => hit.item) : items;
    if (series !== "all") next = next.filter((item) => item.series === series);
    if (type !== "all") next = next.filter((item) => item.type === type);
    next = [...next].sort((a, b) => {
      const delta = Date.parse(b.publishedAt ?? "0") - Date.parse(a.publishedAt ?? "0");
      return sort === "latest" ? delta : -delta;
    });
    return next;
  }, [fuse, items, query, series, sort, type]);

  return (
    <div>
      <form className="explore-toolbar" onSubmit={(event) => event.preventDefault()}>
        <label>
          <span>শিরোনাম বা বিষয় খুঁজুন</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="যেমন: রজব, আয়াতুল কুরসি…"
            name="q"
          />
        </label>
        <label>
          <span>সিরিজ</span>
          <select
            value={series}
            onChange={(event) => setSeries(event.target.value)}
          >
            <option value="all">সব সিরিজ</option>
            {seriesOptions.map((option) => (
              <option key={option.slug} value={option.slug}>
                {option.title}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>ধরন ও সাজানো</span>
          <div className="grid grid-cols-2 gap-2">
            <select
              value={type}
              onChange={(event) => setType(event.target.value)}
            >
              <option value="all">সব</option>
              <option value="long-video">ভিডিও</option>
              <option value="short">ছোট ভিডিও</option>
            </select>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="latest">নতুন আগে</option>
              <option value="oldest">পুরোনো আগে</option>
            </select>
          </div>
        </label>
      </form>

      <p className="mt-6 text-sm text-[var(--text-muted)]" aria-live="polite">
        {results.length}টি ফলাফল
      </p>

      {results.length ? (
        <>
          {results.some((item) => item.type === "long-video") ? (
            <div className="media-grid media-grid-landscape mt-6">
              {results
                .filter((item) => item.type === "long-video")
                .map((item) => (
                  <MediaCard
                    key={item.slug}
                    href={`/watch/${item.slug}/`}
                    title={item.title}
                    websiteTitle={item.websiteTitle}
                    image={item.thumbnail}
                    durationSeconds={item.durationSeconds}
                    meta={[item.language === "en" ? "ইংরেজি ভিডিও" : null, item.seriesTitle]
                      .filter(Boolean)
                      .join(" · ")}
                  />
                ))}
            </div>
          ) : null}
          {results.some((item) => item.type === "short") ? (
            <div className="media-grid media-grid-portrait mt-10">
              {results
                .filter((item) => item.type === "short")
                .map((item) => (
                  <MediaCard
                    key={item.slug}
                    href={`/watch/${item.slug}/`}
                    title={item.title}
                    websiteTitle={item.websiteTitle}
                    image={item.thumbnail}
                    durationSeconds={item.durationSeconds}
                    meta={[item.language === "en" ? "ইংরেজি ভিডিও" : null, item.seriesTitle]
                      .filter(Boolean)
                      .join(" · ")}
                    portrait
                  />
                ))}
            </div>
          ) : null}
        </>
      ) : (
        <p className="mt-10 max-w-lg text-[var(--text-secondary)]">
          এই খোঁজে কোনো ভিডিও পাওয়া যায়নি। অন্য শব্দ বা সিরিজ দিয়ে আবার দেখুন।
        </p>
      )}
    </div>
  );
}
