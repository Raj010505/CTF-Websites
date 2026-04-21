"use client";

import { useEffect, useState } from "react";

const COLORS = [
  "#00e5ff", // cyan
  "#39ff14", // green
  "#FFD700", // gold
  "#b388ff", // purple
  "#ff9100", // orange
  "#ff4081", // pink
  "#4AEDD9", // blue
  "#76ff03", // lime
];

interface P {
  id: number;
  x: number;
  size: number;
  color: string;
  dur: number;
  delay: number;
}

export default function Particles() {
  const [parts, setParts] = useState<P[]>([]);

  useEffect(() => {
    const arr: P[] = [];
    for (let i = 0; i < 30; i++) {
      arr.push({
        id: i,
        x: Math.random() * 100,
        size: Math.random() * 6 + 3,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        dur: Math.random() * 25 + 15,
        delay: Math.random() * 15,
      });
    }
    setParts(arr);
  }, []);

  return (
    <div className="particles-container">
      {parts.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            bottom: "-20px",
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
