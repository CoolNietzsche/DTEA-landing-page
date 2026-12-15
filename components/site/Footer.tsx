import Link from "next/link";
import { CONTACT, SITE } from "@/lib/site";
import { asset } from "@/lib/asset-path";
import Marquee from "./Marquee";
import NewsletterForm from "./NewsletterForm";

const Arrow = () => (
  <svg className="cl-footer__chev" viewBox="0 0 12 12" aria-hidden="true"><path d="m2 2 4 4-4 4M6 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.1" /></svg>
);

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="cl-footer">
      {/* Large brand words scrolling sideways above the footer columns. */}
      <Marquee className="cl-footer__word" items={["Digital Ethiopia", SITE.name, "Digital Ethiopia", SITE.name]} speed={60} separator={<span className="cl-footer__dot">·</span>} />
      <div className="cl-container cl-footer__grid">
        <div>
          <h4>Quick Links</h4>
          <ul className="cl-footer__links">
            <li><Arrow /><Link href="/events">Events</Link></li>
            <li><Arrow /><Link href="/library">Library</Link></li>
            <li><Arrow /><Link href="/gallery">Gallery</Link></li>
            <li><Arrow /><Link href="/members">Members</Link></li>
          </ul>
        </div>
        <div>
          <h4>Useful Links</h4>
          <ul className="cl-footer__links cl-footer__links--2col">
            <li><Arrow /><Link href="/join">Join DTEA</Link></li>
            <li><Arrow /><Link href="/portal">Member Login</Link></li>
            <li><Arrow /><Link href="/about">About Us</Link></li>
            <li><Arrow /><Link href="/team">Our Team</Link></li>
            <li><Arrow /><Link href="/faq">FAQ</Link></li>
            <li><Arrow /><Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="cl-footer__contact">
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V5l8-3 8 3v16M9 21v-5h6v5M8 8h2m4 0h2M8 12h2m4 0h2" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
              <a href={CONTACT.mapUrl} target="_blank" rel="noopener noreferrer">{CONTACT.address}</a>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="m3.5 6 8.5 7 8.5-7" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="M7.5 10v6.5M7.5 7.3v.2M11 16.5V10m0 3c0-1.8 1-3 2.6-3s2.4 1 2.4 3v3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">DTEA on LinkedIn</a>
            </li>
          </ul>
        </div>
        <div className="cl-footer__brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(SITE.logoDark)} alt={SITE.name} width={170} height={62} />
          <p>{SITE.tagline}</p>
          <NewsletterForm to={CONTACT.email} />
        </div>
      </div>
      <div className="cl-footer__bottom">
        <div className="cl-container cl-footer__bottom-inner">
          <p>Copyright © {year} {SITE.fullName}. All Rights Reserved.</p>
          <nav aria-label="Legal">
            <Link href="/faq">FAQ</Link>
            <span aria-hidden="true">/</span>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
