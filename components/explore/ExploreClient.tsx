"use client";

import Fuse from "fuse.js";
import { useMemo, useState } from "react";
import { MediaCard } from "@/components/media/MediaCard";

export type ExploreItem = {
  slug: string;
  title: string;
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
        keys: ["title", "seriesTitle", "tags", "overview"],
        threshold: 0.34,
        ignoreLocation: true,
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
      <form className="grid gap-3 md:grid-cols-4" onSubmit={(event) => event.preventDefault()}>
        <label className="md:col-span-2">
          <span className="mb-1 block text-sm text-[var(--text-muted)]">শিরোনাম বা বিষয় খুঁজুন</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-12 w-full border border-[var(--border)] bg-[var(--bg-secondary)] px-3 text-[var(--text-primary)]"
            placeholder="যেমন: রজব, আয়াতুল কুরসি…"
            name="q"
          />
        </label>
        <label>
          <span className="mb-1 block text-sm text-[var(--text-muted)]">সিরিজ</span>
          <select
            value={series}
            onChange={(event) => setSeries(event.target.value)}
            className="h-12 w-full border border-[var(--border)] bg-[var(--bg-secondary)] px-3"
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
          <span className="mb-1 block text-sm text-[var(--text-muted)]">ধরন ও সাজানো</span>
          <div className="grid grid-cols-2 gap-2">
            <select
              value={type}
              onChange={(event) => setType(event.target.value)}
              className="h-12 border border-[var(--border)] bg-[var(--bg-secondary)] px-2"
            >
              <option value="all">সব</option>
              <option value="long-video">ভিডিও</option>
              <option value="short">Shorts</option>
            </select>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="h-12 border border-[var(--border)] bg-[var(--bg-secondary)] px-2"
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
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results
                .filter((item) => item.type === "long-video")
                .map((item) => (
                  <MediaCard
                    key={item.slug}
                    href={`/watch/${item.slug}/`}
                    title={item.title}
                    image={item.thumbnail}
                    durationSeconds={item.durationSeconds}
                    meta={item.seriesTitle}
                  />
                ))}
            </div>
          ) : null}
          {results.some((item) => item.type === "short") ? (
            <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
              {results
                .filter((item) => item.type === "short")
                .map((item) => (
                  <MediaCard
                    key={item.slug}
                    href={`/watch/${item.slug}/`}
                    title={item.title}
                    image={item.thumbnail}
                    durationSeconds={item.durationSeconds}
                    meta={item.seriesTitle}
                    portrait
                  />
                ))}
            </div>
          ) : null}
        </>
      ) : (
        <p className="mt-10 max-w-lg text-[var(--text-secondary)]">
          এই খোঁজে কোনো প্রকাশিত কাজ পাওয়া যায়নি। অন্য শব্দ বা সিরিজ বেছে দেখুন।
        </p>
      )}
    </div>
  );
}
