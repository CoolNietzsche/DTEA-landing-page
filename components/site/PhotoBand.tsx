import Link from "next/link";
import { asset } from "@/lib/asset-path";
import type { Photo } from "@/lib/gallery";
import Tag from "./Tag";

// Full-width dark band with two rows of event photos drifting in opposite directions.
// Each row is rendered twice so the loop has no gap. Motion stops on hover and for reduced motion.
export default function PhotoBand({ photos }: { photos: Photo[] }) {
  const half = Math.ceil(photos.length / 2);
  const rows = [photos.slice(0, half), photos.slice(half)];
  return (
    <section className="cl-photoband" aria-labelledby="photoband-title">
      <div className="cl-container cl-photoband__head">
        <div data-reveal="">
          <Tag>Gallery</Tag>
          <h2 id="photoband-title">Moments From Our Work</h2>
        </div>
        <div className="cl-photoband__aside" data-reveal="" data-delay="90">
          <p>Dialogues, bootcamps and launches with our members and partners across Addis Ababa.</p>
          <Link className="cl-btn" href="/gallery">View All Galleries <span className="cl-btn__dot" /></Link>
        </div>
      </div>
      {rows.map((row, r) => (
        <div className={`cl-photoband__row${r === 1 ? " cl-photoband__row--rev" : ""}`} key={r}>
          <div className="cl-photoband__track">
            {[0, 1].map((copy) => (
              <ul className="cl-photoband__set" key={copy} aria-hidden={copy === 1 || undefined}>
                {row.map((p) => (
                  <li key={p.src} className={p.wide ? "is-wide" : ""}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={asset(p.src)} alt={copy === 1 ? "" : p.alt} loading="lazy" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
