import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { asset } from "@/lib/asset-path";
import PageBanner from "@/components/site/PageBanner";
import Tag from "@/components/site/Tag";
import EventCard from "@/components/site/EventCard";
import InterestForm from "@/components/site/InterestForm";
import { EVENTS, findEvent, pastEvents } from "@/lib/events";
import { ALBUMS } from "@/lib/gallery";
import { CONTACT } from "@/lib/site";

export function generateStaticParams() {
  return EVENTS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = findEvent((await params).slug);
  return { title: e ? `${e.title} | DTEA Events` : "Event | DTEA" };
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const e = findEvent((await params).slug);
  if (!e) notFound();
  const album = ALBUMS.find((a) => a.id === e.album);
  const more = pastEvents().filter((x) => x.slug !== e.slug).slice(0, 3);
  const facts = [
    { k: "Date", v: e.date },
    { k: "Place", v: e.place },
    { k: "Format", v: e.format },
    { k: "Type", v: e.type },
    ...(e.partner ? [{ k: "Partner", v: e.partner.replace(/^With (the support of )?/, "") }] : []),
  ];

  return (
    <>
      <PageBanner title={e.title} crumb="Events" image={e.cover ?? "/img/gallery/ppd/ppd-01.jpg"} />

      <section className="cl-section">
        <div className="cl-container cl-eventpage">
          <article className="cl-eventpage__main">
            <p className="cl-event__meta" data-reveal=""><span className="cl-pill">{e.type}</span>{e.date}</p>
            <p className="cl-eventpage__lead" data-reveal="">{e.summary}</p>
            <div className="cl-prose" data-reveal="">
              {e.body.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            {e.highlights && (
              <ul className="cl-checklist" data-reveal="">
                {e.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            )}
            {e.link && (
              <p data-reveal="">
                {e.link.href.startsWith("http") ? (
                  <a className="cl-btn" href={e.link.href} target="_blank" rel="noopener noreferrer">{e.link.label} <span className="cl-btn__dot" /></a>
                ) : (
                  <Link className="cl-btn" href={e.link.href}>{e.link.label} <span className="cl-btn__dot" /></Link>
                )}
              </p>
            )}

            {album && (
              <div className="cl-eventpage__photos" data-reveal="">
                <div className="cl-eventpage__photoshead">
                  <h2>Photos</h2>
                  <Link href={`/gallery#${album.id}`}>All {album.photos.length} photos →</Link>
                </div>
                <ul>
                  {album.photos.slice(0, 6).map((p) => (
                    <li key={p.src}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={asset(p.src)} alt={p.alt} loading="lazy" />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>

          <aside className="cl-eventpage__side">
            <dl className="cl-facts" data-reveal="">
              {facts.map((f) => (
                <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>
              ))}
            </dl>
            <div className="cl-eventpage__register" data-reveal="">
              {e.status === "upcoming" ? (
                <>
                  <h3>Register</h3>
                  <p>Free for DTEA members. Your email app opens with your registration ready to send.</p>
                  <InterestForm to={CONTACT.email} subject={`Registration: ${e.title}`} intro={`I would like to register for ${e.title} (${e.date}).`} button="Register" />
                </>
              ) : (
                <>
                  <h3>This event has ended</h3>
                  <p>Get told about the next one as soon as registration opens.</p>
                  <InterestForm to={CONTACT.email} subject="Notify me about DTEA events" intro="Please let me know when the next DTEA event opens for registration." button="Notify Me" withOrg={false} />
                </>
              )}
            </div>
          </aside>
        </div>
      </section>

      {more.length > 0 && (
        <section className="cl-section cl-glow">
          <div className="cl-container">
            <div className="cl-head cl-head--center" data-reveal="">
              <Tag>More Events</Tag>
              <h2>Other DTEA Events</h2>
            </div>
            <div className="cl-events-grid">{more.map((x) => <EventCard e={x} key={x.slug} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
