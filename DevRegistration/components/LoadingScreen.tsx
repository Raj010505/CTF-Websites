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
        {/* Flag icon */}
        <div style={{ fontSize: "3rem", marginBottom: 8 }}>
          🏴‍☠️
        </div>

        {/* Loading dots */}
        <div className="loading-blocks">
          <span className="loading-block lb1" />
          <span className="loading-block lb2" />
          <span className="loading-block lb3" />
        </div>

        <p className="loading-text">Loading<span className="loading-dots" /></p>
        <p className="loading-sub">Chakravyuha 2.0</p>
      </div>
    </div>
  );
}
