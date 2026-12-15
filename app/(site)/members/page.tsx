import type { Metadata } from "next";
import PageBanner from "@/components/site/PageBanner";
import Tag from "@/components/site/Tag";
import DirectoryBrowser from "@/components/site/DirectoryBrowser";
import CtaBand from "@/components/site/CtaBand";
import { MEMBERS, SECTORS } from "@/lib/members";

export const metadata: Metadata = { title: "Member Directory | DTEA" };

export default function MembersPage() {
  const isSample = MEMBERS.some((m) => m.sample);
  return (
    <>
      <PageBanner title="Member Directory" crumb="Members" image="/img/gallery/ppd/ppd-26.jpg" />
      <section className="cl-section cl-glow">
        <div className="cl-container">
          <div className="cl-head cl-head--center" data-reveal="">
            <Tag>Member Directory</Tag>
            <h2>The Companies Building Digital Ethiopia</h2>
            <p>60+ member companies across fintech, software, telecom, e-commerce and more. Find a partner, a supplier or a peer.</p>
          </div>
          {isSample && (
            <p className="cl-notice" role="note">Preview: the entries below are samples that show how the directory works. DTEA&apos;s member list goes here.</p>
          )}
          <DirectoryBrowser members={MEMBERS} sectors={SECTORS} />
        </div>
      </section>
      <CtaBand
        tag="Get Listed"
        title="Put Your Company In The Directory"
        text="Company membership includes a directory listing, a vote at the General Assembly and speaking opportunities."
        primary={{ label: "Join As A Company", href: "/join?plan=company" }}
        secondary={{ label: "Compare Plans", href: "/join" }}
      />
    </>
  );
}
