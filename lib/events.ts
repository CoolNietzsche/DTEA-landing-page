// DTEA events. Past events are real (sources: DTEA LinkedIn, dtea.et, the Ethics Desk, Shega, Addis Fortune).
// When the admin panel is added these records move to the database; the pages read the same shape.
import { ETHICS_BASE } from "./gallery";

export type EventStatus = "upcoming" | "past";
export interface DteaEvent {
  slug: string;
  title: string;
  type: "Dialogue" | "Bootcamp" | "Program" | "Launch" | "Training";
  status: EventStatus;
  sort: string; // ISO-like key used for ordering, newest first
  date: string; // as shown to visitors
  place: string;
  format: "In person" | "Online" | "In person and online";
  partner?: string;
  cover?: string; // no photo yet: a branded tile is shown
  summary: string;
  body: string[];
  highlights?: string[];
  album?: string; // id of a gallery album
  link?: { label: string; href: string };
}

export const EVENTS: DteaEvent[] = [
  {
    slug: "personal-data-protection-dialogue-2026",
    title: "Public-Private Dialogue On Personal Data Protection",
    type: "Dialogue",
    status: "past",
    sort: "2026-09-2",
    date: "September 2026",
    place: "Capital Hotel, Addis Ababa",
    format: "In person",
    partner: "With the support of CIPE",
    cover: "/img/gallery/ppd/ppd-24.jpg",
    summary: "\"From Policy to Practice\": public and private sector stakeholders together to advance responsible personal data protection in Ethiopia.",
    body: [
      "Ethiopia's Personal Data Protection Proclamation No. 1321/2024 came into force in July 2024. Two years on, the question for companies and public bodies is how to put it into practice.",
      "DTEA brought regulators, public institutions and private companies into one room at the Capital Hotel to discuss exactly that, with the support of the Center for International Private Enterprise (CIPE). The panel was moderated by Dr. Fekade Getahun, and the dialogue closed with a session on next steps.",
    ],
    highlights: [
      "Panel discussion moderated by Dr. Fekade Getahun",
      "Public and private sector speakers on one stage",
      "Closing session on moving from policy to practice",
    ],
    album: "data-protection",
    link: { label: "Read the law in our library", href: "/library?type=Law" },
  },
  {
    slug: "ethics-first-bootcamp-2026",
    title: "Ethics First: Digital Business Ethics Bootcamp",
    type: "Bootcamp",
    status: "past",
    sort: "2026-09-1",
    date: "September 2026",
    place: "Addis Ababa",
    format: "In person",
    partner: "With CIPE",
    cover: `${ETHICS_BASE}/batch.jpg`,
    summary: "A business ethics bootcamp for SMEs and startups. Its templates, guides and videos live on in the Ethics Desk.",
    body: [
      "Ethics First brought participants from Ethiopian SMEs and startups together for hands-on training on business ethics: codes of conduct, conflicts of interest, integrity risks and how to speak up.",
      "Participants worked through case studies in groups and received certificates of completion. The materials became the Ethics Desk, a free online library for any Ethiopian business.",
    ],
    highlights: [
      "Group work on real case studies",
      "Certificates of completion for participants",
      "Followed by the free Ethics Desk library",
    ],
    album: "ethics-first",
    link: { label: "Open the Ethics Desk", href: "https://dtea.et/ethicsdesk" },
  },
  {
    slug: "ethiopia-netpreneur-program-2025",
    title: "Ethiopia Netpreneur Program",
    type: "Program",
    status: "past",
    sort: "2025-06",
    date: "2025",
    place: "Addis Ababa",
    format: "In person and online",
    partner: "With the Ministry of Innovation and Technology and Alibaba Group",
    summary: "E-commerce and digital business training for Ethiopian founders. Top performers join an immersion training at Alibaba's headquarters in Hangzhou.",
    body: [
      "The Ethiopia Netpreneur Program builds on the Global Digital Talent Academy and gives Ethiopian entrepreneurs training in e-commerce and digital business from Alibaba's experience.",
      "It was launched with the Ministry of Innovation and Technology and Alibaba Group. Top-performing participants go on to an immersion training in Hangzhou, China.",
    ],
  },
  {
    slug: "global-digital-talent-academy-launch-2024",
    title: "Global Digital Talent Academy Launch",
    type: "Launch",
    status: "past",
    sort: "2024-10-29",
    date: "29 October 2024",
    place: "Addis Ababa",
    format: "In person",
    partner: "With Alibaba Global Initiatives",
    cover: "/img/gallery/gdta-launch.jpg",
    summary: "DTEA and Alibaba Global Initiatives opened a training centre in Addis Ababa to give Ethiopian entrepreneurs digital business skills.",
    body: [
      "DTEA and Alibaba Global Initiatives launched the Global Digital Talent Academy in Addis Ababa, aiming to train at least 1,000 entrepreneurs in its first round.",
      "The academy grew out of DTEA's earlier work with Alibaba Global Initiatives and opened the way for the Ethiopia Netpreneur Program.",
    ],
    highlights: ["Target of 1,000 entrepreneurs in the first round", "Run with Alibaba Global Initiatives"],
    album: "digital-talent-academy",
  },
  {
    slug: "alibaba-netpreneur-masterclass-2022",
    title: "Alibaba Netpreneur Online Masterclass",
    type: "Training",
    status: "past",
    sort: "2022-10-09",
    date: "9 October to 12 November 2022",
    place: "Online",
    format: "Online",
    partner: "With Alibaba Global Initiatives",
    summary: "A four-week online masterclass for Ethiopian entrepreneurs, led by business leaders from Alibaba and China.",
    body: [
      "Entrepreneurs and business owners who want to use digital technology to grow their businesses joined a four-week online masterclass powered by Alibaba Global Initiatives.",
      "Participants who completed the program received certificates from Alibaba Global Initiatives.",
    ],
  },
];

export const upcomingEvents = () => EVENTS.filter((e) => e.status === "upcoming").sort((a, b) => a.sort.localeCompare(b.sort));
export const pastEvents = () => EVENTS.filter((e) => e.status === "past").sort((a, b) => b.sort.localeCompare(a.sort));
export const findEvent = (slug: string) => EVENTS.find((e) => e.slug === slug);
