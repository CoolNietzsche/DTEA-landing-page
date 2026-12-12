"use client";

import { useEffect, useState } from "react";
import { asset } from "@/lib/asset-path";

export interface Slide { id: string; name: string; place: string; text: string; photo: string | null; color: string; href?: string }

const SPOTS = [
  { left: "9%", top: "12%", size: 66 },
  { left: "20%", top: "28%", size: 80 },
  { left: "34%", top: "9%", size: 72 },
  { left: "46%", top: "19%", size: 88 },
  { left: "59%", top: "13%", size: 80 },
  { left: "71%", top: "28%", size: 72 },
  { left: "82%", top: "12%", size: 80 },
];

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

// Dark band that shows one quote or highlight at a time, with photos floating above. Use it for testimonials,
// locations, partners or case studies.
export default function QuoteSlider({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;

  useEffect(() => {
    if (n < 2 || paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 7000);
    return () => clearInterval(t);
  }, [n, paused]);

  if (!n) return null;
  const item = slides[i];
  const bubbles = SPOTS.map((s, k) => ({ ...s, item: slides[(i + k) % n] }));

  return (
    <div className="cl-hubs" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="cl-hubs__bubbles" aria-hidden="true">
        {bubbles.map((b, k) => (
          <span key={k} className="cl-hubs__bubble" style={{ left: b.left, top: b.top, width: b.size, height: b.size, background: b.item.color, animationDelay: `${k * 0.6}s` }}>
            {b.item.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={asset(b.item.photo)} alt="" loading="lazy" />
            ) : (
              <em>{initials(b.item.name)}</em>
            )}
          </span>
        ))}
      </div>

      <div className="cl-hubs__quote" aria-live="polite">
        <svg className="cl-hubs__mark" viewBox="0 0 64 48" aria-hidden="true">
          <path d="M26 4C13 9 5 19 5 31c0 8 5 13 11 13 6 0 10-4 10-10s-4-10-9-10h-2c1-7 6-13 13-16l-2-4Zm33 0C46 9 38 19 38 31c0 8 5 13 11 13 6 0 10-4 10-10s-4-10-9-10h-2c1-7 6-13 13-16l-2-4Z" fill="currentColor" />
        </svg>
        <p key={item.id} className="cl-hubs__text">{item.text}</p>
        <h3 className="cl-hubs__name">{item.name}</h3>
        <p className="cl-hubs__place">{item.place}</p>
        {item.href && <a className="cl-link-btn cl-link-btn--light" href={item.href}>Read more</a>}
      </div>

      {n > 1 && (
        <>
          <button type="button" className="cl-hubs__arrow cl-hubs__arrow--prev" aria-label="Previous" onClick={() => setI((v) => (v - 1 + n) % n)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m6-6-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" className="cl-hubs__arrow cl-hubs__arrow--next" aria-label="Next" onClick={() => setI((v) => (v + 1) % n)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </>
      )}
    </div>
  );
}
