import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LASHED | Luxury Lash & Brow Atelier",
  description:
    "Bespoke lash extensions, lash lifts, brow sculpting, and microblading for the detail-obsessed.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
