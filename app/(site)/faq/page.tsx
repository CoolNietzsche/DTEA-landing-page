import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/site/PageBanner";
import Tag from "@/components/site/Tag";
import { CONTACT, SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Frequently Asked Questions | DTEA" };

// Questions open and close with native <details>, so the page works without JavaScript.
const QUESTIONS: { q: string; a: React.ReactNode }[] = [
  {
    q: "What is DTEA?",
    a: <>The {SITE.fullName} is a non-profit association founded in {SITE.founded}. It is the network and the voice of Ethiopia&apos;s digital economy and its entrepreneurs, and a bridge between private industry and government. <Link href="/about">More about DTEA</Link>.</>,
  },
  {
    q: "Who can become a member?",
    a: <>Students, professionals and companies working in or with Ethiopia&apos;s digital economy. There are three plans: Student (500 Birr a year), Professional (2,000 Birr a year) and Company (10,000 Birr a year). <Link href="/#membership">Compare the plans</Link>.</>,
  },
  {
    q: "What do members get?",
    a: <>Industry networking, free invitations to events, a part in DTEA projects and the annual program, exposure to global companies, and early insight into new rules and regulations. Students get courses and training; companies also get sponsoring and speaking opportunities.</>,
  },
  {
    q: "How do I pay the membership contribution?",
    a: <>Online payment is coming to this site. Until then, register and pay the annual contribution to {CONTACT.bank.name} account {CONTACT.bank.account}, in the name of {CONTACT.bank.holder}, then email your receipt to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</>,
  },
  {
    q: "How is DTEA governed?",
    a: <>On a one member, one vote basis. The General Assembly meets at least once a year and elects the Executive Board, which sets priorities and policy positions. The current president is {SITE.president}.</>,
  },
  {
    q: "Does DTEA work with the government?",
    a: <>Yes. DTEA takes part in preparing and amending digital rules and regulations, works with the Ministry of Innovation and Technology, and runs public-private dialogues, such as the 2026 dialogue on personal data protection.</>,
  },
  {
    q: "What is the Ethics Desk?",
    a: <>A free library of business ethics templates, guides and videos for SMEs and startups, built with CIPE after the Ethics First bootcamp. <a href="https://dtea.et/ethicsdesk" target="_blank" rel="noopener noreferrer">Open the Ethics Desk</a>.</>,
  },
  {
    q: "How can my organisation partner with DTEA?",
    a: <>DTEA works with local and international partners on training, dialogues and research. Write to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> with a short note on what you have in mind.</>,
  },
];

export default function FaqPage() {
  return (
    <>
      <PageBanner title="Frequently Asked Questions" crumb="FAQ" image="/img/gallery/ppd/ppd-24.jpg" />

      <section className="cl-section">
        <div className="cl-container cl-faq">
          <aside className="cl-faq__side" data-reveal="">
            <Tag>FAQ</Tag>
            <h2>Everything You Need To Know</h2>
            <p>About DTEA, membership and how to work with us.</p>
            <div className="cl-faq__help">
              <h3>Need More Help?</h3>
              <p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
              <p><a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">DTEA on LinkedIn</a></p>
              <Link className="cl-btn" href="/contact">Contact Us <span className="cl-btn__dot" /></Link>
            </div>
          </aside>
          <div className="cl-faq__list">
            {QUESTIONS.map((x, k) => (
              <details className="cl-faq__item" key={x.q} open={k === 0} data-reveal="" data-delay={Math.min(k, 5) * 60}>
                <summary>
                  <span className="cl-faq__no">{String(k + 1).padStart(2, "0")}</span>
                  <span className="cl-faq__q">{x.q}</span>
                  <span className="cl-faq__icon" aria-hidden="true" />
                </summary>
                <div className="cl-faq__a"><p>{x.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
