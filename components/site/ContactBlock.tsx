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
            <img className="cl-contact__photo" src={asset("/img/contact.jpg")} alt="" loading="lazy" />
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
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
                <h4>Phone:</h4>
                <p><a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>{CONTACT.phone}</a></p>
              </div>
              <div>
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="M12 7v5l3 2" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
                <h4>Opening Hours:</h4>
                <p>{CONTACT.hours}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
