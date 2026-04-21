import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chakravyuha 2.0 — CTF Challenge Developer Registration",
  description:
    "Register as a Challenge Developer for Chakravyuha 2.0 CTF. Build challenges in Web Exploitation, Binary Exploitation, Cryptography, Reverse Engineering, OSINT, Digital Forensics, Pwning & more. Earn a certificate!",
  keywords: [
    "Chakravyuha 2.0",
    "CTF",
    "Capture The Flag",
    "Challenge Developer",
    "CSESA",
    "LTCE",
    "Web Exploitation",
    "Binary Exploitation",
    "Cryptography",
    "Reverse Engineering",
    "Digital Forensics",
    "OSINT",
    "Pwning",
    "Operational Technology",
    "Application Security",
    "CTF Certificate",
  ],
  openGraph: {
    title: "Chakravyuha 2.0 — CTF Challenge Developer Registration",
    description:
      "Register as a Challenge Developer for Chakravyuha 2.0 CTF. Build challenges & earn a certificate!",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
