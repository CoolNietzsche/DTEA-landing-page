import Tag from "./Tag";
import ContactForm from "./ContactForm";
import { CONTACT } from "@/lib/site";
import { asset } from "@/lib/asset-path";

// Message form beside the contact details. Used on the home page (with the dark heading band)
// and on the Contact page (without it).
export default function ContactBlock({ band = true }: { band?: boolean }) {
  return (
    <section className={`cl-contact${band ? "" : " cl-contact--plain"}`}>
      {band && (
        <div className="cl-contact__band">
          <div className="cl-head cl-head--center cl-head--light" data-reveal="">
            <Tag>Contact Us</Tag>
            <h2>Questions About Membership, Programs Or Partnerships?</h2>
          </div>
        </div>
      )}
      <div className="cl-container">
        <div className="cl-contact__card" data-reveal="">
          <div className="cl-contact__form">
            <Tag>Get In Touch</Tag>
            <h3>Send Us A Message</h3>
            <p>Write to us about joining, sponsoring an event, a partnership or a policy question. Your email app opens with the message ready to send.</p>
            <ContactForm to={CONTACT.email} />
          </div>
          <div className="cl-contact__info">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="cl-contact__photo" src={asset("https://dtea.et/ethicsdesk/gallery/moment-07.jpg")} alt="" loading="lazy" />
            <div className="cl-contact__dark">
              <div>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V5l8-3 8 3v16M9 21v-5h6v5M8 8h2m4 0h2M8 12h2m4 0h2" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
                <h4>Office Address:</h4>
                <p><a href={CONTACT.mapUrl} target="_blank" rel="noopener noreferrer">{CONTACT.address}</a></p>
              </div>
              <div>
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="m3.5 6 8.5 7 8.5-7" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
                <h4>Email Address:</h4>
                <p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
              </div>
            </div>
            <div className="cl-contact__light">
              <div>
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="M7.5 10v6.5M7.5 7.3v.2M11 16.5V10m0 3c0-1.8 1-3 2.6-3s2.4 1 2.4 3v3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
                <h4>LinkedIn:</h4>
                <p><a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">DTEA (Digital Transformation Ethiopia Association)</a></p>
              </div>
              <div>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm10 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 20c0-3 2.2-5 5-5s5 2 5 5m0 0c0-3 2.2-5 5-5s5 2 5 5" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
                <h4>Membership:</h4>
                <p><a href="/#membership">Student, professional and company plans</a></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
