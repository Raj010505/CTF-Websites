import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chakravyuha 2.0 — Coming Soon | Minecraft CTF Event",
  description:
    "Chakravyuha 2.0 is coming! A Jeopardy-style Capture The Flag competition — Minecraft Edition. Organized by CSESA (IoT & CSBT) at Lokmanya Tilak College of Engineering in collaboration with PODS Technology Solutions. Prize pool ₹5,000.",
  keywords: [
    "Chakravyuha",
    "CTF",
    "Capture The Flag",
    "Minecraft",
    "CSESA",
    "LTCE",
    "PODS",
    "cybersecurity",
    "hackathon",
    "Jeopardy CTF",
    "coming soon",
  ],
  authors: [{ name: "CSESA — IoT & CSBT Department" }],
  creator: "APPEXE SOFTWARE",
  metadataBase: new URL("https://chakravyuha.csesa.live"),
  openGraph: {
    title: "Chakravyuha 2.0 — Coming Soon",
    description:
      "Jeopardy-style CTF — Minecraft Edition. March 27-29, 2026. Prize pool ₹5,000.",
    url: "https://chakravyuha.csesa.live",
    siteName: "Chakravyuha 2.0",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chakravyuha 2.0 — Coming Soon",
    description:
      "Jeopardy-style CTF — Minecraft Edition. Register now!",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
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
              name: "Chakravyuha 2.0",
              description:
                "Jeopardy-style Capture The Flag — Minecraft Edition",
              startDate: "2026-03-27T10:00:00+05:30",
              endDate: "2026-03-29",
              eventAttendanceMode:
                "https://schema.org/OfflineEventAttendanceMode",
              eventStatus: "https://schema.org/EventScheduled",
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
                url: "https://chakravyuha.csesa.live",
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
