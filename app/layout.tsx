import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alrefae Aditya Nugraha — Visual Designer & DKV Creative",
  description:
    "Portfolio of Alrefae Aditya Nugraha — a visual designer specializing in branding, illustration, typography, and creative direction. Crafting bold visual identities with editorial precision.",
  keywords: [
    "portfolio",
    "visual designer",
    "DKV",
    "branding",
    "illustration",
    "typography",
    "graphic design",
    "Alrefae Aditya Nugraha",
  ],
  openGraph: {
    title: "Alrefae Aditya Nugraha — Visual Designer",
    description: "Design is not decoration. It's communication.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-body antialiased">
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
