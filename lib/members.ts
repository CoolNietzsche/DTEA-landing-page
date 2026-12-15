// Member directory. These are SAMPLE entries that show how the directory works until DTEA shares
// its member list. Replace them with real members (name, sector, city, one line, logo, website).
// When the database is added, members fill in their own profile from the members' portal.
export type MemberType = "Company" | "Professional" | "Student";

export interface Member {
  id: string;
  name: string;
  type: MemberType;
  sector: string;
  city: string;
  about: string;
  website?: string;
  logo?: string;
  since: number;
  sample?: boolean;
}

export const SECTORS = [
  "Fintech",
  "Software & IT Services",
  "Telecom",
  "E-commerce",
  "Data & AI",
  "Cybersecurity",
  "EdTech",
  "HealthTech",
  "Consulting",
] as const;

const sample = (n: number, sector: string, city: string, since: number, type: MemberType = "Company"): Member => ({
  id: `sample-${n}`,
  name: `[Member company ${n}]`,
  type,
  sector,
  city,
  about: "[One line on what this member does]",
  since,
  sample: true,
});

export const MEMBERS: Member[] = [
  sample(1, "Fintech", "Addis Ababa", 2021),
  sample(2, "Software & IT Services", "Addis Ababa", 2021),
  sample(3, "Telecom", "Addis Ababa", 2022),
  sample(4, "E-commerce", "Addis Ababa", 2022),
  sample(5, "Data & AI", "Addis Ababa", 2023),
  sample(6, "Cybersecurity", "Addis Ababa", 2023),
  sample(7, "EdTech", "Hawassa", 2024),
  sample(8, "HealthTech", "Addis Ababa", 2024),
  sample(9, "Consulting", "Bahir Dar", 2025),
  sample(10, "Fintech", "Addis Ababa", 2025),
  sample(11, "Software & IT Services", "Adama", 2025),
  sample(12, "E-commerce", "Addis Ababa", 2026),
];

export const PLANS = [
  { id: "student", name: "Student", price: 500, who: "For students starting out in the digital economy." },
  { id: "professional", name: "Professional", price: 2000, who: "For individuals working in tech and digital." },
  { id: "company", name: "Company", price: 10000, who: "For companies in Ethiopia's digital economy." },
] as const;
export type PlanId = (typeof PLANS)[number]["id"];
