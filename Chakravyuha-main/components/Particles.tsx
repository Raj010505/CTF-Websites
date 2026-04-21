"use client";

import { useEffect, useState } from "react";

const COLORS = [
  "#67C23A", // grass
  "#8B6914", // dirt
  "#A0A0A0", // stone
  "#4AEDD9", // diamond
  "#FFD700", // gold
  "#7c5a36", // brown
  "#AA00FF", // ender
  "#FF6600", // lava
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
    for (let i = 0; i < 35; i++) {
      arr.push({
        id: i,
        x: Math.random() * 100,
        size: Math.random() * 10 + 4,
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
