import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chakravyuha 2.0 — Register | Minecraft CTF Competition",
  description:
    "Register for Chakravyuha 2.0 — Jeopardy-style Capture The Flag competition with ₹10,000 Prize Pool. Minecraft themed. Organized by CSESA (IoT & CSBT) at LTCE in collaboration with PODS Technology Solutions.",
  keywords: [
    "CTF",
    "Capture The Flag",
    "Chakravyuha",
    "Chakravyuha 2.0",
    "CSESA",
    "LTCE",
    "Minecraft CTF",
    "Cybersecurity",
    "Hacking Competition",
    "Jeopardy CTF",
    "CTF Registration",
    "PODS Technology",
    "Lokmanya Tilak College",
    "Mumbai CTF",
    "College CTF India",
  ],
  metadataBase: new URL("https://register.chakravyuha.csesa.live"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Chakravyuha 2.0 — Register | Minecraft CTF",
    description:
      "₹10,000 Prize Pool — Jeopardy-style CTF Competition. Register your team now!",
    url: "https://register.chakravyuha.csesa.live",
    siteName: "Chakravyuha 2.0",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chakravyuha 2.0 — Minecraft CTF Registration",
    description:
      "₹10,000 Prize Pool — Jeopardy-style CTF Competition at LTCE Mumbai. Register now!",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Event",
              name: "Chakravyuha 2.0 — Minecraft CTF",
              description:
                "Jeopardy-style Capture The Flag competition with ₹10,000 Prize Pool. Minecraft themed cybersecurity event.",
              startDate: "2026-03-27",
              endDate: "2026-03-29",
              eventAttendanceMode:
                "https://schema.org/MixedEventAttendanceMode",
              location: {
                "@type": "Place",
                name: "Lokmanya Tilak College of Engineering",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Mumbai",
                  addressRegion: "Maharashtra",
                  addressCountry: "IN",
                },
              },
              organizer: {
                "@type": "Organization",
                name: "CSESA — IoT & CSBT Department",
                url: "https://csesa.live",
              },
              offers: {
                "@type": "Offer",
                price: "60",
                priceCurrency: "INR",
                url: "https://register.chakravyuha.csesa.live",
                availability: "https://schema.org/InStock",
              },
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
