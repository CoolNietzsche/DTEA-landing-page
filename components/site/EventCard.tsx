import Link from "next/link";
import { asset } from "@/lib/asset-path";
import type { DteaEvent } from "@/lib/events";

// Card for an event in a grid. Events without a photo get a branded tile with the event type.
export default function EventCard({ e }: { e: DteaEvent }) {
  return (
    <Link className="cl-event" href={`/events/${e.slug}`}>
      <div className="cl-event__media">
        {e.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={asset(e.cover)} alt="" loading="lazy" />
        ) : (
          <span className="cl-event__tile" aria-hidden="true">{e.type}</span>
        )}
        <span className={`cl-event__status${e.status === "upcoming" ? " is-upcoming" : ""}`}>{e.status === "upcoming" ? "Upcoming" : "Past event"}</span>
      </div>
      <div className="cl-event__body">
        <p className="cl-event__meta"><span className="cl-pill">{e.type}</span>{e.date}</p>
        <h3>{e.title}</h3>
        <p className="cl-event__place">{e.place}{e.partner ? ` · ${e.partner}` : ""}</p>
        <p className="cl-event__summary">{e.summary}</p>
        <span className="cl-readmore">{e.status === "upcoming" ? "Details and registration" : "See the event"}
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
        </span>
      </div>
    </Link>
  );
}
