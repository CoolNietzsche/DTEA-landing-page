import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/site/PageBanner";
import Tag from "@/components/site/Tag";
import ContactBlock from "@/components/site/ContactBlock";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us | Company Name" };

export default function ContactPage() {
  const cards = [
    { t: "Email Us", d: "For general questions.", link: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>, i: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6 8.5 7 8.5-7" /></> },
    { t: "Call Us", d: CONTACT.hours, link: <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>{CONTACT.phone}</a>, i: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" /> },
    { t: "Visit Us", d: CONTACT.address, link: <a href={CONTACT.mapUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>, i: <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" /> },
  ];

  return (
    <>
      <PageBanner title="Contact Us" crumb="Contact" image="/img/banner.jpg" />

      <section className="cl-section cl-glow">
        <div className="cl-container">
          <div className="cl-head cl-head--center" data-reveal="">
            <Tag>Get In Touch</Tag>
            <h2>We Are Here To Help</h2>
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
