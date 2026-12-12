import Link from "next/link";
import Tag from "./Tag";
import { Sparkle } from "./Marquee";

interface CtaLink { label: string; href: string; external?: boolean }

// Dark closing band that points to the next useful step.
export default function CtaBand({ tag, title, text, primary, secondary }: { tag: string; title: string; text: string; primary: CtaLink; secondary?: CtaLink }) {
  const button = (l: CtaLink, soft: boolean) => {
    const cls = `cl-btn${soft ? " cl-btn--ghost" : ""}`;
    const inner = <>{l.label} <span className="cl-btn__dot" /></>;
    return l.external ? <a className={cls} href={l.href}>{inner}</a> : <Link className={cls} href={l.href}>{inner}</Link>;
  };
  return (
    <section className="cl-cta-section">
      <div className="cl-cta" data-reveal="">
        <span className="cl-cta__star" aria-hidden="true"><Sparkle /></span>
        <div className="cl-cta__body">
          <Tag>{tag}</Tag>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cl-cta__actions">
          {button(primary, false)}
          {secondary && button(secondary, true)}
        </div>
      </div>
    </section>
  );
}
