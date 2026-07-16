import type { Metadata } from "next";
import { Bebas_Neue, Work_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: "400",
});

const workSans = Work_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  weight: "500",
});

export const metadata: Metadata = {
  title: "Sydney Concrete Armour — Epoxy Flooring, Concrete Grinding & Repairs",
  description:
    "We grind back tired concrete, repair the cracks underneath, and finish it with a sprayed epoxy or colour-sealed topcoat built to take the traffic — driveways, garages, warehouses and showrooms across Sydney & NSW.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-AU"
      className={`${bebasNeue.variable} ${workSans.variable} ${ibmPlexMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
