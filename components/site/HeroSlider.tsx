"use client";

import { useEffect, useState } from "react";
import { asset } from "@/lib/asset-path";

// Background photos for the hero. They cross-fade every few seconds with a slow zoom, with no controls.
// It pauses while the tab is hidden, and stays on the first photo for visitors who prefer reduced motion.
export default function HeroSlider({ images, interval = 6000 }: { images: string[]; interval?: number }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % images.length);
    }, interval);
    return () => window.clearInterval(id);
  }, [images.length, interval]);

  return (
    <div className="cl-hero__slides" aria-hidden="true">
      {images.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          className={`cl-hero__bg cl-hero__slide${i === active ? " is-active" : ""}`}
          src={asset(src)}
          alt=""
          fetchPriority={i === 0 ? "high" : "low"}
          loading={i === 0 ? "eager" : "lazy"}
        />
      ))}
    </div>
  );
}
