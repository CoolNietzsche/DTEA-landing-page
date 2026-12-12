"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

// Page motion for the public pages: smooth scrolling (Lenis), sections that fade up as they come into view
// ([data-reveal], optional data-delay in ms) and numbers that count up once ([data-count]).
// Everything stays visible and still for people who ask their system for reduced motion.
export default function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth scrolling lives for the whole visit.
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) root.classList.add("cl-reduce");

    let raf = 0;
    if (!reduce) {
      const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenisRef.current = lenis;
      const loop = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }

    // In-page links (#section) glide to their target and stop below the fixed header.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest?.("a[href^='#']") as HTMLAnchorElement | null;
      const lenis = lenisRef.current;
      if (!link || !lenis) return;
      const id = decodeURIComponent(link.getAttribute("href")!.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      // Offsets, not getBoundingClientRect: a section that has not faded in yet is still shifted down.
      let top = -120;
      for (let el: HTMLElement | null = target; el; el = el.offsetParent as HTMLElement | null) top += el.offsetTop;
      lenis.scrollTo(Math.max(0, top));
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
      lenisRef.current?.destroy();
      lenisRef.current = null;
      root.classList.remove("cl-reduce");
    };
  }, []);

  // Reveal and count-up are set up again on every page, because the layout (and this component) stays
  // mounted when moving between the public pages.
  useEffect(() => {
    if (!window.location.hash) lenisRef.current?.scrollTo(0, { immediate: true });
    const reduce = document.documentElement.classList.contains("cl-reduce");

    const countUp = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      if (!Number.isFinite(target)) return;
      if (reduce) { el.textContent = target.toLocaleString("en-US"); return; }
      const start = performance.now();
      const dur = 1600;
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString("en-US");
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          if (el.dataset.count !== undefined) countUp(el);
          else {
            const delay = Number(el.dataset.delay ?? 0);
            el.style.transitionDelay = `${delay}ms`;
            el.classList.add("is-in");
          }
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in), [data-count]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
