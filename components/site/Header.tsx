"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MENU, CONTACT, SITE, PRIMARY_ACTION, type SiteLink } from "@/lib/site";
import { asset } from "@/lib/asset-path";

function MenuLink({ link, onNavigate }: { link: SiteLink; onNavigate?: () => void }) {
  if (link.external) return <a className="cl-dropdown__link" href={link.href} onClick={onNavigate}>{link.label}</a>;
  return <Link className="cl-dropdown__link" href={link.href} onClick={onNavigate}>{link.label}</Link>;
}

const Chevron = () => (
  <svg className="cl-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default function Header() {
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [panel, setPanel] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const lastY = useRef(0);

  // Header reveal: glass over the hero; past it the header turns white, hides while scrolling down and comes back on scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setStuck(y > 160);
      setHidden(y > 500 && y > lastY.current);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const anyOpen = drawer || panel;
  useEffect(() => {
    document.documentElement.classList.toggle("cl-locked", anyOpen);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setDrawer(false); setPanel(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [anyOpen]);

  // A top-level link that matches the page wins; otherwise the dropdown that holds the page is marked.
  const topMatch = MENU.some((i) => i.href === pathname);
  const isCurrent = (href?: string, children?: SiteLink[]) =>
    href === pathname || (!topMatch && (children ?? []).some((c) => !c.external && c.href === pathname));

  return (
    <>
      <header className={`cl-header${stuck ? " is-stuck" : ""}${hidden && !anyOpen ? " is-hidden" : ""}`}>
        <nav className="cl-header__inner" aria-label="Main navigation">
          <Link href="/" className="cl-brand" aria-label={`${SITE.name} home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="cl-brand__light" src={asset(SITE.logoLight)} alt={SITE.name} width={140} height={51} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="cl-brand__dark" src={asset(SITE.logoDark)} alt="" aria-hidden="true" width={140} height={51} />
          </Link>

          <ul className="cl-menu">
            {MENU.map((item) => (
              <li key={item.label} className={`cl-menu__item${item.children ? " has-children" : ""}${isCurrent(item.href, item.children) ? " is-current" : ""}`}>
                {item.href ? (
                  <Link className="cl-menu__link" href={item.href}>{item.label}</Link>
                ) : (
                  <button type="button" className="cl-menu__link" aria-haspopup="true">
                    {item.label}
                    <Chevron />
                  </button>
                )}
                {item.children && (
                  <ul className="cl-dropdown">
                    {item.children.map((c) => (
                      <li key={c.label}><MenuLink link={c} /></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          <div className="cl-header__tools">
            <button type="button" className="cl-icon-btn cl-icon-btn--grid" aria-label="Contact details" onClick={() => setPanel(true)}>
              <svg viewBox="0 0 28 28" aria-hidden="true">
                <rect x="2" y="2" width="9.5" height="9.5" rx="4.75" fill="none" stroke="currentColor" strokeWidth="2" />
                <rect x="16.5" y="2" width="9.5" height="9.5" rx="4.75" fill="none" stroke="currentColor" strokeWidth="2" />
                <rect x="2" y="16.5" width="9.5" height="9.5" rx="4.75" fill="none" className="cl-accent-stroke" strokeWidth="2" />
                <rect x="16.5" y="16.5" width="9.5" height="9.5" rx="4.75" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
            <button type="button" className="cl-icon-btn cl-icon-btn--toggle" aria-label="Open menu" onClick={() => setDrawer(true)}>
              <svg viewBox="0 0 28 20" aria-hidden="true"><path d="M2 2h24M2 10h24M10 18h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div className={`cl-overlay${drawer ? " is-open" : ""}`} onClick={() => setDrawer(false)} aria-hidden="true" />
      <aside className={`cl-drawer${drawer ? " is-open" : ""}`} aria-label="Main menu" aria-hidden={!drawer}>
        <div className="cl-drawer__head">
          <span>Main Menu</span>
          <button type="button" className="cl-close cl-close--light" aria-label="Close menu" onClick={() => setDrawer(false)}>×</button>
        </div>
        <ul className="cl-drawer__menu">
          {MENU.map((item) => (
            <li key={item.label} className={openSub === item.label ? "is-open" : ""}>
              {item.href ? (
                <Link href={item.href} onClick={() => setDrawer(false)}>{item.label}</Link>
              ) : (
                <button type="button" onClick={() => setOpenSub(openSub === item.label ? null : item.label)} aria-expanded={openSub === item.label}>
                  {item.label}
                  <Chevron />
                </button>
              )}
              {item.children && (
                <ul className="cl-drawer__sub">
                  {item.children.map((c) => (
                    <li key={c.label}><MenuLink link={c} onNavigate={() => setDrawer(false)} /></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="cl-drawer__portals">
          <a href={asset(PRIMARY_ACTION.href)}>{PRIMARY_ACTION.label}</a>
        </div>
      </aside>

      {/* Side panel: short intro and contact details */}
      <div className={`cl-overlay${panel ? " is-open" : ""}`} onClick={() => setPanel(false)} aria-hidden="true" />
      <aside className={`cl-sidepanel${panel ? " is-open" : ""}`} aria-label="Contact details" aria-hidden={!panel}>
        <button type="button" className="cl-close" aria-label="Close" onClick={() => setPanel(false)}>×</button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="cl-sidepanel__logo" src={asset(SITE.logoDark)} alt={SITE.name} width={180} height={66} />
        <p>{SITE.tagline}</p>
        <div className="cl-portal-links">
          <a href={asset(PRIMARY_ACTION.href)}>
            <strong>{PRIMARY_ACTION.label}</strong>
            <span>Student, professional and company plans</span>
          </a>
        </div>
        <h3>Contact Details</h3>
        <ul className="cl-sidepanel__contact">
          <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
          <li><a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">DTEA on LinkedIn</a></li>
          <li>{CONTACT.address}</li>
        </ul>
      </aside>
    </>
  );
}
