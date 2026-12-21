"use client";

export function WatchPlayButton() {
  return (
    <button
      type="button"
      className="btn btn-primary watch-play"
      onClick={() => {
        const play = document.getElementById("watch-play");
        if (play instanceof HTMLButtonElement) play.click();
        document.getElementById("player")?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }}
    >
      ভিডিও চালান
    </button>
  );
}
