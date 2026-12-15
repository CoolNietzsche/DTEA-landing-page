import type { Metadata } from "next";
import PageBanner from "@/components/site/PageBanner";
import Tag from "@/components/site/Tag";
import JoinFlow from "@/components/site/JoinFlow";

export const metadata: Metadata = { title: "Become A Member | DTEA" };

export default function JoinPage() {
  return (
    <>
      <PageBanner title="Become A Member" crumb="Join" image="/img/hero/hero-3-ppd-group.jpg" />
      <section className="cl-section cl-glow">
        <div className="cl-container">
          <div className="cl-head cl-head--center" data-reveal="">
            <Tag>Join DTEA</Tag>
            <h2>Join Ethiopia&apos;s Digital Industry Network</h2>
            <p>Four short steps. Membership runs for one year and every member has one vote.</p>
          </div>
          <JoinFlow />
        </div>
      </section>
    </>
  );
}
