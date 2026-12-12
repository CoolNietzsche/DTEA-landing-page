// Everything DTEA-specific that appears on every page: name, logos, menu, contact details.
// Change this file first when details change.
export interface SiteLink { label: string; href: string; external?: boolean }
export interface SiteMenuItem { label: string; href?: string; children?: SiteLink[] }

export const SITE = {
  name: "DTEA",
  fullName: "Digital Transformation Ethiopia Association",
  nameAm: "ዲጂታል ኢትዮጵያ",
  tagline: "Enabling Digital Ethiopia. The voice of the country's digital industry.",
  logoLight: "/img/logo-light.png", // used on the dark hero
  logoDark: "/img/logo-dark.png", // used on white backgrounds
};

// Pages not built yet point to their section on the home page for now.
export const MENU: SiteMenuItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    children: [
      { label: "About DTEA", href: "/about" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    label: "Programs",
    children: [
      { label: "Digital Ethiopia Award", href: "/#programs" },
      { label: "Youth Digital Skill UP", href: "/#programs" },
      { label: "Ethics Desk", href: "https://dtea.et/ethicsdesk", external: true },
      { label: "Rural Connectivity", href: "/#engagement" },
    ],
  },
  { label: "Library", href: "/#library" },
  { label: "Events", href: "/#events" },
  {
    label: "Members",
    children: [
      { label: "Member Directory", href: "/#members" },
      { label: "Become A Member", href: "/#membership" },
      { label: "Member Login", href: "/#membership" },
    ],
  },
];

export const CONTACT = {
  email: "info@dtea.et",
  phone: "[DTEA phone number]",
  address: "[Street address], Addis Ababa, Ethiopia",
  mapUrl: "https://maps.google.com/?q=Addis+Ababa",
  hours: "[Office hours]",
};

// Call-to-action in the side panel and mobile menu.
export const PRIMARY_ACTION: SiteLink = { label: "Become A Member", href: "/#membership" };
