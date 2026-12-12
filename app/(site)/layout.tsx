// Fonts are self-hosted (@fontsource), so builds and visitors never depend on Google Fonts.
// Noto Sans Ethiopic covers Amharic text in every role.
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/fira-sans/400.css";
import "@fontsource/fira-sans/500.css";
import "@fontsource/marcellus/400.css";
import "@fontsource/noto-sans-ethiopic/400.css";
import "@fontsource/noto-sans-ethiopic/600.css";
import "./site.css";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SmoothScroll from "@/components/site/SmoothScroll";


const REVEAL_STYLE = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches){var s=document.createElement("style");s.id="cl-reveal";s.textContent=".cl-home [data-reveal]:not(.is-in){opacity:0;transform:translate3d(0,40px,0)}";document.head.appendChild(s)}`;

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="cl-home">
      {/* Hide reveal-on-scroll content before first paint, so it does not flash in and out. Added as a style tag,
          not a class on <html>, so hydration sees the same markup the server sent. */}
      <script dangerouslySetInnerHTML={{ __html: REVEAL_STYLE }} />
      <SmoothScroll />
      <Header />
      <main id="content">{children}</main>
      <Footer />
    </div>
  );
}
