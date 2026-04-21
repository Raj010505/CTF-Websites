"use client";

import Particles from "./Particles";

export default function Hero() {
  return (
    <header className="hero" id="hero">
      <div className="hero-overlay" />
      <Particles />

      <div className="hero-content">
        <span className="hero-badge">🏴‍☠️ Chakravyuha 2.0 — CTF</span>

        <h1 className="hero-title">Challenge Developer Registration</h1>
        <p className="hero-subtitle">⚔️ Capture The Flag — Challenge Development</p>

        <p className="hero-desc">
          Register as a <strong>CTF Challenge Developer</strong> for Chakravyuha 2.0.
          Create challenges across domains like <strong>Web Exploitation</strong>,{" "}
          <strong>Binary Exploitation</strong>, <strong>Cryptography</strong>,{" "}
          <strong>Reverse Engineering</strong>, <strong>Pwning</strong>, and more.
        </p>

        <div className="hero-certificate">
          🏆 All Challenge Developers Will Receive a Certificate
        </div>

        <p className="hero-desc">
          Organized by <strong>CSESA (IoT &amp; CSBT)</strong>
          <br />
          in collaboration with <strong>PODS Technology Solutions</strong>
          <br />
          designed by <strong>APPEXE SOFTWARE</strong>
          <br />
          📍 Lokmanya Tilak College of Engineering
        </p>

        <div className="hero-cta">
          <a href="#register" className="dev-btn dev-btn-primary">
            Register Now
          </a>
        </div>
      </div>
    </header>
  );
}
