"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Home", href: "/" },
    { label: "Team", href: isHomePage ? "#organizers" : "/#organizers" },
    { label: "Schedule", href: isHomePage ? "#schedule" : "/#schedule" },
    { label: "Challenges", href: "/challenges" },
    { label: "Connect", href: isHomePage ? "#footer" : "/#footer" },
  ];

  return (
    // Added relative positioning to ensure the dropdown anchors correctly to the bottom
    <nav className={`navbar${scrolled ? " scrolled" : ""}`} style={{ position: "relative" }}>
      {/* Left: Logos */}
      <div className="navbar-logos">
        <img src="/images/CSESA_Logo.png" alt="CSESA" className="navbar-logo" />
        <img src="/images/LTCE_Logo.png" alt="LTCE" className="navbar-logo" />
        <img src="/images/PODS_Logo.png" alt="PODS" className="navbar-logo" />
        <a href="https://www.appexe.software" target="_blank" rel="noopener noreferrer">
          <img src="/images/Appexe.ico" alt="APPEXE" className="navbar-logo" style={{ borderRadius: '6px' }} />
        </a>
      </div>

      {/* Center: Brand (always visible) */}
      <Link href="/" className="navbar-brand">Chakravyuha 2.0</Link>

      {/* Nav links */}
      {/* Added inline styles to force the menu to start exactly at 100% of the parent's height */}
      <ul
        className={`navbar-links${menuOpen ? " open" : ""}`}
        style={menuOpen ? { position: "absolute", top: "100%", margin: 0 } : {}}
      >
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} onClick={() => setMenuOpen(false)}>
              {l.label}
            </Link>
          </li>
        ))}
        {/* Show Appexe credit only in mobile menu */}
        {menuOpen && (
          <li className="navbar-credit-mobile">
            <a
              href="https://www.appexe.software"
              target="_blank"
              rel="noopener noreferrer"
              className="navbar-credit"
              style={{ marginTop: 16, marginBottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
            >
              <span className="credit-by">Designed by</span>
              <span className="credit-name">APPEXE SOFTWARE</span>
            </a>
          </li>
        )}
      </ul>

      {/* Right: APPEXE credit engraved */}
      <a
        href="https://www.appexe.software"
        target="_blank"
        rel="noopener noreferrer"
        className="navbar-credit"
      >
        <span className="credit-by">Designed by</span>
        <span className="credit-name">APPEXE SOFTWARE</span>
      </a>

      <button
        className="navbar-toggle"
        aria-label="Toggle menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}