import type { Metadata } from "next";
import { asset } from "@/lib/asset-path";
import PageBanner from "@/components/site/PageBanner";
import Tag from "@/components/site/Tag";
import CtaBand from "@/components/site/CtaBand";

export const metadata: Metadata = { title: "About Us | Company Name" };

// Inner page pattern: banner, photo + text split, numbers, card grid, closing CTA band. All text is placeholder.

const NUMBERS = [
  { n: 10, l: "Real figure label", d: "One sentence of context." },
  { n: 250, l: "Real figure label", d: "One sentence of context." },
  { n: 3, l: "Real figure label", d: "One sentence of context." },
  { n: 24, l: "Real figure label", d: "One sentence of context." },
];

const VALUES = [
  { t: "Value One", d: "One or two sentences on this value or principle." },
  { t: "Value Two", d: "One or two sentences on this value or principle." },
  { t: "Value Three", d: "One or two sentences on this value or principle." },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" image="/img/banner.jpg" />

      <section className="cl-section cl-split-section">
        <div className="cl-container cl-split">
          <div className="cl-split__media" data-reveal="">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/img/about.jpg")} alt="" loading="lazy" />
            <div className="cl-split__badge">
              <strong>2010</strong>
              <span>Founded</span>
            </div>
          </div>
          <div className="cl-split__body">
            <div className="cl-head" data-reveal="">
              <Tag>Our Story</Tag>
              <h2>A Heading About Who The Company Is</h2>
            </div>
            <div className="cl-prose" data-reveal="" data-delay="100">
              <p>Two or three sentences on where the company comes from and what it does today.</p>
              <p>Two or three sentences on who it serves and how it works with them.</p>
            </div>
            <ul className="cl-checklist" data-reveal="" data-delay="180">
              <li>Short proof point</li>
              <li>Short proof point</li>
              <li>Short proof point</li>
              <li>Short proof point</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cl-section cl-numbers-section cl-glow">
        <div className="cl-container">
          <div className="cl-head cl-head--center" data-reveal="">
            <Tag>By The Numbers</Tag>
            <h2>The Company At A Glance</h2>
          </div>
          <div className="cl-numbers">
            {NUMBERS.map((x, k) => (
              <div className="cl-number" key={k} data-reveal="" data-delay={k * 90}>
                <p className="cl-number__n"><span data-count={x.n}>0</span></p>
                <h3>{x.l}</h3>
                <p>{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cl-section cl-glow cl-glow--right">
        <div className="cl-container">
          <div className="cl-head cl-head--center" data-reveal="">
            <Tag>Our Values</Tag>
            <h2>A Heading For Values Or Principles</h2>
          </div>
          <div className="cl-cards cl-cards--3">
            {VALUES.map((a, k) => (
              <article className="cl-card" key={a.t} data-reveal="" data-delay={k * 90}>
                <span className="cl-card__no">0{k + 1}</span>
                <h3>{a.t}</h3>
                <p>{a.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        tag="Next Step"
        title="A Short Call To Action"
        text="One sentence that tells the reader what to do next."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "Read The FAQ", href: "/faq" }}
      />
    </>
  );
}
