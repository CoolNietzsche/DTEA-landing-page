import type { Metadata } from "next";
import PortalDemo from "@/components/site/PortalDemo";
import PageBanner from "@/components/site/PageBanner";

export const metadata: Metadata = { title: "Members' Area (Preview) | DTEA", robots: { index: false, follow: false } };

export default function PortalDemoPage() {
  return (
    <>
    <PageBanner title="Members' Area" crumb="Members' Area" image="/img/hero/hero-5-ethics-certificates.jpg" />
    <section className="cl-section cl-portal-section">
      <div className="cl-container">
        <PortalDemo />
      </div>
    </section>
    </>
  );
}
