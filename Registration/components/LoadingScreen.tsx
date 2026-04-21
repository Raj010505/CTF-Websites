"use client";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFadeOut(true), 1800);
    const t2 = setTimeout(() => setVisible(false), 2500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`loading-screen${fadeOut ? " loading-fade-out" : ""}`}>
      <div className="loading-content">
        {/* Animated Mining Pickaxe */}
        <div className="loading-pickaxe">
          <svg width="72" height="72" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="22" width="4" height="4" fill="#8B5E3C" />
            <rect x="10" y="18" width="4" height="4" fill="#8B5E3C" />
            <rect x="14" y="14" width="4" height="4" fill="#8B5E3C" />
            <rect x="18" y="10" width="4" height="4" fill="#888" />
            <rect x="22" y="6" width="4" height="4" fill="#aaa" />
            <rect x="26" y="2" width="4" height="4" fill="#bbb" />
            <rect x="22" y="10" width="4" height="4" fill="#999" />
            <rect x="18" y="6" width="4" height="4" fill="#777" />
          </svg>
        </div>

        {/* Breaking blocks */}
        <div className="loading-blocks">
          <span className="loading-block lb1" />
          <span className="loading-block lb2" />
          <span className="loading-block lb3" />
        </div>

        <p className="loading-text">Mining resources<span className="loading-dots" /></p>
        <p className="loading-sub">Chakravyuha 2.0</p>
      </div>
    </div>
  );
}
