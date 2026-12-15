import type { Metadata } from "next";
import { asset } from "@/lib/asset-path";
import PageBanner from "@/components/site/PageBanner";
import SignIn from "@/components/site/SignIn";

export const metadata: Metadata = { title: "Member Sign In | DTEA", robots: { index: false, follow: false } };

const PERKS = [
  { t: "Membership and renewals", d: "See your plan and when it renews, and renew online." },
  { t: "Payments and receipts", d: "Every payment with its receipt, ready to download." },
  { t: "Member certificate", d: "Download and print your certificate of membership." },
  { t: "Directory listing", d: "Keep your company's logo, sector and website up to date." },
  { t: "Members-only documents", d: "Position papers, research and General Assembly papers." },
  { t: "Event registrations", d: "Register for DTEA events and keep your tickets in one place." },
];

export default function PortalPage() {
  return (
    <>
      <PageBanner title="Members' Area" crumb="Sign In" image="/img/hero/hero-5-ethics-certificates.jpg" />
      <section className="cl-section cl-glow">
        <div className="cl-container cl-portal-entry">
          <SignIn />
          <div className="cl-portal-entry__info">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/img/hero/hero-6-ethics-group-work.jpg")} alt="DTEA members working together at a bootcamp" loading="lazy" />
            <h2>Everything About Your Membership, In One Place</h2>
            <ul className="cl-perks">
              {PERKS.map((p) => (
                <li key={p.t}><strong>{p.t}</strong><span>{p.d}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
