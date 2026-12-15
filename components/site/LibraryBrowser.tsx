"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { DOC_TYPES, TOPICS, type LibraryItem } from "@/lib/library";

// Searchable, filterable list of library documents. A ?type=Law link opens it pre-filtered.
export default function LibraryBrowser({ items }: { items: LibraryItem[] }) {
  const [q, setQ] = useState("");
  const [type, setType] = useState<string>("All");
  const [topic, setTopic] = useState<string>("All");

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    if (t && (DOC_TYPES as string[]).includes(t)) setType(t);
  }, []);

  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return items
      .filter((i) => type === "All" || i.type === type)
      .filter((i) => topic === "All" || i.topics.includes(topic as LibraryItem["topics"][number]))
      .filter((i) => words.every((w) => `${i.title} ${i.summary} ${i.source} ${i.topics.join(" ")}`.toLowerCase().includes(w)))
      .sort((a, b) => b.sort.localeCompare(a.sort));
  }, [items, q, type, topic]);

  const counts = useMemo(() => Object.fromEntries(DOC_TYPES.map((t) => [t, items.filter((i) => i.type === t).length])), [items]);

  return (
    <div className="cl-browser">
      <div className="cl-browser__bar">
        <label className="cl-searchbox">
          <span className="cl-visually-hidden">Search the library</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="m20 20-4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search laws, papers, research, toolkits" />
        </label>
        <label className="cl-select">
          <span>Topic</span>
          <select value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option>All</option>
            {TOPICS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <div className="cl-gallery__filters cl-gallery__filters--left" role="group" aria-label="Document type">
        {["All", ...DOC_TYPES].map((t) => (
          <button type="button" key={t} className={type === t ? "is-active" : ""} aria-pressed={type === t} onClick={() => setType(t)}>
            {t}{t !== "All" && <span className="cl-count">{counts[t]}</span>}
          </button>
        ))}
      </div>

      <p className="cl-browser__count" aria-live="polite">{shown.length} {shown.length === 1 ? "document" : "documents"}</p>

      {shown.length === 0 ? (
        <div className="cl-empty">
          <h3>Nothing matches yet</h3>
          <p>{type === "Research" ? "DTEA research reports will be published here." : "Try another word or clear the filters."}</p>
          <button type="button" className="cl-btn cl-btn--soft" onClick={() => { setQ(""); setType("All"); setTopic("All"); }}>Clear Filters <span className="cl-btn__dot" /></button>
        </div>
      ) : (
        <ul className="cl-doclist">
          {shown.map((d) => {
            const inner = (
              <>
                <span className="cl-doc__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6V3Zm9 0v4h4M9 12h7M9 16h7" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>
                </span>
                <span className="cl-doc__body">
                  <span className="cl-doc__meta"><span className="cl-pill">{d.type}</span>{d.date} · {d.source}</span>
                  <span className="cl-doc__title">{d.title}</span>
                  <span className="cl-doc__summary">{d.summary}</span>
                  <span className="cl-doc__topics">{d.topics.map((t) => <span key={t}>{t}</span>)}</span>
                </span>
                <span className="cl-doc__go">{d.placeholder ? "Coming soon" : d.external ? "Open ↗" : "Open →"}</span>
              </>
            );
            return (
              <li key={d.id} className={d.placeholder ? "is-placeholder" : ""}>
                {d.external ? (
                  <a className="cl-doc" href={d.href} target="_blank" rel="noopener noreferrer">{inner}</a>
                ) : (
                  <Link className="cl-doc" href={d.href}>{inner}</Link>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
