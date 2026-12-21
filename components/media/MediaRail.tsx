"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function MediaRail({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });

  return (
    <section className="rail-section">
      <div className="wrap-wide mb-5 flex items-end justify-between gap-4">
        <h2 className="display kickerless-title">{title}</h2>
        <div className="flex gap-2">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border)]"
            onClick={() => emblaApi?.scrollPrev()}
            aria-label={`${title} — আগেরগুলো`}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border)]"
            onClick={() => emblaApi?.scrollNext()}
            aria-label={`${title} — পরেরগুলো`}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="wrap-wide overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4">{children}</div>
      </div>
    </section>
  );
}

export function RailItem({
  children,
  portrait = false,
}: {
  children: React.ReactNode;
  portrait?: boolean;
}) {
  return (
    <div
      className={
        portrait
          ? "min-w-0 shrink-0 basis-[42%] sm:basis-[28%] lg:basis-[16%]"
          : "min-w-0 shrink-0 basis-[82%] sm:basis-[46%] lg:basis-[28%]"
      }
    >
      {children}
    </div>
  );
}
