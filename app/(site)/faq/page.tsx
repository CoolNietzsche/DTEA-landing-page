import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/site/PageBanner";
import Tag from "@/components/site/Tag";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = { title: "Frequently Asked Questions | Company Name" };

// Questions open and close with native <details>, so the page works without JavaScript.
const QUESTIONS: { q: string; a: React.ReactNode }[] = [1, 2, 3, 4, 5, 6].map((k) => ({
  q: `Question number ${k} that people often ask?`,
  a: <>A short, direct answer. Link to a page when it helps, for example <Link href="/contact">contact us</Link>.</>,
}));

export default function FaqPage() {
  return (
    <>
      <PageBanner title="Frequently Asked Questions" crumb="FAQ" image="/img/banner.jpg" />

      <section className="cl-section">
        <div className="cl-container cl-faq">
          <aside className="cl-faq__side" data-reveal="">
            <Tag>FAQ</Tag>
            <h2>Everything You Need To Know</h2>
            <p>One sentence that introduces the questions.</p>
            <div className="cl-faq__help">
              <h3>Need More Help?</h3>
              <p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
              <p><a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>{CONTACT.phone}</a></p>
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
