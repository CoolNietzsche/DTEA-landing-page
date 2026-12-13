import { ETHICS_BASE } from "./gallery";

// DTEA Executive Board, as given by DTEA. Photos are from the Ethics First bootcamp with CIPE.
// Add the remaining members here when the full list arrives. A member without a photo shows initials.
export interface Person { name: string; role: string; photo?: string; focus?: string; bio: string }

export const TEAM: Person[] = [
  {
    name: "Bahru Zeinu",
    role: "President",
    photo: `${ETHICS_BASE}/baheru-zeyenu.jpg`,
    focus: "center 20%",
    bio: "Leads DTEA's work with government and partners, including the Ethiopia Netpreneur Program and the 2026 programs with CIPE.",
  },
  {
    name: "Yesunew Hailu",
    role: "Secretary",
    photo: `${ETHICS_BASE}/yesunew-hailu.jpg`,
    focus: "center 25%",
    bio: "Secretary of the Executive Board. [Short description of responsibilities]",
  },
  {
    name: "Hailu Bogale",
    role: "Executive Board",
    photo: `${ETHICS_BASE}/hailu-kassaye.jpg`,
    focus: "center 25%",
    bio: "Member of the Executive Board. [Short description of responsibilities]",
  },
  {
    name: "Yonas [Surname]",
    role: "Executive Board",
    bio: "Member of the Executive Board. [Short description of responsibilities]",
  },
];
