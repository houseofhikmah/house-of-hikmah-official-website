export function WatchStudyNav({
  items,
}: {
  items: { href: string; label: string }[];
}) {
  if (items.length < 2) return null;

  return (
    <nav className="watch-study-nav" aria-label="এই ভিডিওর বিস্তারিত">
      <div className="wrap watch-study-nav-inner">
        {items.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
