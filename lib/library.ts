// Policy and research library. Each item links to its official source or to DTEA's own file.
// Summaries are DTEA's own short descriptions. When the admin panel is added, these move to the database.
export type DocType = "DTEA Publication" | "Position Paper" | "Research" | "Law" | "Toolkit";
export type Topic = "Data Protection" | "Digital Payments" | "E-commerce" | "Startups" | "Business Ethics" | "About DTEA";

export interface LibraryItem {
  id: string;
  title: string;
  type: DocType;
  topics: Topic[];
  date: string; // as shown
  sort: string; // ISO-like, newest first
  summary: string;
  source: string; // who published it
  href: string;
  external: boolean;
  placeholder?: boolean; // shown until DTEA uploads the document
}

export const LIBRARY: LibraryItem[] = [
  {
    id: "ethics-desk",
    title: "Ethics Desk: business ethics templates and guides for SMEs and startups",
    type: "Toolkit",
    topics: ["Business Ethics", "Startups"],
    date: "September 2026",
    sort: "2026-09",
    summary: "Codes of conduct, conflict of interest and speak-up templates, guides and videos from the Ethics First bootcamp with CIPE. Free to use.",
    source: "DTEA and CIPE",
    href: "https://dtea.et/ethicsdesk",
    external: true,
  },
  {
    id: "ppd-summary-2026",
    title: "Personal data protection: from policy to practice. Dialogue summary",
    type: "Position Paper",
    topics: ["Data Protection"],
    date: "[Publication date]",
    sort: "2026-10",
    summary: "Key points and recommendations from DTEA's 2026 public-private dialogue on putting the data protection law into practice. [To be published]",
    source: "DTEA",
    href: "/events/personal-data-protection-dialogue-2026",
    external: false,
    placeholder: true,
  },
  {
    id: "dtea-profile",
    title: "DTEA Association Profile",
    type: "DTEA Publication",
    topics: ["About DTEA"],
    date: "September 2025",
    sort: "2025-09",
    summary: "DTEA's vision, mission and values, history, key initiatives and impact. PDF, 12 MB.",
    source: "DTEA",
    href: "https://dtea.et/download/dtea-association-profile/",
    external: true,
  },
  {
    id: "startup-proclamation",
    title: "Startup Proclamation No. 1396/2025",
    type: "Law",
    topics: ["Startups"],
    date: "2025",
    sort: "2025-07",
    summary: "Ethiopia's first legal framework for startups and ecosystem builders, approved by Parliament in July 2025.",
    source: "Federal Negarit Gazette",
    href: "https://www.ena.et/web/eng/w/eng_6974548",
    external: true,
  },
  {
    id: "pdpp-1321",
    title: "Personal Data Protection Proclamation No. 1321/2024",
    type: "Law",
    topics: ["Data Protection"],
    date: "July 2024",
    sort: "2024-07",
    summary: "Ethiopia's first comprehensive data protection law. Adopted on 4 April 2024 and in force since 24 July 2024, enforced by the Ethiopian Communications Authority.",
    source: "Federal Negarit Gazette",
    href: "https://digitalpolicyalert.org/event/24931-implemented-personal-data-protection-proclamation-proclamation-no-13212024-including-data-protection-regulation",
    external: true,
  },
  {
    id: "nps-1282",
    title: "National Payment System (Amendment) Proclamation No. 1282/2023",
    type: "Law",
    topics: ["Digital Payments"],
    date: "February 2023",
    sort: "2023-02",
    summary: "Amends the National Payment System Proclamation No. 718/2011 and opens digital payment services to foreign investment.",
    source: "National Bank of Ethiopia",
    href: "https://nbe.gov.et/files/national-payment-systemamendment-proclamation-no-1282-2023/",
    external: true,
  },
  {
    id: "etp-1205",
    title: "Electronic Transaction Proclamation No. 1205/2020",
    type: "Law",
    topics: ["E-commerce"],
    date: "2020",
    sort: "2020-04",
    summary: "The legal basis for electronic transactions in Ethiopia, including rules on handling personal information on e-commerce platforms.",
    source: "Federal Negarit Gazette",
    href: "https://digitalfinance.shega.co/resource/policy-and-regulations/policy-and-regulation-7",
    external: true,
  },
];

export const DOC_TYPES: DocType[] = ["DTEA Publication", "Position Paper", "Research", "Law", "Toolkit"];
export const TOPICS: Topic[] = ["Data Protection", "Digital Payments", "E-commerce", "Startups", "Business Ethics", "About DTEA"];
