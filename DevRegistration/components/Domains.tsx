"use client";

import { useEffect, useRef } from "react";

const DOMAIN_LIST = [
  { icon: "🏭", name: "Operational Technology" },
  { icon: "🌐", name: "Web Exploitation" },
  { icon: "💻", name: "Binary Exploitation" },
  { icon: "🔐", name: "Cryptography" },
  { icon: "🔧", name: "Reverse Engineering" },
  { icon: "📱", name: "Application" },
  { icon: "🔍", name: "Digital Forensics" },
  { icon: "🕵️", name: "OSINT" },
  { icon: "💀", name: "Pwning" },
];

export default function Domains() {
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
    <section className="domains" id="domains" ref={ref}>
      <h2 className="section-title reveal">Challenge Domains</h2>

      <div className="domains-grid">
        {DOMAIN_LIST.map((d, i) => (
          <div
            className="domain-card reveal"
            key={i}
            style={{ transitionDelay: `${i * 0.08}s` }}
          >
            <div className="domain-icon">{d.icon}</div>
            <div className="domain-name">{d.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
