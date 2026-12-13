import type { Metadata } from "next";
import Link from "next/link";
import { asset } from "@/lib/asset-path";
import PageBanner from "@/components/site/PageBanner";
import Tag from "@/components/site/Tag";
import CtaBand from "@/components/site/CtaBand";
import { SITE } from "@/lib/site";
import { ETHICS_BASE } from "@/lib/gallery";

export const metadata: Metadata = { title: "About DTEA | Digital Transformation Ethiopia Association" };

// Facts from dtea.et, DTEA's LinkedIn page and press coverage (Shega, Addis Fortune, ENA, allAfrica).

const NUMBERS = [
  { n: 60, s: "+", l: "Member companies", d: "From startups to established tech firms." },
  { n: 3, s: "", l: "Membership types", d: "Student, professional and company." },
  { n: 1000, s: "", l: "Entrepreneurs targeted", d: "In the first round of the Global Digital Talent Academy." },
  { n: 1, s: "", l: "Vote per member", d: "Every member has an equal say." },
];

const PILLARS = [
  { t: "Vision", d: SITE.vision },
  { t: "Mission", d: SITE.mission },
  { t: "How We Work", d: "One member, one vote. The General Assembly meets at least once a year and elects the Executive Board, which sets our priorities and policy positions." },
];

const TIMELINE = [
  { when: "2021", t: "DTEA is founded", d: "A non-profit association in Addis Ababa, set up to be the network and the voice of Ethiopia's digital economy." },
  { when: "Oct 2022", t: "Alibaba Netpreneur online masterclass", d: "A four-week online program for Ethiopian entrepreneurs with Alibaba Global Initiatives, with certificates for those who completed it." },
  { when: "Oct 2024", t: "Global Digital Talent Academy opens", d: "DTEA and Alibaba Global Initiatives launch a training centre in Addis Ababa, aiming to train at least 1,000 entrepreneurs in its first round." },
  { when: "2025", t: "Ethiopia Netpreneur Program", d: "Launched with the Ministry of Innovation and Technology and Alibaba Group. Top performers join an immersion training at Alibaba's headquarters in Hangzhou." },
  { when: "Sep 2026", t: "Ethics First bootcamp", d: "A digital business ethics bootcamp for SMEs and startups with CIPE, followed by the free Ethics Desk library." },
  { when: "Sep 2026", t: "Dialogue on personal data protection", d: "\"From Policy to Practice\": a public-private dialogue at the Capital Hotel, Addis Ababa, with the support of CIPE." },
];

