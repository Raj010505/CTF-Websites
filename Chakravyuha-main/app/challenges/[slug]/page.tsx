"use client";

import { domains } from "@/lib/challenges";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import Particles from "@/components/Particles";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";

export default function DomainPage() {
  const params = useParams();
  const slug = params.slug as string;
  const domain = domains.find((d) => d.slug === slug);

  if (!domain) {
    notFound();
  }

  return (
    <main style={{ background: 'var(--mc-deep)', minHeight: '100vh', color: 'white' }}>
      <ScrollProgress />
      <Navbar />
      
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, opacity: 0.4 }}>
        <Particles />
      </div>

      <div style={{ position: 'relative', zIndex: 1, padding: '120px 24px 80px', maxWidth: '1400px', margin: '0 auto' }}>
        <Link href="/challenges" className="back-link">
          ← Back to All Domains
        </Link>

        <div className="domain-header">
          <span className="domain-icon">{domain.icon}</span>
          <h1 className="domain-title">{domain.name}</h1>
        </div>

        <div className="challenges-section">
          {domain.challenges.length === 0 ? (
            <div className="empty-state mc-card">
              <h2 className="empty-title">Challenges Coming Soon</h2>
              <p className="empty-text">
                No challenges are published for this domain yet. Please check back later.
              </p>
            </div>
          ) : (
            <div className="challenges-list">
              {domain.challenges.map((ch) => (
                <div key={ch.id} className="challenge-card mc-card">
                  {(() => {
                    const normalizedLink = /^https?:\/\//i.test(ch.link)
                      ? ch.link
                      : `https://${ch.link}`;

                    return (
                      <>
                  <h3 className="ch-title">{ch.title}</h3>
                  <span className="ch-domain">{domain.name.toUpperCase()}</span>
                  <div className="ch-points">{ch.points} POINTS</div>
                  <p className="ch-story">{ch.storyLine}</p>
                  {!ch.hideButton && (
                    <a 
                      href={normalizedLink}
                      className="access-btn" 
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Access Challenge
                    </a>
                  )}
                      </>
                    );
                  })()}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />

      <style jsx>{`
        .back-link {
          display: inline-block;
          margin-bottom: 32px;
          color: var(--mc-blue);
          text-decoration: none;
          font-family: var(--font-pixel);
          font-size: 0.8rem;
          transition: transform 0.2s;
        }
        .back-link:hover {
          transform: translateX(-4px);
        }
        .domain-header {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 40px;
        }
        .domain-icon {
          font-size: 4rem;
        }
        .domain-title {
          font-family: var(--font-pixel);
          font-size: 2rem;
          color: var(--mc-gold);
          text-shadow: 4px 4px 0 #000;
        }
        .story-section {
          padding: 32px;
          margin-bottom: 48px;
          background: rgba(0, 0, 0, 0.4);
          position: relative;
          overflow: hidden;
        }
        .story-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 4px;
          height: 100%;
          background: var(--mc-blue);
        }
        .story-title {
          font-family: var(--font-pixel);
          font-size: 1.2rem;
          color: var(--mc-blue);
          margin-bottom: 16px;
        }
        .story-text {
          font-family: var(--font-pixel);
          font-size: 0.85rem;
          line-height: 1.8;
          color: var(--mc-stone);
        }
        .section-subtitle {
          font-family: var(--font-pixel);
          font-size: 1.1rem;
          color: var(--mc-grass);
          margin-bottom: 24px;
        }
        .challenges-list {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 32px;
        }
        .empty-state {
          max-width: 760px;
          margin: 0 auto;
          text-align: center;
          padding: 40px 28px;
          background: #111;
          border: 1px solid #222;
          border-radius: 12px;
        }
        .empty-title {
          font-family: var(--font-pixel);
          font-size: 1rem;
          color: var(--mc-gold);
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 1px;
          line-height: 1.6;
        }
        .empty-text {
          font-family: var(--font-pixel);
          font-size: 0.75rem;
          color: #bbb;
          line-height: 1.8;
        }
        .challenge-card {
          background: #111;
          border: 1px solid #222;
          padding: 32px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border-radius: 12px;
          min-height: 440px;
          justify-content: space-between;
        }
        .challenge-card:hover {
          background: #161616;
          border-color: #333;
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.6);
        }
        .ch-title {
          font-family: var(--font-pixel);
          font-size: 1.25rem;
          color: white;
          margin: 0 0 8px;
          text-transform: uppercase;
          letter-spacing: 1px;
          line-height: 1.3;
        }
        .ch-domain {
          font-family: var(--font-pixel);
          font-size: 0.7rem;
          color: #888;
          font-style: italic;
          margin-bottom: 14px;
          display: block;
        }
        .ch-points {
          font-family: var(--font-pixel);
          font-size: 0.72rem;
          color: var(--mc-gold);
          border: 1px solid rgba(255, 215, 0, 0.4);
          background: rgba(255, 215, 0, 0.08);
          border-radius: 999px;
          padding: 8px 14px;
          margin-bottom: 20px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }
        .ch-story {
          font-family: var(--font-pixel);
          font-size: 0.85rem;
          color: #bbb;
          font-style: italic;
          line-height: 1.7;
          margin-bottom: 32px;
          flex-grow: 1;
          display: flex;
          align-items: center;
          max-width: 100%;
        }
        .access-btn {
          background: #4f46e5;
          color: white;
          padding: 12px 24px;
          border-radius: 8px;
          text-decoration: none;
          font-family: var(--font-pixel);
          font-size: 0.75rem;
          font-weight: bold;
          transition: all 0.2s;
          display: inline-block;
          border: none;
        }
        .access-btn:hover {
          background: #6366f1;
          transform: scale(1.05);
          box-shadow: 0 0 20px rgba(79, 70, 229, 0.4);
        }

        @media (max-width: 1200px) {
          .challenges-list {
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 24px;
          }
        }

        @media (max-width: 768px) {
          .domain-title {
            font-size: 1.5rem;
          }
          .domain-icon {
            font-size: 3rem;
          }
        }
      `}</style>
    </main>
  );
}
