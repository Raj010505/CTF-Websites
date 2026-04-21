"use client";

import { useState, useEffect } from "react";
import Particles from "./Particles";

/* ─── SVG icon helpers ─── */
const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

export default function Hero() {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = new Date("2026-03-27T00:00:00+05:30").getTime();
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) return;
      setCountdown({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <header className="hero" id="hero">
      {/* Background banner */}
      <img
        src="/images/banner.png"
        alt=""
        className="hero-banner"
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />
      <div className="hero-overlay" />
      <Particles />

      <div className="hero-content">
        <span className="hero-badge">Jeopardy-Style CTF</span>

        <h1 className="hero-title">Chakravyuha 2.0</h1>
        <p className="hero-subtitle">⛏ Capture The Flag — Minecraft Edition</p>

        <p className="hero-prize">Prize Pool: <br />₹ 5,000 Cash Prize + <br />Certificates + <br />Medals + <br />Internships</p>

        <p className="hero-org">
          Organized by <strong>CSESA (IoT &amp; CSBT)</strong>
          <br />
          in collaboration with{" "}
          <strong>PODS Technology Solutions</strong><br />
          designed by <strong>APPEXE SOFTWARE</strong>
        </p>
        <p className="hero-venue">
          📍 Lokmanya Tilak College Of Engineering, Koparkhairane
        </p>

        {/* Countdown */}
        <div className="countdown">
          {[
            { val: countdown.days, label: "Days" },
            { val: countdown.hours, label: "Hours" },
            { val: countdown.minutes, label: "Min" },
            { val: countdown.seconds, label: "Sec" },
          ].map((c) => (
            <div className="countdown-block" key={c.label}>
              <div className="countdown-num">{pad(c.val)}</div>
              <span className="countdown-label">{c.label}</span>
            </div>
          ))}
        </div>

        <div className="hero-cta" style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          <a href="/challenges" className="mc-btn mc-btn-primary">
            Challenges
          </a>
          <a
            href="https://dashboard.chakravyuha.csesa.live"
            className="mc-btn mc-btn-gold"
            target="_blank"
            rel="noopener noreferrer"
          >
            Dashboard
          </a>
        </div>

        <div className="hero-social">
          <a
            href="https://www.instagram.com/chakravyuha_ctf/"
            target="_blank"
            rel="noopener noreferrer"
            title="Chakravyuha on Instagram"
          >
            <InstagramIcon />
          </a>
        </div>
      </div>
    </header>
  );
}
