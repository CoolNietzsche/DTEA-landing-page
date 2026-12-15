"use client";

import Link from "next/link";
import { useState } from "react";
import { asset } from "@/lib/asset-path";
import { SECTORS } from "@/lib/members";
import { LIBRARY } from "@/lib/library";
import { CONTACT, SITE } from "@/lib/site";

// Members' area, shown with SAMPLE data so DTEA can see how it will work.
// When the backend is ready, load the signed-in member from the API and replace DEMO.
const DEMO = {
  name: "Sample Member",
  company: "Sample Company PLC",
  plan: "Company",
  price: 10000,
  number: "DTEA-2026-0000",
  since: "2026",
  validUntil: "31 December 2026",
  status: "Active",
  sector: "Software & IT Services",
  city: "Addis Ababa",
  website: "https://example.com",
  about: "One line on what the company does, shown in the public member directory.",
};

const PAYMENTS = [
  { id: "INV-2026-0000", date: "January 2026", item: "Company membership 2026", amount: "10,000 Birr", method: "Bank transfer", status: "Paid" },
];

const TABS = ["Overview", "Profile", "Payments", "Certificate", "Documents", "Events"] as const;
type Tab = (typeof TABS)[number];

export default function PortalDemo() {
  const [tab, setTab] = useState<Tab>("Overview");
  const [profile, setProfile] = useState({ company: DEMO.company, sector: DEMO.sector, city: DEMO.city, website: DEMO.website, about: DEMO.about });
  const [note, setNote] = useState("");
  const set = (k: keyof typeof profile) => (e: { target: { value: string } }) => setProfile((p) => ({ ...p, [k]: e.target.value }));
  const docs = LIBRARY.filter((d) => d.type !== "Law").slice(0, 4);

  return (
    <div className="cl-portal">
      <p className="cl-notice" role="note">Preview with sample data. Sign-in, payments and saving open when online membership goes live.</p>
      <div className="cl-portal__layout">
        <aside className="cl-portal__nav">
          <div className="cl-portal__who">
            <span className="cl-portal__avatar" aria-hidden="true">SC</span>
            <div><strong>{DEMO.company}</strong><span>{DEMO.plan} member</span></div>
          </div>
          <nav aria-label="Members' area">
            {TABS.map((t) => (
              <button type="button" key={t} className={tab === t ? "is-active" : ""} aria-current={tab === t ? "page" : undefined} onClick={() => { setTab(t); setNote(""); }}>{t}</button>
            ))}
          </nav>
          <Link className="cl-portal__out" href="/portal">Sign out</Link>
        </aside>

        <div className="cl-portal__main">
          {tab === "Overview" && (
            <>
              <h2>Welcome back</h2>
              <div className="cl-portal__cards">
                <div className="cl-pcard cl-pcard--dark">
                  <p className="cl-pcard__label">Membership</p>
                  <p className="cl-pcard__big">{DEMO.plan}</p>
                  <p><span className="cl-status">{DEMO.status}</span> until {DEMO.validUntil}</p>
                  <button type="button" className="cl-btn" onClick={() => setNote("Online renewal with Telebirr, CBE Birr or card opens with Chapa payments.")}>Renew Membership <span className="cl-btn__dot" /></button>
                </div>
                <div className="cl-pcard">
                  <p className="cl-pcard__label">Member number</p>
                  <p className="cl-pcard__big">{DEMO.number}</p>
                  <p>Member since {DEMO.since}</p>
                  <button type="button" className="cl-linkbtn" onClick={() => setTab("Certificate")}>View certificate →</button>
                </div>
                <div className="cl-pcard">
                  <p className="cl-pcard__label">Directory listing</p>
                  <p className="cl-pcard__big">Live</p>
                  <p>{profile.company} · {profile.sector}</p>
                  <button type="button" className="cl-linkbtn" onClick={() => setTab("Profile")}>Edit listing →</button>
                </div>
              </div>
              {note && <p className="cl-form__ok" role="status">{note}</p>}
              <div className="cl-portal__split">
                <div>
                  <h3>Latest documents</h3>
                  <ul className="cl-portal__list">
                    {docs.slice(0, 3).map((d) => <li key={d.id}><span>{d.title}</span><em>{d.type}</em></li>)}
                  </ul>
                </div>
                <div>
                  <h3>Upcoming events</h3>
                  <p>No upcoming events yet. You&apos;ll get an email as soon as registration opens.</p>
                  <Link href="/events">See past events →</Link>
                </div>
              </div>
            </>
          )}

          {tab === "Profile" && (
            <>
              <h2>Profile and directory listing</h2>
              <p>This is what visitors see in the <Link href="/members">member directory</Link>.</p>
              <div className="cl-portal__split cl-portal__split--form">
                <div className="cl-form cl-form--fields">
                  <label className="cl-field"><span>Company name</span><input value={profile.company} onChange={set("company")} /></label>
                  <div className="cl-form__row">
                    <label className="cl-field"><span>Sector</span>
                      <select value={profile.sector} onChange={set("sector")}>{SECTORS.map((s) => <option key={s}>{s}</option>)}</select>
                    </label>
                    <label className="cl-field"><span>City</span><input value={profile.city} onChange={set("city")} /></label>
                  </div>
                  <label className="cl-field"><span>Website</span><input type="url" value={profile.website} onChange={set("website")} /></label>
                  <label className="cl-field"><span>One line about the company</span><textarea rows={3} maxLength={160} value={profile.about} onChange={set("about")} /></label>
                  <label className="cl-field"><span>Logo (PNG or SVG)</span><input type="file" accept="image/png,image/svg+xml" /></label>
                  <button type="button" className="cl-btn" onClick={() => setNote("Saving opens when online membership goes live.")}>Save Changes <span className="cl-btn__dot" /></button>
                  {note && <p className="cl-form__ok" role="status">{note}</p>}
                </div>
                <div>
                  <p className="cl-pcard__label">Live preview</p>
                  <div className="cl-dircard">
                    <div className="cl-dircard__top">
                      <span className="cl-dircard__logo"><span aria-hidden="true">SC</span></span>
                      <span className="cl-dircard__since">Member since {DEMO.since}</span>
                    </div>
                    <h3>{profile.company || "Company name"}</h3>
                    <p className="cl-dircard__sector">{profile.sector} · {profile.city}</p>
                    <p>{profile.about}</p>
                    {profile.website && <span className="cl-dircard__web">Visit website ↗</span>}
                  </div>
                </div>
              </div>
            </>
          )}

          {tab === "Payments" && (
            <>
              <h2>Payments and receipts</h2>
              <div className="cl-tablewrap">
                <table className="cl-table">
                  <thead><tr><th>Invoice</th><th>Date</th><th>Item</th><th>Amount</th><th>Method</th><th>Status</th><th><span className="cl-visually-hidden">Receipt</span></th></tr></thead>
                  <tbody>
                    {PAYMENTS.map((p) => (
                      <tr key={p.id}>
                        <td>{p.id}</td><td>{p.date}</td><td>{p.item}</td><td>{p.amount}</td><td>{p.method}</td>
                        <td><span className="cl-status">{p.status}</span></td>
                        <td><button type="button" className="cl-linkbtn" onClick={() => setNote("Receipts download as PDF when online membership goes live.")}>Receipt</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {note && <p className="cl-form__ok" role="status">{note}</p>}
              <div className="cl-pcard cl-pcard--soft">
                <p className="cl-pcard__label">Next renewal</p>
                <p><strong>{DEMO.price.toLocaleString("en-US")} Birr</strong> due by {DEMO.validUntil}. Pay with Telebirr, CBE Birr or card once online payment opens, or by bank transfer to {CONTACT.bank.name} account {CONTACT.bank.account}.</p>
              </div>
            </>
          )}

          {tab === "Certificate" && (
            <>
              <div className="cl-portal__head">
                <h2>Certificate of membership</h2>
                <button type="button" className="cl-btn" onClick={() => window.print()}>Print Or Save As PDF <span className="cl-btn__dot" /></button>
              </div>
              <div className="cl-cert" id="certificate">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="cl-cert__logo" src={asset(SITE.logoDark)} alt="DTEA" />
                <p className="cl-cert__kicker">Certificate of Membership</p>
                <p className="cl-cert__this">This certifies that</p>
                <p className="cl-cert__name">{profile.company}</p>
                <p className="cl-cert__text">is a {DEMO.plan.toLowerCase()} member in good standing of the {SITE.fullName} for {DEMO.since}.</p>
                <div className="cl-cert__foot">
                  <div><span className="cl-cert__line" /><strong>{SITE.president}</strong><span>President</span></div>
                  <div><strong>{DEMO.number}</strong><span>Member number</span></div>
                  <div><strong>{DEMO.validUntil}</strong><span>Valid until</span></div>
                </div>
              </div>
            </>
          )}

          {tab === "Documents" && (
            <>
              <h2>Members-only documents</h2>
              <ul className="cl-portal__list cl-portal__list--big">
                {docs.map((d) => <li key={d.id}><span>{d.title}</span><em>{d.type} · {d.date}</em></li>)}
                <li><span>[General Assembly minutes]</span><em>Members only</em></li>
                <li><span>[Annual report]</span><em>Members only</em></li>
              </ul>
            </>
          )}

          {tab === "Events" && (
            <>
              <h2>Your event registrations</h2>
              <div className="cl-empty">
                <h3>No registrations yet</h3>
                <p>When you register for an event, your ticket with its QR code appears here.</p>
                <Link className="cl-btn cl-btn--soft" href="/events">Browse Events <span className="cl-btn__dot" /></Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
