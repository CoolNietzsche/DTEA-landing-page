// Photo albums for the home page photo band and the Gallery page.
//
// Ethics First photos are served from the Ethics Desk on dtea.et for now. To keep copies in this repo
// instead, run `node scripts/localize-photos.mjs` on a machine with internet access, then set
// ETHICS_BASE to "/img/gallery/ethics" and commit the downloaded files.
export const ETHICS_BASE = "https://dtea.et/ethicsdesk/gallery";

export interface Photo { src: string; alt: string; wide?: boolean }
export interface Album {
  id: string;
  title: string;
  date: string;
  place: string;
  partner?: string;
  text: string;
  cover: string;
  photos: Photo[];
}

const e = (name: string, alt: string, wide = false): Photo => ({ src: `${ETHICS_BASE}/${name}.jpg`, alt, wide });

export const ALBUMS: Album[] = [
  {
    id: "data-protection",
    title: "Public-Private Dialogue On Personal Data Protection",
    date: "September 2026",
    place: "Capital Hotel, Addis Ababa",
    partner: "With the support of CIPE",
    text: "\"From Policy to Practice\": a dialogue that brought public and private sector stakeholders together to advance responsible personal data protection in Ethiopia.",
    cover: "/img/gallery/ppd/ppd-24.jpg",
    photos: [
      { src: "/img/gallery/ppd/ppd-24.jpg", alt: "All participants of the dialogue gathered for a group photo in the Capital Hotel hall", wide: true },
      { src: "/img/gallery/ppd/ppd-15.jpg", alt: "The panel discussion on personal data protection, with speakers seated on stage", wide: true },
      { src: "/img/gallery/ppd/ppd-25.jpg", alt: "Seven speakers and organisers standing together in front of the DTEA banner" },
      { src: "/img/gallery/ppd/ppd-23.jpg", alt: "A speaker at the Capital Hotel podium in front of the DTEA banner" },
      { src: "/img/gallery/ppd/ppd-14.jpg", alt: "Panel members on stage in front of the personal data protection slide", wide: true },
      { src: "/img/gallery/ppd/ppd-01.jpg", alt: "The hall filled with participants at round tables", wide: true },
      { src: "/img/gallery/ppd/ppd-19.jpg", alt: "A speaker at the podium in front of the Personal Data Protection: From Policy to Practice banner" },
      { src: "/img/gallery/ppd/ppd-16.jpg", alt: "A participant asking a question from the floor" },
      { src: "/img/gallery/ppd/ppd-26.jpg", alt: "Participants of the dialogue in a group photo, with DTEA banners on both sides", wide: true },
      { src: "/img/gallery/ppd/ppd-07.jpg", alt: "The full panel on stage during the discussion" },
      { src: "/img/gallery/ppd/ppd-21.jpg", alt: "A speaker addressing the dialogue from the podium" },
      { src: "/img/gallery/ppd/ppd-13.jpg", alt: "Participants following the dialogue at round tables", wide: true },
      { src: "/img/gallery/ppd/ppd-11.jpg", alt: "A presenter speaking with a microphone beside the projection screen" },
      { src: "/img/gallery/ppd/ppd-03.jpg", alt: "A speaker at the podium during the dialogue" },
      { src: "/img/gallery/ppd/ppd-10.jpg", alt: "Participants at a table taking notes and working on laptops" },
      { src: "/img/gallery/ppd/ppd-04.jpg", alt: "Panel members seated on stage during the discussion" },
      { src: "/img/gallery/ppd/ppd-06.jpg", alt: "A speaker opening the session at the podium" },
      { src: "/img/gallery/ppd/ppd-09.jpg", alt: "Participants listening to the panel" },
      { src: "/img/gallery/ppd/ppd-20.jpg", alt: "A speaker presenting at the podium" },
      { src: "/img/gallery/ppd/ppd-12.jpg", alt: "Participants at a reserved table following the session" },
      { src: "/img/gallery/ppd/ppd-02.jpg", alt: "A speaker at the podium beside the dialogue banner" },
      { src: "/img/gallery/ppd/ppd-17.jpg", alt: "Participants at a table listening to the discussion" },
      { src: "/img/gallery/ppd/ppd-22.jpg", alt: "A speaker at the podium with the DTEA banner behind him" },
      { src: "/img/gallery/ppd/ppd-05.jpg", alt: "Participants at a table during the session" },
      { src: "/img/gallery/ppd/ppd-18.jpg", alt: "Participants following the discussion at their table" },
      { src: "/img/gallery/ppd/ppd-00.jpg", alt: "A participant listening at his table" },
      { src: "/img/gallery/ppd/ppd-08.jpg", alt: "Participants greeting each other at the dialogue" },
    ],
  },
  {
    id: "ethics-first",
    title: "Ethics First: Digital Business Ethics Bootcamp",
    date: "September 2026",
    place: "Addis Ababa",
    partner: "With CIPE",
    text: "A business ethics bootcamp for Ethiopian SMEs and startups. Its templates, guides and videos live on in the Ethics Desk.",
    cover: `${ETHICS_BASE}/batch.jpg`,
    photos: [
      e("batch", "Participants, trainers and organisers in front of the Digital Business Ethics Bootcamp banner", true),
      e("certificates", "Participants holding their certificates with the trainers and guests", true),
      e("baheru-zeyenu", "Mr. Bahru Zeinu, President of DTEA, speaking to the participants"),
      e("mesay-cipe", "Mr. Hailemelekot Asfaw, CIPE Country Director, addressing the room"),
      e("yesunew-hailu", "Mr. Yesunew Hailu of DTEA speaking with a microphone"),
      e("hailu-kassaye", "Mr. Hailu Kassaye presenting in front of the bootcamp banners"),
      e("haile-melaku", "Mr. Haile Melaku presenting the digital ethics session"),
      e("moment-10", "The training hall with participants and the presenter at the front", true),
      e("moment-01", "A trainer presenting to participants seated at round tables"),
      e("moment-03", "A trainer presenting common integrity risks beside the bootcamp banner"),
      e("moment-04", "Participants working in groups around round tables"),
      e("moment-08", "Participants discussing a case study together at a table"),
      e("moment-11", "A trainer presenting in front of the Digital Business Ethics Bootcamp banners"),
      e("moment-13", "Participants discussing case study materials at a table"),
      e("moment-15", "A trainer speaking to participants with a microphone"),
      e("moment-17", "A participant receiving a certificate with a handshake"),
      e("moment-18", "Participants listening attentively during the session"),
      e("moment-02", "Participants following the session from their tables"),
      e("moment-05", "Participants listening and taking notes at their table"),
      e("moment-06", "Participants seated in the training hall"),
      e("moment-07", "Trainers and organisers talking during a break in the session"),
      e("moment-09", "Participants seated at round tables during the training"),
      e("moment-12", "A videographer filming the session"),
      e("moment-14", "A participant receiving a certificate of completion"),
    ],
  },
  {
    id: "digital-talent-academy",
    title: "Global Digital Talent Academy Launch",
    date: "October 2024",
    place: "Addis Ababa",
    partner: "With Alibaba Global Initiatives",
    text: "DTEA and Alibaba Global Initiatives opened the Global Digital Talent Academy in Addis Ababa to train Ethiopian entrepreneurs in digital business.",
    cover: "/img/gallery/gdta-launch.jpg",
    photos: [
      { src: "/img/gallery/gdta-launch.jpg", alt: "DTEA and Alibaba Global Initiatives teams at the Global Digital Talent Academy launch", wide: true },
    ],
  },
];

// Photos for the scrolling band on the home page, mixed across albums.
export const FEATURED: Photo[] = [
  ALBUMS[0].photos[0],
  ALBUMS[1].photos[0],
  ALBUMS[0].photos[1],
  ALBUMS[2].photos[0],
  ALBUMS[0].photos[3],
  ALBUMS[1].photos[2],
  ALBUMS[0].photos[5],
  ALBUMS[0].photos[7],
  ALBUMS[1].photos[1],
  ALBUMS[0].photos[2],
  ALBUMS[1].photos[7],
  ALBUMS[0].photos[6],
];
