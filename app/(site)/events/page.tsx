import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/site/PageBanner";
import Tag from "@/components/site/Tag";
import EventCard from "@/components/site/EventCard";
import InterestForm from "@/components/site/InterestForm";
import CtaBand from "@/components/site/CtaBand";
import { pastEvents, upcomingEvents } from "@/lib/events";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = { title: "Events | DTEA" };

export default function EventsPage() {
  const upcoming = upcomingEvents();
  const past = pastEvents();
  return (
    <>
      <PageBanner title="Events" image="/img/gallery/ppd/ppd-01.jpg" />

      <section className="cl-section cl-glow">
        <div className="cl-container">
          <div className="cl-head cl-head--center" data-reveal="">
            <Tag>Upcoming</Tag>
            <h2>What&apos;s Next</h2>
          </div>
          {upcoming.length > 0 ? (
            <div className="cl-events-grid">{upcoming.map((e) => <EventCard e={e} key={e.slug} />)}</div>
          ) : (
            <div className="cl-notify" data-reveal="">
              <div>
                <h3>The next DTEA event will be announced here</h3>
                <p>Dialogues, trainings and programs for members and the wider digital industry. Leave your details and we&apos;ll tell you as soon as registration opens.</p>
                <p className="cl-notify__alt">Want to host or sponsor an event with DTEA? <Link href="/contact">Talk to us</Link>.</p>
              </div>
              <InterestForm to={CONTACT.email} subject="Notify me about DTEA events" intro="Please let me know when the next DTEA event opens for registration." button="Notify Me" />
            </div>
          )}
        </div>
      </section>

      <section className="cl-section">
        <div className="cl-container">
          <div className="cl-head cl-head--center" data-reveal="">
            <Tag>Past Events</Tag>
            <h2>What We Have Done</h2>
            <p>{past.length} events since 2022, from online masterclasses to policy dialogues.</p>
          </div>
          <div className="cl-events-grid">
            {past.map((e, k) => (
              <div key={e.slug} data-reveal="" data-delay={Math.min(k, 3) * 80}><EventCard e={e} /></div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        tag="Members First"
        title="Members Hear About Events First"
        text="Join DTEA for free invitations to our events and a place in the annual program."
        primary={{ label: "Become A Member", href: "/join" }}
        secondary={{ label: "See The Gallery", href: "/gallery" }}
      />
    </>
  );
}
