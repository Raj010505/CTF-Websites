"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { domains } from "@/lib/challenges";

export default function Challenges() {
  const sectionRef = useRef<HTMLElement>(null);
  const router = useRouter();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    el.querySelectorAll(".reveal").forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="challenges" id="challenges" ref={sectionRef}>
      <h2 className="section-title reveal">Chakravyuha Domains</h2>
      
      <p className="reveal" style={{ 
        textAlign: 'center', 
        color: 'var(--mc-stone)', 
        maxWidth: '800px', 
        margin: '0 auto 48px',
        fontFamily: 'var(--font-pixel)',
        fontSize: '0.8rem',
        lineHeight: '1.6'
      }}>
        Select a domain to view its mission and challenges. Solve them to climb the leaderboard!
      </p>

      <div className="challenges-grid reveal">
        {domains.map((domain, i) => (
          <div 
            key={domain.slug} 
            className="domain-card mc-card"
            onClick={() => router.push(`/challenges/${domain.slug}`)}
            style={{ transitionDelay: `${i * 0.05}s` }}
          >
            <div className="domain-icon">{domain.icon}</div>
            <h3 className="domain-name">{domain.name}</h3>
            <div className="challenge-count">{domain.challenges.length} Challenges</div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .challenges {
          padding: 120px 24px 80px;
          min-height: 100vh;
          background: linear-gradient(180deg, var(--mc-obsidian) 0%, var(--mc-deep) 100%);
          position: relative;
        }

        .challenges-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .domain-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 32px 24px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .domain-icon {
          font-size: 3.5rem;
          margin-bottom: 20px;
          filter: drop-shadow(0 0 10px rgba(0,0,0,0.5));
        }

        .domain-name {
          font-family: var(--font-pixel);
          font-size: 1.1rem;
          color: var(--mc-gold);
          margin-bottom: 12px;
          text-shadow: 2px 2px 0 #000;
          text-align: center;
        }

        .challenge-count {
          font-family: var(--font-pixel);
          font-size: 0.7rem;
          color: var(--mc-grass);
          text-transform: uppercase;
        }
      `}</style>
    </section>
  );
}
