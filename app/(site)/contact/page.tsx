import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/site/PageBanner";
import Tag from "@/components/site/Tag";
import ContactBlock from "@/components/site/ContactBlock";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us | DTEA" };

export default function ContactPage() {
  const cards = [
    { t: "Email Us", d: "Membership, partnerships, events and policy questions.", link: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>, i: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6 8.5 7 8.5-7" /></> },
    { t: "Follow Us", d: "News, events and photos from DTEA.", link: <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">DTEA on LinkedIn</a>, i: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M7.5 10v6.5M7.5 7.3v.2M11 16.5V10m0 3c0-1.8 1-3 2.6-3s2.4 1 2.4 3v3.5" /></> },
    { t: "Find Us", d: CONTACT.address, link: <a href={CONTACT.mapUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>, i: <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" /> },
  ];

  return (
    <>
      <PageBanner title="Contact Us" crumb="Contact" image="/img/gallery/ppd/ppd-15.jpg" />

      <section className="cl-section cl-glow">
        <div className="cl-container">
          <div className="cl-head cl-head--center" data-reveal="">
            <Tag>Get In Touch</Tag>
            <h2>Talk To DTEA</h2>
            <p>Many answers are already in the <Link href="/faq">FAQ</Link>. For anything else, reach us below.</p>
          </div>
          <div className="cl-infocards">
            {cards.map((c, k) => (
              <div className="cl-infocard" key={c.t} data-reveal="" data-delay={k * 90}>
                <span className="cl-about__icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{c.i}</svg>
                </span>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
                <p className="cl-infocard__link">{c.link}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactBlock band={false} />
    </>
  );
}
