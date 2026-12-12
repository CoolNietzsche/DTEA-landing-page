// Text that scrolls sideways without end. The items are rendered twice so the loop has no gap.
export default function Marquee({ items, className = "", speed = 40, separator }: { items: string[]; className?: string; speed?: number; separator?: React.ReactNode }) {
  const row = (hidden: boolean) => (
    <div className="cl-marquee__row" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <span key={i} className="cl-marquee__item">
          {t}
          <span className="cl-marquee__sep">{separator ?? <Sparkle />}</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`cl-marquee ${className}`} style={{ ["--cl-marquee-speed" as string]: `${speed}s` }}>
      <div className="cl-marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg className={`cl-sparkle ${className}`} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 0c1.2 10.6 8.4 17.8 20 20-11.6 2.2-18.8 9.4-20 20-1.2-10.6-8.4-17.8-20-20C11.6 17.8 18.8 10.6 20 0Z" fill="currentColor" />
    </svg>
  );
}
