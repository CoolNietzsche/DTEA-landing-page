"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { asset } from "@/lib/asset-path";
import type { Member } from "@/lib/members";

const initials = (s: string) => s.replace(/[[\]]/g, "").split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).map((w) => w[0]).join("").slice(0, 2).toUpperCase() || "DT";

// Searchable member directory with sector and city filters.
export default function DirectoryBrowser({ members, sectors }: { members: Member[]; sectors: readonly string[] }) {
  const [q, setQ] = useState("");
  const [sector, setSector] = useState("All");
  const [city, setCity] = useState("All");
  const cities = useMemo(() => Array.from(new Set(members.map((m) => m.city))).sort(), [members]);

  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return members
      .filter((m) => sector === "All" || m.sector === sector)
      .filter((m) => city === "All" || m.city === city)
      .filter((m) => words.every((w) => `${m.name} ${m.sector} ${m.city} ${m.about}`.toLowerCase().includes(w)));
  }, [members, q, sector, city]);

  return (
    <div className="cl-browser">
      <div className="cl-browser__bar">
        <label className="cl-searchbox">
          <span className="cl-visually-hidden">Search members</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="m20 20-4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by company, sector or city" />
        </label>
        <label className="cl-select">
          <span>Sector</span>
          <select value={sector} onChange={(e) => setSector(e.target.value)}>
            <option>All</option>
            {sectors.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="cl-select">
          <span>City</span>
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            <option>All</option>
            {cities.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
      </div>

      <p className="cl-browser__count" aria-live="polite">{shown.length} {shown.length === 1 ? "member" : "members"}</p>

      {shown.length === 0 ? (
        <div className="cl-empty">
          <h3>No members match</h3>
          <p>Try another word or clear the filters.</p>
          <button type="button" className="cl-btn cl-btn--soft" onClick={() => { setQ(""); setSector("All"); setCity("All"); }}>Clear Filters <span className="cl-btn__dot" /></button>
        </div>
      ) : (
        <ul className="cl-dir">
          {shown.map((m) => (
            <li key={m.id} className="cl-dircard">
              <div className="cl-dircard__top">
                <span className="cl-dircard__logo">
                  {m.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={asset(m.logo)} alt={`${m.name} logo`} />
                  ) : (
                    <span aria-hidden="true">{initials(m.name)}</span>
                  )}
                </span>
                <span className="cl-dircard__since">Member since {m.since}</span>
              </div>
              <h3>{m.name}</h3>
              <p className="cl-dircard__sector">{m.sector} · {m.city}</p>
              <p>{m.about}</p>
              {m.website && <a href={m.website} target="_blank" rel="noopener noreferrer">Visit website ↗</a>}
            </li>
          ))}
          <li className="cl-dircard cl-dircard--join">
            <h3>Your company here</h3>
            <p>Company members get a listing with their logo, sector and website, open to everyone who visits the DTEA site.</p>
            <Link className="cl-btn" href="/join?plan=company">Join As A Company <span className="cl-btn__dot" /></Link>
          </li>
        </ul>
      )}
    </div>
  );
}
