import type { Metadata } from "next";
import PageBanner from "@/components/site/PageBanner";
import Tag from "@/components/site/Tag";
import CtaBand from "@/components/site/CtaBand";
import GalleryGrid from "@/components/site/GalleryGrid";
import { ALBUMS } from "@/lib/gallery";

export const metadata: Metadata = { title: "Gallery | DTEA" };

export default function GalleryPage() {
  const total = ALBUMS.reduce((n, a) => n + a.photos.length, 0);
  return (
    <>
      <PageBanner title="Gallery" image="/img/gallery/ppd/ppd-24.jpg" />

      <section className="cl-section">
        <div className="cl-container">
          <div className="cl-head cl-head--center" data-reveal="">
            <Tag>Photo Albums</Tag>
            <h2>DTEA At Work</h2>
            <p>{total} photos from our dialogues, bootcamps and launches. Select a photo to see it full size.</p>
          </div>
          <GalleryGrid albums={ALBUMS} />
        </div>
      </section>

      <CtaBand
        tag="Join Us"
        title="Be Part Of The Next Event"
        text="Members are the first to hear about DTEA dialogues, trainings and programs."
        primary={{ label: "Become A Member", href: "/#membership" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
