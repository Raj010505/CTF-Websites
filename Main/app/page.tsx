"use client";

import { useState, useEffect } from "react";

export default function ComingSoon() {
  /* ── Countdown to March 27, 2026 ── */
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const target = new Date("2026-03-27T10:00:00+05:30").getTime();
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        setIsLive(true);
        return;
      }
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

  /* ── Floating blocks ── */
  const blocks = Array.from({ length: 25 }, (_, i) => {
    const colors = ["#55ff55", "#ffaa00", "#55aaff", "#ff5555", "#aa55ff", "#00cc88"];
    const size = 6 + Math.random() * 14;
    return {
      id: i,
      color: colors[i % colors.length],
      size,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 10 + Math.random() * 15,
    };
  });

  return (
    <main className="coming-soon">
      {/* Floating particles */}
      <div className="particles" aria-hidden>
        {blocks.map((b) => (
          <span
            key={b.id}
            className="particle"
            style={{
              width: b.size,
              height: b.size,
              left: `${b.left}%`,
              backgroundColor: b.color,
              animationDelay: `${b.delay}s`,
              animationDuration: `${b.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Logos */}
      <div className="logo-row">
        <div className="logo-wrap">
          <img src="/images/CSESA_Logo.png" alt="CSESA" />
        </div>
        <div className="logo-wrap">
          <img src="/images/LTCE_Logo.png" alt="LTCE" />
        </div>
        <div className="logo-wrap">
          <img src="/images/PODS_Logo.png" alt="PODS" />
        </div>
        <div className="logo-wrap">
          <img src="/images/Appexe.ico" alt="APPEXE SOFTWARE" />
        </div>
      </div>

      {/* Badge */}
      <span className="badge">Jeopardy-Style CTF — Minecraft Edition</span>

      {/* Title */}
      <h1 className="title">
        Chakravyuha <span className="title-version">2.0</span>
      </h1>

      <p className="tagline">⛏ Capture The Flag — Minecraft Edition</p>

      {/* APPEXE SOFTWARE — Main Credit */}
      <a
        href="https://www.appexe.software"
        target="_blank"
        rel="noopener noreferrer"
        className="appexe-card"
      >
        <span className="appexe-by">Designed &amp; Developed by</span>
        <span className="appexe-name">APPEXE SOFTWARE</span>
      </a>



      {/* CTA — big buttons */}
      <div className="cta-row">
        <a
          href="https://challenges.chakravyuha.csesa.live"
          className="cta-btn cta-primary"
        >
          🎮 Challenges
        </a>
        <a
          href="https://submit.chakravyuha.csesa.live"
          target="_blank"
          rel="noopener noreferrer"
          className="cta-btn cta-secondary"
        >
          Flag Submission
        </a>
      </div>

      {/* Event info */}
      <div className="info-cards">
        <div className="info-card">
          <span className="info-icon">📅</span>
          <span className="info-label">Date</span>
          <span className="info-value">March 27 – 29, 2026</span>
        </div>
        <div className="info-card">
          <span className="info-icon">📍</span>
          <span className="info-label">Venue</span>
          <span className="info-value">LTCE, Mumbai</span>
        </div>
        <div className="info-card">
          <span className="info-icon">💎</span>
          <span className="info-label">Prize Pool</span>
          <span className="info-value">₹5,000</span>
        </div>
      </div>

      {/* Countdown or Live Message */}
      {isLive ? (
        <div className="live-message">🚀 Chakravyuha CTF is LIVE!</div>
      ) : (
        <div className="countdown">
          {[
            { val: countdown.days, label: "Days" },
            { val: countdown.hours, label: "Hours" },
            { val: countdown.minutes, label: "Min" },
            { val: countdown.seconds, label: "Sec" },
          ].map((c) => (
            <div className="cd-block" key={c.label}>
              <div className="cd-num">{pad(c.val)}</div>
              <span className="cd-label">{c.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Organized by */}
      <p className="org-text">
        Organized by <strong>CSESA (IoT &amp; CSBT)</strong> in collaboration
        with <strong>PODS Technology Solutions</strong> designed by <strong>APPEXE SOFTWARE</strong>.
      </p>

      {/* Helpline */}
      <p className="helpline">
        📞 Helpline: <a href="tel:8879310323">8879310323</a>
      </p>

      <footer className="footer" />
    </main>
  );
}
