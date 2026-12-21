const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

export type WatchSourceKind = "quran" | "hadith" | "tafsir" | "science" | "other";

export type WatchSource = {
  label: string;
  href?: string;
  kind: WatchSourceKind;
};

export type ParsedResearch = {
  sources: WatchSource[];
  notes: string[];
};

function toAsciiDigits(value: string) {
  return value.replace(/[০-৯]/g, (digit) => String(BN_DIGITS.indexOf(digit)));
}

function cleanUrl(value: string) {
  return value.replace(/[),.;]+$/, "");
}

function extractUrl(line: string) {
  const match = line.match(/https?:\/\/[^\s)]+/);
  return match ? cleanUrl(match[0]) : undefined;
}

function quranHrefFromText(text: string) {
  const ascii = toAsciiDigits(text);
  const match = ascii.match(/(\d{1,3})\s*[:：]\s*(\d{1,3})(?:\s*[–\-—]\s*(\d{1,3}))?/);
  if (!match) return undefined;
  const [, surah, start, end] = match;
  return end
    ? `https://quran.com/${surah}/${start}-${end}`
    : `https://quran.com/${surah}/${start}`;
}

function classify(label: string, href?: string): WatchSourceKind {
  const haystack = `${label} ${href ?? ""}`.toLowerCase();
  if (haystack.includes("tafsir") || /তাফসির/.test(label)) return "tafsir";
  if (haystack.includes("quran.com") || /সূরা|আয়াত|কুরআন/.test(label)) return "quran";
  if (
    haystack.includes("sunnah.com") ||
    /বুখারি|মুসলিম|হাদিস|হাদীস|riyad/.test(haystack)
  ) {
    return "hadith";
  }
  if (/nasa|science\.nasa/.test(haystack)) return "science";
  return "other";
}

function toBengaliDigits(value: string) {
  return value.replace(/\d/g, (digit) => BN_DIGITS[Number(digit)] ?? digit);
}

function labelFromUrl(href: string) {
  const quran = href.match(/quran\.com\/(?:[a-z]{2}\/)?(\d+)(?:\/|:)(\d+)(?:-(\d+))?/i);
  if (quran) {
    const [, surah, start, end] = quran;
    return end
      ? `কুরআন ${toBengaliDigits(surah)}:${toBengaliDigits(start)}–${toBengaliDigits(end)}`
      : `কুরআন ${toBengaliDigits(surah)}:${toBengaliDigits(start)}`;
  }
  const bukhari = href.match(/sunnah\.com\/bukhari:(\d+[a-z]?)/i);
  if (bukhari) return `সহিহ বুখারি ${toBengaliDigits(bukhari[1])}`;
  const muslim = href.match(/sunnah\.com\/muslim:(\d+[a-z]?)/i);
  if (muslim) return `সহিহ মুসলিম ${toBengaliDigits(muslim[1])}`;
  const riyad = href.match(/sunnah\.com\/riyadussalihin:(\d+[a-z]?)/i);
  if (riyad) return `রিয়াদুস সালেহীন ${toBengaliDigits(riyad[1])}`;
  try {
    const url = new URL(href);
    return `${url.hostname.replace(/^www\./, "")}${url.pathname}`;
  } catch {
    return href;
  }
}

function labelFromLine(line: string, href?: string) {
  const withoutUrl = line.replace(/https?:\/\/[^\s)]+/g, "").replace(/[—–-]\s*$/, "").trim();
  if (withoutUrl) return withoutUrl;
  if (!href) return line.trim();
  return labelFromUrl(href);
}

function sourceFromLine(line: string): WatchSource | null {
  const trimmed = line.replace(/^[-*]\s+/, "").trim();
  if (!trimmed) return null;
  const href = extractUrl(trimmed);
  const label = labelFromLine(trimmed, href);
  const kind = classify(label, href);
  return {
    label,
    href: href ?? (kind === "quran" ? quranHrefFromText(label) : undefined),
    kind,
  };
}

export function parseResearch(research?: string): ParsedResearch {
  if (!research) return { sources: [], notes: [] };

  const sources: WatchSource[] = [];
  const notes: string[] = [];

  for (const rawLine of research.split("\n")) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    if (/^[-*]\s+/.test(line) || /^https?:\/\//.test(line)) {
      const source = sourceFromLine(line);
      if (source) sources.push(source);
      continue;
    }
    if (/^ভিডিওর সঙ্গে যে সূত্রগুলো/.test(line)) continue;
    notes.push(line);
  }

  return { sources, notes };
}

export function compactSourceLabels(sources: WatchSource[], limit = 3) {
  return sources.slice(0, limit).map((source) => source.label);
}
