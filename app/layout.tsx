import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DTEA | Digital Transformation Ethiopia Association",
  description: "Enabling Digital Ethiopia. DTEA connects the companies, professionals and students of Ethiopia's digital economy and represents them with government.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
