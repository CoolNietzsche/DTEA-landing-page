// Everything DTEA-specific that appears on every page: name, logos, menu, contact details.
// Facts come from DTEA's LinkedIn page, dtea.et and the Ethics Desk. Change this file first when details change.
export interface SiteLink { label: string; href: string; external?: boolean }
export interface SiteMenuItem { label: string; href?: string; children?: SiteLink[] }

export const SITE = {
  name: "DTEA",
  fullName: "Digital Transformation Ethiopia Association",
  nameAm: "ዲጂታል ኢትዮጵያ",
  tagline: "Enabling Digital Ethiopia. A non-profit association and the voice of the country's digital industry, founded in 2021.",
  founded: 2021,
  president: "Bahru Zeinu",
  vision: "DTEA envisions a digitally transformed Ethiopia, enhancing lives, empowering businesses, and fostering inclusive growth.",
  mission: "DTEA catalyzes Ethiopia's digital economy transition, providing access, fostering innovation, and empowering individuals and businesses for sustainable development.",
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
      { label: "Leadership & Team", href: "/team" },
      { label: "Partners", href: "/about#partners" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    label: "Programs",
    children: [
      { label: "Global Digital Talent Academy", href: "/#programs" },
      { label: "Public-Private Dialogues", href: "/#programs" },
      { label: "Ethics Desk", href: "https://dtea.et/ethicsdesk", external: true },
      { label: "Events", href: "/#events" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Library", href: "/#library" },
  {
    label: "Members",
    children: [
      { label: "Member Directory", href: "/#members" },
      { label: "Become A Member", href: "/#membership" },
      { label: "Membership FAQ", href: "/faq" },
    ],
  },
];

export const CONTACT = {
  email: "info@dtea.et",
  phone: "[DTEA phone number]",
  address: "Addis Ababa, Ethiopia",
  mapUrl: "https://maps.google.com/?q=Addis+Ababa",
  hours: "[Office hours]",
  linkedin: "https://www.linkedin.com/company/dteaethiopia/",
  // Published on dtea.et for annual membership contributions until online payment is live.
  bank: { name: "Commercial Bank of Ethiopia (CBE)", account: "1000449168902", holder: "Digital Transformation Ethiopia Association" },
};

// Call-to-action in the side panel and mobile menu.
export const PRIMARY_ACTION: SiteLink = { label: "Become A Member", href: "/#membership" };
