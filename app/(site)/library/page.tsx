import type { Metadata } from "next";
import PageBanner from "@/components/site/PageBanner";
import Tag from "@/components/site/Tag";
import LibraryBrowser from "@/components/site/LibraryBrowser";
import CtaBand from "@/components/site/CtaBand";
import { LIBRARY } from "@/lib/library";

export const metadata: Metadata = { title: "Policy & Research Library | DTEA" };

export default function LibraryPage() {
  return (
    <>
      <PageBanner title="Policy & Research Library" crumb="Library" image="/img/gallery/ppd/ppd-14.jpg" />
      <section className="cl-section cl-glow">
        <div className="cl-container">
          <div className="cl-head cl-head--center" data-reveal="">
            <Tag>Library</Tag>
            <h2>Laws, Positions And Research On Ethiopia&apos;s Digital Economy</h2>
            <p>DTEA publications and toolkits, and the Ethiopian laws our members work with every day, each with a short summary and a link to the source.</p>
          </div>
          <LibraryBrowser items={LIBRARY} />
        </div>
      </section>
      <CtaBand
        tag="Contribute"
        title="Have Research Or A Position To Share?"
        text="Members can propose papers, surveys and policy positions for DTEA to publish."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "Become A Member", href: "/join" }}
      />
    </>
  );
}
