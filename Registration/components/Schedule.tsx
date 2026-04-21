"use client";

import { useEffect, useRef } from "react";

const rounds: {
  num: string;
  date: string;
  day: string;
  duration: string;
  mode: string;
  modeClass: string;
  extras?: string[];
}[] = [
  {
    num: "Round 1",
    date: "27 March 2026",
    day: "Friday",
    duration: "12 Hours",
    mode: "Online",
    modeClass: "badge-online",
  },
  {
    num: "Round 2",
    date: "28 March 2026",
    day: "Saturday",
    duration: "24 Hours",
    mode: "Online",
    modeClass: "badge-online",
  },
  {
    num: "Round 3",
    date: "29 March 2026",
    day: "Sunday",
    duration: "8 Hours",
    mode: "Offline",
    modeClass: "badge-offline",
    extras: ["🍔 Food Provided", "📍 LTCE, Koparkhairane"],
  },
];

export default function Schedule() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );
    el.querySelectorAll(".reveal").forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="schedule" id="schedule" ref={ref}>
      <h2 className="section-title reveal">Event Schedule</h2>

      <div className="schedule-grid">
        {rounds.map((r, i) => (
          <div
            className="round-card reveal"
            key={i}
            style={{ transitionDelay: `${i * 0.15}s` }}
          >
            <div className="round-num">{r.num}</div>
            <div className="round-date">
              {r.date}
              <br />({r.day})
            </div>
            <div className="round-info">
              <span className="round-badge badge-duration">
                ⏱ {r.duration}
              </span>
              <span className={`round-badge ${r.modeClass}`}>
                {r.mode === "Online" ? "🌐" : "🏫"} {r.mode}
              </span>
              {r.extras && r.extras.map((ex: string, j: number) => (
                <span key={j} className="round-badge badge-extra">
                  {ex}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Prizes & Certificates */}
      <div className="prizes-section reveal" style={{ transitionDelay: "0.5s" }}>
        <h3 className="prizes-title">🏆 Prizes &amp; Certificates</h3>
        <div className="prizes-grid">
          <div className="prize-card">
            <div className="prize-icon">💰</div>
            <div className="prize-label">Prize Pool</div>
            <div className="prize-value">₹ 5000 Cash Prize</div>
          </div>
          <div className="prize-card">
            <div className="prize-icon">🥇</div>
            <div className="prize-label">Winners</div>
            <div className="prize-value">Certificate + Medal + Internship</div>
          </div>
          <div className="prize-card">
            <div className="prize-icon">📜</div>
            <div className="prize-label">All Participants</div>
            <div className="prize-value">Participation Certificate</div>
          </div>
          <div className="prize-card">
            <div className="prize-icon">🍔</div>
            <div className="prize-label">Final Round</div>
            <div className="prize-value">Food Provided</div>
          </div>
        </div>
      </div>

      {/* Venue & Map */}
      <div className="venue-section reveal" style={{ transitionDelay: "0.6s" }}>
        <h3 className="venue-title">📍 Venue</h3>
        <p className="venue-address">
          Lokmanya Tilak College Of Engineering, Koparkhairane, Navi Mumbai
        </p>
        <div className="venue-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.9!2d73.0046732!3d19.1057096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c0da59d0a01b%3A0x56642a54a185f894!2sLokmanya%20Tilak%20College%20of%20Engineering!5e0!3m2!1sen!2sin!4v1709379600000!5m2!1sen!2sin"
            width="100%"
            height="350"
            style={{ border: 0, borderRadius: "8px" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lokmanya Tilak College of Engineering - Venue"
          />
        </div>
      </div>
    </section>
  );
}
