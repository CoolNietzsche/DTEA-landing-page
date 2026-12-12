"use client";

import { useCallback, useEffect, useState } from "react";
import { asset } from "@/lib/asset-path";
import type { Album } from "@/lib/gallery";

// Albums with a filter row, a masonry photo grid per album and a full-screen viewer.
export default function GalleryGrid({ albums }: { albums: Album[] }) {
  const [filter, setFilter] = useState<string>("all");
  const [open, setOpen] = useState<{ a: number; p: number } | null>(null);

  const shown = albums.map((a, i) => ({ a, i })).filter(({ a }) => filter === "all" || a.id === filter);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: 1 | -1) =>
      setOpen((o) => (o ? { a: o.a, p: (o.p + d + albums[o.a].photos.length) % albums[o.a].photos.length } : o)),
    [albums],
  );

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("cl-locked");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("cl-locked");
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const current = open ? albums[open.a].photos[open.p] : null;

  return (
    <>
      <div className="cl-gallery__filters" role="group" aria-label="Filter albums">
        <button type="button" className={filter === "all" ? "is-active" : ""} aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
          All Albums
        </button>
        {albums.map((a) => (
          <button type="button" key={a.id} className={filter === a.id ? "is-active" : ""} aria-pressed={filter === a.id} onClick={() => setFilter(a.id)}>
            {a.title}
          </button>
        ))}
      </div>

      {shown.map(({ a, i }) => (
        <section className="cl-album" key={a.id} id={a.id} aria-labelledby={`album-${a.id}`}>
          <header className="cl-album__head">
            <div>
              <p className="cl-album__meta">{a.date} · {a.place}{a.partner ? ` · ${a.partner}` : ""}</p>
              <h2 id={`album-${a.id}`}>{a.title}</h2>
            </div>
            <p className="cl-album__text">{a.text}</p>
          </header>
          <ul className="cl-album__grid">
            {a.photos.map((p, k) => (
              <li key={p.src}>
                <button type="button" onClick={() => setOpen({ a: i, p: k })} aria-label={`Open photo: ${p.alt}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(p.src)} alt={p.alt} loading="lazy" />
                </button>
              </li>
            ))}
          </ul>
          <p className="cl-album__count">{a.photos.length} {a.photos.length === 1 ? "photo" : "photos"}</p>
        </section>
      ))}

      {open && current && (
        <div className="cl-lightbox" role="dialog" aria-modal="true" aria-label={albums[open.a].title} onClick={close}>
          <figure onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(current.src)} alt={current.alt} />
            <figcaption>
              <span>{current.alt}</span>
              <span className="cl-lightbox__count">{open.p + 1} / {albums[open.a].photos.length}</span>
            </figcaption>
          </figure>
          <button type="button" className="cl-lightbox__close" aria-label="Close" onClick={close}>×</button>
          {albums[open.a].photos.length > 1 && (
            <>
              <button type="button" className="cl-lightbox__nav cl-lightbox__nav--prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m6-6-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button type="button" className="cl-lightbox__nav cl-lightbox__nav--next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
