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
        {/* Pickaxe SVG */}
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Handle */}
          <rect x="6" y="22" width="4" height="4" fill="#8B5E3C" />
          <rect x="10" y="18" width="4" height="4" fill="#8B5E3C" />
          <rect x="14" y="14" width="4" height="4" fill="#8B5E3C" />
          {/* Head */}
          <rect x="18" y="10" width="4" height="4" fill="#888" />
          <rect x="22" y="6" width="4" height="4" fill="#aaa" />
          <rect x="26" y="2" width="4" height="4" fill="#bbb" />
          <rect x="22" y="10" width="4" height="4" fill="#999" />
          <rect x="18" y="6" width="4" height="4" fill="#777" />
        </svg>
      </div>
    </div>
  );
}
