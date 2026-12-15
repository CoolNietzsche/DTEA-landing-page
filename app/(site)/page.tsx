import Link from "next/link";
import { asset } from "@/lib/asset-path";
import { SITE } from "@/lib/site";
import Marquee, { Sparkle } from "@/components/site/Marquee";
import ScrollFillText from "@/components/site/ScrollFillText";
import HoverList, { type HoverItem } from "@/components/site/HoverList";
import QuoteSlider, { type Slide } from "@/components/site/QuoteSlider";
import CardRow from "@/components/site/CardRow";
import ContactBlock from "@/components/site/ContactBlock";
import Tag from "@/components/site/Tag";
import PhotoBand from "@/components/site/PhotoBand";
import HeroSlider from "@/components/site/HeroSlider";
import { ETHICS_BASE, FEATURED } from "@/lib/gallery";

// DTEA home page. Facts come from dtea.et, DTEA's LinkedIn page, the Ethics Desk and press coverage.
// Anything in [square brackets] is a placeholder for information DTEA still has to supply.

const PILLARS = [
  { t: "Policy & Advocacy", d: "We work with regulators and policymakers on the rules that shape Ethiopia's digital economy.", i: <path d="M12 3 4 7v5c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V7l-8-4Zm-3 9 2 2 4-4" /> },
  { t: "Industry Networking", d: "We bring digital leaders, startups and tech innovators into one network.", i: <path d="M7 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm10 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 20c0-3 2.2-5 5-5s5 2 5 5m0 0c0-3 2.2-5 5-5s5 2 5 5" /> },
  { t: "Ecosystem Support", d: "We connect players across the digital industry, nationwide.", i: <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" /> },
  { t: "Research", d: "We run surveys and gather data to understand the market as it really is.", i: <path d="M6 3h9l4 4v14H6V3Zm9 0v4h4M9 13l2 2 4-4" /> },
];

const PROGRAMS = [
  { t: "Global Digital Talent Academy", d: "Digital business training for entrepreneurs, with Alibaba Global Initiatives.", img: "/img/gallery/gdta-launch.jpg", href: "/events/global-digital-talent-academy-launch-2024" },
  { t: "Public-Private Dialogues", d: "Industry and government around one table, most recently on personal data protection.", img: "/img/gallery/ppd/ppd-24.jpg", href: "/events/personal-data-protection-dialogue-2026" },
  { t: "Ethics Desk", d: "Free ethics templates and guides for SMEs and startups, with CIPE.", img: `${ETHICS_BASE}/batch.jpg`, href: "https://dtea.et/ethicsdesk" },
];

const JOIN_STEPS = [
  { t: "Choose Your Membership", d: "Student, professional or company. Pick the one that fits you.", i: <path d="M5 4h10l4 4v12H5V4Zm4 8h6m-6 4h4" /> },
  { t: "Fill In Your Details", d: "A short online form. Companies add their logo and sector for the directory.", i: <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4-4M8 11l2 2 4-4" /> },
  { t: "Pay Online", d: "Pay the annual contribution with Telebirr, Chapa or CBE Birr.", i: <path d="M3 7h18v10H3V7Zm0 4h18M7 15h3" /> },
  { t: "Welcome To DTEA", d: "Get your receipt and member certificate, and access to the members' area.", i: <path d="M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm-3 11-2 7 5-2 5 2-2-7" /> },
];

const ENGAGEMENT: HoverItem[] = [
  { title: "Regulation & Policy", text: "Shaping Ethiopia's digital rules and bringing industry and government together in public-private dialogues.", image: "/img/gallery/ppd/ppd-15.jpg" },
  { title: "Digital Skills", text: "Training for entrepreneurs and young people, from the Global Digital Talent Academy to the Vision 2030 Youth Digital Skill UP program.", image: "/img/gallery/gdta-launch.jpg" },
  { title: "Capacity Development", text: "A year-long effort to build digital capacity for our members and stakeholders, including business ethics with the Ethics Desk.", image: `${ETHICS_BASE}/moment-03.jpg` },
  { title: "Awareness Creation", text: "Promoting equal digital opportunity and working on the digital divide among citizens.", image: `${ETHICS_BASE}/moment-10.jpg` },
];

const PLANS = [
  { t: "Student", price: "500", who: "For students starting out in the digital economy.", items: ["Full membership benefits", "Student opportunities", "Online courses and training", "Free networking and event invitations", "A place in the annual program"] },
  { t: "Professional", price: "2,000", who: "For individuals working in tech and digital.", items: ["Full membership benefits", "Professional opportunities", "Capacity development", "Free networking and event invitations", "A place in the annual program"] },
  { t: "Company", price: "10,000", who: "For companies in Ethiopia's digital economy.", items: ["Full membership benefits", "Local and international opportunities", "Sponsoring and speaking opportunities", "Networking and joint-venture invitations", "A place in the annual program"] },
];

const EVENTS: Slide[] = [
  { id: "ppd", name: "Dialogue On Personal Data Protection", place: "September 2026 · Capital Hotel, Addis Ababa · with CIPE", text: "\"From Policy to Practice\": public and private sector stakeholders together to advance responsible personal data protection in Ethiopia.", photo: "/img/gallery/ppd/ppd-15.jpg", color: "#6B3FD9", href: "/events/personal-data-protection-dialogue-2026" },
  { id: "ethics", name: "Ethics First Bootcamp", place: "September 2026 · Addis Ababa · with CIPE", text: "A digital business ethics bootcamp for SMEs and startups. Its templates and guides live on in the Ethics Desk.", photo: `${ETHICS_BASE}/batch-thumb.jpg`, color: "#2E1D5C", href: "/events/ethics-first-bootcamp-2026" },
  { id: "netpreneur", name: "Ethiopia Netpreneur Program", place: "2025 · with the Ministry of Innovation and Technology and Alibaba Group", text: "E-commerce and digital business training for Ethiopian founders. Top performers join an immersion at Alibaba's headquarters in Hangzhou.", photo: null, color: "#F5A945", href: "/events/ethiopia-netpreneur-program-2025" },
  { id: "gdta", name: "Global Digital Talent Academy Launch", place: "October 2024 · Addis Ababa · with Alibaba Global Initiatives", text: "A training centre to give Ethiopian entrepreneurs and business leaders the digital skills to grow.", photo: "/img/gallery/gdta-launch.jpg", color: "#1F1340", href: "/events/global-digital-talent-academy-launch-2024" },
];

const MEMBERS = [1, 2, 3, 4, 5].map((k) => ({ name: "[Member company]", sector: "[Sector]", text: "[One line on what this member does]", chips: ["[Sector]", "[City]"], img: `/img/card-${k}.jpg` }));

const LIBRARY = [
  { tag: "DTEA Profile", meta: "September 2025", t: "DTEA Association Profile: vision, mission, values, initiatives and impact", href: "https://dtea.et/download/dtea-association-profile/", img: "/img/gallery/gdta-launch.jpg" },
  { tag: "Ethiopian Law", meta: "July 2024", t: "Personal Data Protection Proclamation No. 1321/2024, explained for members", href: "/library?type=Law", img: "/img/gallery/ppd/ppd-15.jpg" },
  { tag: "Toolkit", meta: "September 2026", t: "Ethics Desk: codes of conduct, conflict of interest and speak-up templates", href: "https://dtea.et/ethicsdesk", img: `${ETHICS_BASE}/certificates-thumb.jpg` },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="cl-hero">
        <HeroSlider
          images={[
            "/img/hero/hero-1-ppd-stage.jpg",
            "/img/hero/hero-2-ppd-participants.jpg",
            "/img/hero/hero-3-ppd-group.jpg",
            "/img/hero/hero-4-gdta-launch.jpg",
            "/img/hero/hero-5-ethics-certificates.jpg",
            "/img/hero/hero-6-ethics-group-work.jpg",
          ]}
        />
        <div className="cl-hero__shade" aria-hidden="true" />
        <div className="cl-hero__lines" aria-hidden="true" />
        <div className="cl-container cl-hero__inner">
          <div className="cl-hero__main">
            <span className="cl-hero__tag cl-load" style={{ animationDelay: "0.1s" }}><Tag>{SITE.fullName}</Tag></span>
            <h1 className="cl-hero__title">
              <span className="cl-load" style={{ animationDelay: "0.2s" }}>Enabling</span>
              <span className="cl-load" style={{ animationDelay: "0.35s" }}>Digital Ethiopia</span>
            </h1>
            <span className="cl-hero__am cl-am cl-load" lang="am" style={{ animationDelay: "0.45s" }}>{SITE.nameAm}</span>
          </div>
          <div className="cl-hero__aside cl-load" style={{ animationDelay: "0.5s" }}>
            <div className="cl-hero__badge">
              <strong>60+ member companies</strong>
            </div>
            <p>The network and the voice of Ethiopia&apos;s digital economy and its entrepreneurs.</p>
          </div>
          <div className="cl-hero__foot cl-load" style={{ animationDelay: "0.65s" }}>
            <p>One member, one vote. We carry the industry&apos;s view to regulators, policymakers and partners.</p>
            <ul className="cl-hero__labels" aria-label="What we do">
              <li><Link href="/#about"><Sparkle />Policy &amp; Advocacy</Link></li>
              <li><Link href="/#programs"><Sparkle />Programs</Link></li>
              <li><Link href="/join"><Sparkle />Membership</Link></li>
            </ul>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="cl-section cl-about cl-glow" id="about">
        <div className="cl-container">
          <div className="cl-head cl-head--center" data-reveal="">
            <Tag>What We Do</Tag>
            <h2>Transforming Ethiopia&apos;s Digital Economy</h2>
          </div>
          <div className="cl-about__grid">
            {PILLARS.map((b, k) => (
              <div className="cl-about__item" key={b.t} data-reveal="" data-delay={k * 90}>
                <span className="cl-about__icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{b.i}</svg>
                </span>
                <h3>{b.t}</h3>
                <p>{b.d}</p>
              </div>
            ))}
          </div>
        </div>
        <Marquee className="cl-bigmarquee" items={["Policy", "Research", "Networking", "Skills", "Awards"]} speed={45} />
      </section>

      {/* Why DTEA */}
      <section className="cl-section cl-why">
        <span className="cl-why__star" aria-hidden="true"><Sparkle /></span>
        <div className="cl-container">
          <div className="cl-why__top">
            <div data-reveal=""><Tag>Why DTEA</Tag></div>
            <ScrollFillText text="We are the eyes, the ears and the voice of Ethiopia's digital industry: a non-profit association that builds consensus among its members and carries it to government." />
          </div>
          <div className="cl-stats">
            <div className="cl-stat cl-stat--cream" data-reveal="">
              <div className="cl-stat__thumbs" aria-hidden="true">
                {["moment-02", "moment-05", "moment-09", "moment-13", "moment-18"].map((k) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={k} src={asset(`${ETHICS_BASE}/${k}-thumb.jpg`)} alt="" loading="lazy" />
                ))}
              </div>
              <p className="cl-stat__label">Member companies</p>
              <p className="cl-stat__num"><span data-count="60">0</span><sup>+</sup></p>
            </div>
            <div className="cl-stat cl-stat--dark" data-reveal="" data-delay="90">
              <div className="cl-stat__row">
                <div>
                  <p className="cl-stat__label">Membership types</p>
                  <p className="cl-stat__num"><span data-count="3">0</span></p>
                </div>
                <Sparkle className="cl-stat__seal" />
              </div>
              <p className="cl-stat__text">Students, professionals and companies all have a place in DTEA.</p>
            </div>
            <div className="cl-stat cl-stat--cream" data-reveal="" data-delay="180">
              <p className="cl-stat__text cl-stat__text--dark">The General Assembly meets at least once a year and elects the Executive Board.</p>
              <div className="cl-stat__row cl-stat__row--end">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="cl-stat__photo" src={asset(`${ETHICS_BASE}/certificates-thumb.jpg`)} alt="" loading="lazy" />
                <div>
                  <p className="cl-stat__label">General Assembly</p>
                  <p className="cl-stat__num"><span data-count="1">0</span>/yr</p>
                </div>
              </div>
            </div>
            <div className="cl-stat cl-stat--photo" data-reveal="" data-delay="270" style={{ backgroundImage: `url(${asset("/img/gallery/ppd/ppd-24.jpg")})` }}>
              <div className="cl-stat__glass">
                <p className="cl-stat__label">Votes per member</p>
                <p className="cl-stat__num"><span data-count="1">0</span></p>
                <p className="cl-stat__text">One member, one vote. Every member has an equal say in our positions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="cl-section cl-services cl-glow cl-glow--right" id="programs">
        <div className="cl-container">
          <div className="cl-head cl-head--center" data-reveal="">
            <Tag>Programs</Tag>
            <h2>Our Flagship Programs</h2>
          </div>
          <div className="cl-services__grid">
            {PROGRAMS.map((s, k) => (
              <div key={s.t} data-reveal="" data-delay={k * 110}>
                <Link className="cl-service" href={s.href}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(s.img)} alt="" loading="lazy" />
                  <span className="cl-service__caption">
                    <strong>{s.t}</strong>
                    <span>{s.d}</span>
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PhotoBand photos={FEATURED} />

      {/* Engagement */}
      <section className="cl-section cl-solutions" id="engagement">
        <span className="cl-solutions__burst" aria-hidden="true" />
        <div className="cl-container">
          <div className="cl-solutions__head">
            <div className="cl-head" data-reveal="">
              <Tag>Our Engagement</Tag>
              <h2>How We Work With The Digital Economy</h2>
            </div>
            <Link className="cl-btn cl-btn--soft" href="/about" data-reveal="">About DTEA <span className="cl-btn__dot" /></Link>
          </div>
          <p className="cl-solutions__intro" data-reveal="">Our projects, for our members and for the country. Pictured: DTEA President Bahru Zeinu.</p>
          <div className="cl-solutions__body">
            <HoverList items={ENGAGEMENT} />
            <div className="cl-solutions__big" data-reveal="">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(`${ETHICS_BASE}/baheru-zeyenu.jpg`)} alt="" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* How to join */}
      <section className="cl-section cl-process" id="join">
        <span className="cl-process__asterisk" aria-hidden="true" />
        <div className="cl-container">
          <div className="cl-head" data-reveal="">
            <Tag>Join DTEA</Tag>
            <h2>Become A Member Online, In Four Steps</h2>
          </div>
          <div className="cl-process__grid">
            <div className="cl-process__media" data-reveal="">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(`${ETHICS_BASE}/certificates.jpg`)} alt="" loading="lazy" />
              <div className="cl-process__badge">
                <strong>4</strong>
                <span>Simple steps</span>
              </div>
            </div>
            <ol className="cl-steps">
              {JOIN_STEPS.map((s, k) => (
                <li key={s.t} className="cl-step" data-reveal="" data-delay={k * 100}>
                  <span className="cl-step__icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">{s.i}</svg>
                  </span>
                  <div>
                    <p className="cl-step__no">STEP 0{k + 1}</p>
                    <h3>{s.t}</h3>
                    <p>{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Membership */}
      <section className="cl-section cl-pricing" id="membership">
        <div className="cl-container">
          <div className="cl-head cl-head--center" data-reveal="">
            <Tag>Membership</Tag>
            <h2>Join Ethiopia&apos;s Digital Industry Network</h2>
            <p>Membership is renewed every year. Choose the plan that fits you.</p>
          </div>
          <div className="cl-plans">
            <div className="cl-plan cl-plan--intro" data-reveal="">
              <h3>Which Membership Fits You?</h3>
              <p>Students and individuals join on their own. Companies join as one member with one vote.</p>
              <span className="cl-plan__circles" aria-hidden="true" />
            </div>
            {PLANS.map((p, k) => (
              <div className="cl-plan" key={p.t} data-reveal="" data-delay={(k + 1) * 90}>
                <h3>{p.t}</h3>
                <p className="cl-plan__price"><strong>{p.price}</strong><span>Birr / year</span></p>
                <p className="cl-plan__who">{p.who}</p>
                <p className="cl-plan__inc">Includes:</p>
                <ul>
                  {p.items.map((c, i) => (
                    <li key={i}>
                      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m2 8.5 3.5 3.5L14 4" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
                      {c}
                    </li>
                  ))}
                </ul>
                <Link className="cl-btn cl-btn--block" href={`/join?plan=${p.t.toLowerCase()}`}>Join Online</Link>
              </div>
            ))}
          </div>
          <p className="cl-plans__bar" data-reveal="">
            Want to partner with DTEA instead? <Link href="/contact">Talk to us</Link>
          </p>
        </div>
      </section>

      {/* Events */}
      <section className="cl-section cl-hubs-section" id="events">
        <div className="cl-hubs-wrap" data-reveal="">
          <div className="cl-hubs-wrap__head">
            <Tag light>Recent Events</Tag>
          </div>
          <QuoteSlider slides={EVENTS} />
        </div>
      </section>

      {/* Member directory */}
      <section className="cl-section cl-team" id="members">
        <div className="cl-container">
          <div className="cl-head cl-head--center" data-reveal="">
            <Tag>Member Directory</Tag>
            <h2>The Companies Building Digital Ethiopia</h2>
          </div>
          <CardRow label="Member companies">
            {MEMBERS.map((m, k) => (
              <article className="cl-member" key={k} role="listitem" data-reveal="" data-delay={k * 80}>
                <div className="cl-member__photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(m.img)} alt="" loading="lazy" />
                  <ul className="cl-member__chips">
                    {m.chips.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </div>
                <div className="cl-member__foot">
                  <div>
                    <h3>{m.name}</h3>
                    <p>{m.text}</p>
                  </div>
                  <span>Member</span>
                </div>
              </article>
            ))}
          </CardRow>
          <div className="cl-center" data-reveal="">
            <Link className="cl-btn" href="/members">Search All Members <span className="cl-btn__dot" /></Link>
          </div>
        </div>
      </section>

      <ContactBlock />

      {/* Policy & research library */}
      <section className="cl-section cl-articles" id="library">
        <div className="cl-container cl-articles__grid">
          <div className="cl-articles__side" data-reveal="">
            <Tag>Library</Tag>
          </div>
          <div>
            <div className="cl-articles__head" data-reveal="">
              <h2>Policy Positions, Research And Digital Law</h2>
              <Link className="cl-btn cl-btn--soft" href="/library">Open The Library <span className="cl-btn__dot" /></Link>
            </div>
            {LIBRARY.map((a, k) => (
              <div key={k} data-reveal="" data-delay={k * 80}>
                <Link className="cl-article" href={a.href}>
                  <div className="cl-article__body">
                    <p className="cl-article__meta"><span className="cl-pill">{a.tag}</span>{a.meta}</p>
                    <h3>{a.t}</h3>
                    <span className="cl-readmore">Read More
                      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
                    </span>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(a.img)} alt="" loading="lazy" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
