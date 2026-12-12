import type { Metadata } from "next";

// While this site is a preview (for example on Vercel), search engines are told not to index it,
// so it never competes with the live dtea.et. Set NEXT_PUBLIC_SITE_LIVE=true when it replaces dtea.et.
const LIVE = process.env.NEXT_PUBLIC_SITE_LIVE === "true";

export const metadata: Metadata = {
  title: "DTEA | Digital Transformation Ethiopia Association",
  description: "Enabling Digital Ethiopia. DTEA connects the companies, professionals and students of Ethiopia's digital economy and represents them with government.",
  robots: LIVE ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
