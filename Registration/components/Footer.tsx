"use client";

import { useEffect, useRef } from "react";

/* ─── SVG Icons ─── */
const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const GlobeIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
  </svg>
);

/* ─── SOCIAL DATA ─── */
const socialGroups = [
  {
    label: "Chakravyuha",
    links: [
      {
        icon: <InstagramIcon />,
        url: "https://www.instagram.com/chakravyuha_ctf/",
      },
    ],
  },
  {
    label: "CSESA",
    links: [
      {
        icon: <InstagramIcon />,
        url: "https://www.instagram.com/csesa__ltce/",
      },
      {
        icon: <LinkedInIcon />,
        url: "https://www.linkedin.com/in/csesaiotcsbt/",
      },
      { icon: <GlobeIcon />, url: "https://www.csesa.live" },
    ],
  },
  {
    label: "LTCE",
    links: [
      {
        icon: <LinkedInIcon />,
        url: "https://in.linkedin.com/school/lokmanya-tilak-college-of-engineering/",
      },
    ],
  },
  {
    label: "PODS",
    links: [
      {
        icon: <InstagramIcon />,
        url: "https://www.instagram.com/pods_technology_solutions/",
      },
      {
        icon: <LinkedInIcon />,
        url: "https://in.linkedin.com/company/pods-technology-solutions",
      },
      {
        icon: <GlobeIcon />,
        url: "https://www.podstechnologysolutions.com",
      },
    ],
  },
];

/* ─── FOOTER COMPONENT ─── */
export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.1 }
    );
    el.querySelectorAll(".reveal").forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  return (
    <footer className="footer" id="footer" ref={ref}>
      {/* 4 Redirect Cards — Minecraft style, no URL text */}
      <div className="footer-cards">
        <a
          href="https://www.csesa.live"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-card reveal"
        >
          <div className="mc-corner mc-corner-tl" />
          <div className="mc-corner mc-corner-tr" />
          <div className="mc-corner mc-corner-bl" />
          <div className="mc-corner mc-corner-br" />
          <img src="/images/CSESA_Logo.png" alt="CSESA" />
          <span className="footer-card-name">CSESA</span>
        </a>

        <a
          href="https://www.ltce.in"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-card reveal"
          style={{ transitionDelay: "0.1s" }}
        >
          <div className="mc-corner mc-corner-tl" />
          <div className="mc-corner mc-corner-tr" />
          <div className="mc-corner mc-corner-bl" />
          <div className="mc-corner mc-corner-br" />
          <img src="/images/LTCE_Logo.png" alt="LTCE" />
          <span className="footer-card-name">LTCE</span>
        </a>

        <a
          href="https://www.podstechnologysolutions.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-card reveal"
          style={{ transitionDelay: "0.2s" }}
        >
          <div className="mc-corner mc-corner-tl" />
          <div className="mc-corner mc-corner-tr" />
          <div className="mc-corner mc-corner-bl" />
          <div className="mc-corner mc-corner-br" />
          <img src="/images/PODS_Logo.png" alt="PODS Technology Solutions" />
          <span className="footer-card-name">PODS Technology</span>
        </a>

        <a
          href="https://www.appexe.software"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-card reveal"
          style={{ transitionDelay: "0.3s" }}
        >
          <div className="mc-corner mc-corner-tl" />
          <div className="mc-corner mc-corner-tr" />
          <div className="mc-corner mc-corner-bl" />
          <div className="mc-corner mc-corner-br" />
          <img src="/images/Appexe.ico" alt="APPEXE SOFTWARE" style={{ borderRadius: '6px' }} />
          <span className="footer-card-name">APPEXE SOFTWARE</span>
        </a>
      </div>

      {/* Social Links */}
      <div className="footer-socials reveal" style={{ transitionDelay: "0.25s" }}>
        {socialGroups.map((g, i) => (
          <div className="footer-social-group" key={i}>
            <span>{g.label}</span>
            <div className="footer-social-links">
              {g.links.map((l, j) => (
                <a
                  key={j}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {l.icon}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Credit */}
      <div className="footer-bottom reveal" style={{ transitionDelay: "0.3s" }}>
        <p className="footer-credit">
          Website Designed by{" "}
          <a href="https://www.appexe.software" target="_blank" rel="noopener noreferrer">
            APPEXE Software
          </a>
        </p>
      </div>
    </footer>
  );
}
