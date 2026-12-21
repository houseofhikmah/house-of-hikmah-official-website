const SEO_TAILS = new Set([
  "bangla islamic insights",
  "bangla islamic story",
  "bangla islamic short film",
  "beauty of quran",
  "islamic reminder",
  "authentic hadith",
  "an authentic hadith short film",
]);

export function displayTitle(title: string) {
  const parts = title
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean)
    .filter((part) => !SEO_TAILS.has(part.toLowerCase()));
  if (!parts.length) return title.trim();
  if (parts[0].length >= 12) return parts[0];
  return parts.slice(0, 2).join(" — ");
}

export function siteTitle(title: string, websiteTitle?: string | null) {
  return websiteTitle?.trim() || displayTitle(title);
}

export function languageLabel(language: "bn" | "en" | undefined) {
  return language === "en" ? "ইংরেজি ভিডিও" : null;
}

export function formatDuration(seconds: number | null | undefined) {
  if (!seconds) return null;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function formatDateBn(value: string | null | undefined) {
  if (!value) return null;
  return new Intl.DateTimeFormat("bn-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function youtubeWatchUrl(id: string) {
  return `https://www.youtube.com/watch?v=${id}`;
}

export function youtubeEmbedUrl(id: string) {
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
}
