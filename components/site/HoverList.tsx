"use client";

import { useState } from "react";
import { asset } from "@/lib/asset-path";

export interface HoverItem { title: string; text: string; image: string }

// Numbered list; the photo beside it changes to the item the reader points at.
export default function HoverList({ items }: { items: HoverItem[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="cl-incentives">
      <ol className="cl-incentives__list">
        {items.map((it, i) => (
          <li
            key={it.title}
            className={i === active ? "is-active" : ""}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            tabIndex={0}
            data-reveal=""
            data-delay={i * 70}
          >
            <span className="cl-incentives__num">{i + 1}</span>
            <span className="cl-incentives__body">
              <span className="cl-incentives__title">{it.title}</span>
              <span className="cl-incentives__text">{it.text}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="cl-incentives__media" data-reveal="">
        {items.map((it, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={it.image} src={asset(it.image)} alt="" className={i === active ? "is-active" : ""} loading="lazy" />
        ))}
      </div>
    </div>
  );
}
