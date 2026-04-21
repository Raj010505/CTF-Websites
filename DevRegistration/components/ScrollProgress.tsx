"use client";
import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="scroll-progress-track">
      <div className="scroll-progress-fill" style={{ height: `${progress}%` }} />
      <div
        className="scroll-progress-icon"
        style={{ top: `calc(${progress}% - 14px)` }}
        title={`${Math.round(progress)}%`}
      >
        {/* Terminal cursor icon */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="3" width="20" height="18" rx="3" stroke="#00e5ff" strokeWidth="2" fill="rgba(0,229,255,0.1)" />
          <path d="M7 8l4 4-4 4" stroke="#39ff14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="13" y1="16" x2="17" y2="16" stroke="#39ff14" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}
