"use client";

import { Children } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function MediaRail({
  title,
  portrait = false,
  children,
}: {
  title: string;
  portrait?: boolean;
  children: React.ReactNode;
}) {
  const items = Children.toArray(children);
  const sparse = portrait ? items.length <= 4 : items.length <= 3;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });

  return (
    <section className="rail-section">
      <div className="wrap-wide rail-head">
        <h2 className="display rail-title">{title}</h2>
        {sparse ? null : (
          <div className="rail-controls">
            <button
              type="button"
              className="rail-btn"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label={`${title} — আগেরগুলো`}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="rail-btn"
              onClick={() => emblaApi?.scrollNext()}
              aria-label={`${title} — পরেরগুলো`}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      {sparse ? (
        <div
          className={`wrap-wide rail-static ${portrait ? "rail-static-portrait" : ""}`}
          data-count={items.length}
        >
          {children}
        </div>
      ) : (
        <div className="wrap-wide overflow-hidden" ref={emblaRef}>
          <div className="rail-track">{children}</div>
        </div>
      )}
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
    <div className={portrait ? "rail-item rail-item-portrait" : "rail-item"}>{children}</div>
  );
}