const PARTNERS = [
  { t: "Ministry of Innovation and Technology", d: "Government partner on the digital agenda, including the Ethiopia Netpreneur Program." },
  { t: "Alibaba Global Initiatives", d: "Partner on the Global Digital Talent Academy and Netpreneur training." },
  { t: "CIPE", d: "Center for International Private Enterprise. Partner on Ethics First and the data protection dialogue." },
  { t: "weVenture", d: "Startup incubator through which the Global Digital Talent program is implemented." },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About DTEA" image="/img/gallery/gdta-launch.jpg" />

      <section className="cl-section cl-split-section">
        <div className="cl-container cl-split">
          <div className="cl-split__media" data-reveal="">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(`${ETHICS_BASE}/moment-10.jpg`)} alt="A DTEA training session in Addis Ababa" loading="lazy" />
            <div className="cl-split__badge">
              <strong>{SITE.founded}</strong>
              <span>Founded</span>
            </div>
          </div>
          <div className="cl-split__body">
            <div className="cl-head" data-reveal="">
              <Tag>Our Story</Tag>
              <h2>From The Industry, To The Industry</h2>
            </div>
            <div className="cl-prose" data-reveal="" data-delay="100">
              <p>{SITE.fullName} is a non-profit association founded in {SITE.founded}. Together with our members we move the digital agenda in Ethiopia forward: we build consensus, help shape policy and regulation, and act as a bridge between private industry and government.</p>
              <p>We coordinate policy work across digital topics, from cybersecurity and data to AI, eHealth and digital manufacturing, and run programs that build digital skills for entrepreneurs, professionals and students.</p>
            </div>
            <ul className="cl-checklist" data-reveal="" data-delay="180">
              <li>Founded in {SITE.founded}</li>
              <li>60+ member companies</li>
              <li>One member, one vote</li>
              <li>Based in Addis Ababa</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cl-section cl-numbers-section cl-glow">
        <div className="cl-container">
          <div className="cl-head cl-head--center" data-reveal="">
            <Tag>By The Numbers</Tag>
            <h2>DTEA At A Glance</h2>
          </div>
          <div className="cl-numbers">
            {NUMBERS.map((x, k) => (
              <div className="cl-number" key={k} data-reveal="" data-delay={k * 90}>
                <p className="cl-number__n"><span data-count={x.n}>0</span>{x.s}</p>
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
            <Tag>Vision &amp; Mission</Tag>
            <h2>A Digitally Transformed Ethiopia</h2>
          </div>
          <div className="cl-cards cl-cards--3">
            {PILLARS.map((a, k) => (
              <article className="cl-card" key={a.t} data-reveal="" data-delay={k * 90}>
                <span className="cl-card__no">0{k + 1}</span>
                <h3>{a.t}</h3>
                <p>{a.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cl-section" id="leadership">
        <div className="cl-container cl-leader">
          <div data-reveal="">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(`${ETHICS_BASE}/baheru-zeyenu.jpg`)} alt={`${SITE.president}, President of DTEA`} loading="lazy" />
          </div>
          <div data-reveal="" data-delay="100">
            <Tag>Leadership</Tag>
            <h2 className="cl-leader__name" style={{ fontSize: 44, lineHeight: "54px", fontWeight: 500, marginTop: 14 }}>{SITE.president}</h2>
            <p style={{ color: "var(--cl-accent-deep)", fontWeight: 600, marginTop: 6 }}>President</p>
            <p className="cl-leader__lead" style={{ marginTop: 18, fontSize: 21, lineHeight: "34px", color: "var(--cl-ink)" }}>Under his leadership DTEA launched the Ethiopia Netpreneur Program with the Ministry of Innovation and Technology and Alibaba Group, building on the Global Digital Talent Academy, and ran the Ethics First bootcamp and the dialogue on personal data protection with CIPE.</p>
            <p style={{ marginTop: 18 }}>The Executive Board is elected by the General Assembly. <Link href="/team">Meet the Executive Board</Link>.</p>
          </div>
        </div>
      </section>

      <section className="cl-section cl-glow">
        <div className="cl-container">
          <div className="cl-head cl-head--center" data-reveal="">
            <Tag>Our Journey</Tag>
            <h2>Milestones Since {SITE.founded}</h2>
          </div>
          <ol className="cl-timeline">
            {TIMELINE.map((x, k) => (
              <li key={k} data-reveal="" data-delay={Math.min(k, 4) * 70}>
                <span className="cl-timeline__when">{x.when}</span>
                <div>
                  <h3>{x.t}</h3>
                  <p>{x.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cl-section" id="partners">
        <div className="cl-container">
          <div className="cl-head cl-head--center" data-reveal="">
            <Tag>Partners</Tag>
            <h2>Who We Work With</h2>
          </div>
          <div className="cl-partners">
            {PARTNERS.map((x, k) => (
              <article className="cl-partner" key={x.t} data-reveal="" data-delay={k * 80}>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        tag="Join DTEA"
        title="Help Shape Ethiopia's Digital Economy"
        text="Become a member, partner with us, or come to our next dialogue."
        primary={{ label: "Become A Member", href: "/#membership" }}
        secondary={{ label: "Read The FAQ", href: "/faq" }}
      />
    </>
  );
}
