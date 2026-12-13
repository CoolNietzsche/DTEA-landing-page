import type { Metadata } from "next";
import Link from "next/link";
import { asset } from "@/lib/asset-path";
import PageBanner from "@/components/site/PageBanner";
import Tag from "@/components/site/Tag";
import CtaBand from "@/components/site/CtaBand";
import { TEAM } from "@/lib/team";

export const metadata: Metadata = { title: "Leadership & Team | DTEA" };

const initials = (name: string) =>
  name.replace(/\[.*?\]/g, "").split(" ").filter(Boolean).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

export default function TeamPage() {
  return (
    <>
      <PageBanner title="Leadership & Team" crumb="Team" image="/img/gallery/ppd/ppd-25.jpg" />

      <section className="cl-section cl-glow">
        <div className="cl-container">
          <div className="cl-head cl-head--center" data-reveal="">
            <Tag>Executive Board</Tag>
            <h2>The People Who Lead DTEA</h2>
            <p>The Executive Board is elected by the General Assembly, which meets at least once a year. Every member has one vote.</p>
          </div>
          <div className="cl-team-grid">
            {TEAM.map((p, k) => (
              <article className="cl-person" key={p.name} data-reveal="" data-delay={k * 90}>
                <div className="cl-person__photo">
                  {p.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={asset(p.photo)} alt={`${p.name}, ${p.role} of DTEA`} loading="lazy" style={{ objectPosition: p.focus ?? "center" }} />
                  ) : (
                    <span className="cl-person__initials" aria-hidden="true">{initials(p.name)}</span>
                  )}
                </div>
                <span className="cl-person__role">{p.role}</span>
                <h3>{p.name}</h3>
                <p>{p.bio}</p>
              </article>
            ))}
          </div>
          <p className="cl-team-note" data-reveal="">The full Executive Board list is coming soon. <Link href="/about">Read about DTEA</Link>.</p>
        </div>
      </section>

      <CtaBand
        tag="Get Involved"
        title="Help Shape Ethiopia's Digital Economy"
        text="Members vote at the General Assembly, which elects the Executive Board."
        primary={{ label: "Become A Member", href: "/#membership" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
