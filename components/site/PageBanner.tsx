import Link from "next/link";
import { asset } from "@/lib/asset-path";

// Photo banner at the top of every inner page: page title and a breadcrumb back to the home page.
export default function PageBanner({ title, crumb, image }: { title: string; crumb?: string; image: string }) {
  return (
    <section className="cl-banner">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="cl-banner__bg" src={asset(image)} alt="" fetchPriority="high" />
      <div className="cl-banner__shade" aria-hidden="true" />
      <div className="cl-hero__lines" aria-hidden="true" />
      <div className="cl-container cl-banner__inner">
        <h1 className="cl-banner__title cl-load" style={{ animationDelay: "0.15s" }}>{title}</h1>
        <nav className="cl-crumbs cl-load" style={{ animationDelay: "0.3s" }} aria-label="Breadcrumb">
          <Link href="/">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-8.5Z" fill="currentColor" /></svg>
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{crumb ?? title}</span>
        </nav>
      </div>
    </section>
  );
}
