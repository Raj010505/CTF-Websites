"use client";

import { useState, useEffect, useRef, FormEvent } from "react";

/* ═══════════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════════ */
interface MemberData {
  name: string;
  email: string;
  phone: string;
  college: string;
  year: string;
  playedCTF: string;
}

const blankMember = (): MemberData => ({
  name: "",
  email: "",
  phone: "",
  college: "",
  year: "",
  playedCTF: "",
});

/* ═══════════════════════════════════════════════════════
   CONSTANTS
   ═══════════════════════════════════════════════════════ */
const STEPS = ["Team Info", "Members"];

const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER || "918879310323";

const GOOGLE_SHEET_URL =
  process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL || "";

/* ═══════════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════════ */
export default function Registration() {
  const sectionRef = useRef<HTMLElement>(null);

  /* ── state ── */
  const [step, setStep] = useState(1);
  const [teamName, setTeamName] = useState("");
  const [leaderName, setLeaderName] = useState("");
  const [memberCount, setMemberCount] = useState(2);
  const [members, setMembers] = useState<MemberData[]>([
    blankMember(),
    blankMember(),
  ]);
  const [errors, setErrors] = useState<string[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  /* scroll-reveal */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.1 }
    );
    el.querySelectorAll(".reveal").forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  /* ── helpers ── */
  const updateMember = (
    idx: number,
    field: keyof MemberData,
    value: string
  ) => {
    setMembers((prev) => {
      const copy = [...prev];
      copy[idx] = { ...copy[idx], [field]: value };
      return copy;
    });
  };

  const handleCountChange = (count: number) => {
    setMemberCount(count);
    setMembers((prev) => {
      const arr = [...prev];
      while (arr.length < count) arr.push(blankMember());
      while (arr.length > count) arr.pop();
      return arr;
    });
  };

  /* ── validation ── */
  const validate = (): string[] => {
    const errs: string[] = [];
    if (step === 1) {
      if (!teamName.trim()) errs.push("Team Name is required.");
      if (!leaderName.trim()) errs.push("Team Leader Name is required.");
    }
    if (step === 2) {
      members.forEach((m, i) => {
        if (!m.name.trim()) errs.push(`Member ${i + 1}: Name required.`);
        if (!m.email.trim() || !/\S+@\S+\.\S+/.test(m.email))
          errs.push(`Member ${i + 1}: Valid email required.`);
        if (!m.phone.trim() || !/^\d{10}$/.test(m.phone))
          errs.push(`Member ${i + 1}: 10-digit phone required.`);
        if (!m.college.trim())
          errs.push(`Member ${i + 1}: College/Office required.`);
        if (!m.year.trim())
          errs.push(`Member ${i + 1}: Year/Experience required.`);
        if (!m.playedCTF)
          errs.push(`Member ${i + 1}: Select CTF experience.`);
      });
    }
    return errs;
  };

  const scrollToForm = () => {
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const next = () => {
    const errs = validate();
    setErrors(errs);
    if (errs.length === 0) {
      setStep((s) => Math.min(s + 1, 2));
      setTimeout(scrollToForm, 100);
    } else {
      setTimeout(scrollToForm, 100);
    }
  };

  const prev = () => {
    setErrors([]);
    setStep((s) => Math.max(s - 1, 1));
    setTimeout(scrollToForm, 100);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    // Validate Step 2 before proceeding
    const errs = validate();
    setErrors(errs);
    if (errs.length > 0) {
      setTimeout(scrollToForm, 100);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        teamName,
        leaderName,
        memberCount,
        members,
      };
      // Send as form data — no-cors strips JSON content-type
      const formData = new URLSearchParams();
      formData.append("data", JSON.stringify(payload));

      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        body: formData,
      });
    } catch {
      // no-cors won't give readable response, that's expected
    }
    setSubmitting(false);
    setShowSuccess(true);
  };

  const closeModal = () => {
    setShowSuccess(false);
    setStep(1);
    setTeamName("");
    setLeaderName("");
    setMemberCount(2);
    setMembers([blankMember(), blankMember()]);
    setErrors([]);
  };

  /* ── progress ── */
  const progress = ((step - 1) / (STEPS.length - 1)) * 100;

  /* ═══════════════════════════════════════════════════════
     RENDER
     ═══════════════════════════════════════════════════════ */
  return (
    <section className="registration" id="register" ref={sectionRef}>
      <h2 className="section-title reveal">Register Your Team</h2>

      <div className="reg-helpline-bar reveal">
        <span>📞 Helpline: <a href="tel:8879310323">8879310323</a></span>
      </div>

      <div className="reg-container">
        {/* fee banner */}
        <div className="fee-banner reveal">
          <p>
            Entry: <strong>FREE</strong>
          </p>
        </div>

        {/* ── XP progress bar ── */}
        <div className="xp-bar-container reveal">
          <div className="xp-steps">
            {STEPS.map((s, i) => (
              <span
                key={i}
                className={`xp-step${
                  step === i + 1 ? " active" : step > i + 1 ? " completed" : ""
                }`}
              >
                {s}
              </span>
            ))}
          </div>
          <div className="xp-bar">
            <div className="xp-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* ── errors ── */}
        {errors.length > 0 && (
          <div
            style={{
              background: "rgba(255,68,68,0.1)",
              border: "2px solid rgba(255,68,68,0.3)",
              borderRadius: 6,
              padding: "16px 20px",
              marginBottom: 28,
            }}
          >
            {errors.map((e, i) => (
              <p key={i} className="form-error" style={{ margin: "4px 0" }}>
                {e}
              </p>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} autoComplete="off">
          {/* ═══════════ STEP 1 — Team Info ═══════════ */}
          {step === 1 && (
            <div className="form-step" key="step1">
              <h3 className="step-title">⛏ Team Information</h3>
              <p className="step-desc">
                Choose your squad name and leader.
              </p>

              <div className="form-group">
                <label className="form-label">Team Name</label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="e.g. Block Breakers"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  maxLength={32}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Team Leader Name</label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="Full name of the leader"
                  value={leaderName}
                  onChange={(e) => setLeaderName(e.target.value)}
                  maxLength={32}
                />
              </div>

              <div className="form-group">
                <label className="form-label">How Many Members?</label>
                <div className="member-count-selector">
                  {[2, 3, 4].map((n) => (
                    <div
                      key={n}
                      className={`count-option${
                        memberCount === n ? " selected" : ""
                      }`}
                      onClick={() => handleCountChange(n)}
                    >
                      {n}
                    </div>
                  ))}
                </div>
              </div>

              <div className="form-nav">
                <span />
                <button type="button" className="mc-btn mc-btn-primary" onClick={next}>
                  Next →
                </button>
              </div>
            </div>
          )}

          {/* ═══════════ STEP 2 — Member Details & Submit ═══════════ */}
          {step === 2 && (
            <div className="form-step" key="step2">
              <h3 className="step-title">👥 Member Details</h3>
              <p className="step-desc">
                Fill in details for all {memberCount} members.
              </p>

              {members.map((m, i) => (
                <div className="member-card" key={i}>
                  <div className="member-card-header">
                    <span className="num">{i + 1}</span>
                    Member {i + 1}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Name</label>
                    <input
                      className="form-input"
                      type="text"
                      placeholder="Full name"
                      value={m.name}
                      onChange={(e) => updateMember(i, "name", e.target.value)}
                      maxLength={32}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                      className="form-input"
                      type="email"
                      placeholder="email@example.com"
                      value={m.email}
                      onChange={(e) => updateMember(i, "email", e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input
                      className="form-input"
                      type="tel"
                      placeholder="10-digit number"
                      value={m.phone}
                      onChange={(e) =>
                        updateMember(
                          i,
                          "phone",
                          e.target.value.replace(/\D/g, "").slice(0, 10)
                        )
                      }
                      maxLength={10}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">College / Office Name</label>
                    <input
                      className="form-input"
                      type="text"
                      placeholder="Your institution or company"
                      value={m.college}
                      onChange={(e) =>
                        updateMember(i, "college", e.target.value)
                      }
                      maxLength={64}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Year of Study / Experience
                    </label>
                    <input
                      className="form-input"
                      type="text"
                      placeholder="e.g. 3rd Year / 2 Years"
                      value={m.year}
                      onChange={(e) => updateMember(i, "year", e.target.value)}
                      maxLength={16}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Previously Played CTF?</label>
                    <div className="radio-group">
                      {["Yes", "No"].map((opt) => (
                        <label className="radio-option" key={opt}>
                          <input
                            type="radio"
                            name={`ctf-${i}`}
                            value={opt}
                            checked={m.playedCTF === opt}
                            onChange={() =>
                              updateMember(i, "playedCTF", opt)
                            }
                          />
                          {opt}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              <div className="form-nav" style={{ alignItems: 'center' }}>
                <button type="button" className="mc-btn" onClick={prev}>
                  ← Back
                </button>
                <button
                  type="submit"
                  className="mc-btn mc-btn-primary"
                  disabled={submitting}
                  style={{
                    background: '#4caf50',
                    color: '#fff',
                    fontFamily: 'var(--font-pixel)',
                    fontSize: '1.25rem',
                    border: '3px solid #222',
                    borderRadius: 8,
                    boxShadow: '0 0 12px 2px #4caf50',
                    padding: '16px 32px',
                    margin: 0,
                    letterSpacing: 1.2,
                    textShadow: '0 2px 2px #222',
                    transition: 'background 0.2s, box-shadow 0.2s',
                  }}
                >
                  {submitting ? '⏳ Submitting...' : 'Submit'}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>

      {/* ═══════════ SUCCESS MODAL ═══════════ */}
      {showSuccess && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">✔</div>
            <h3 className="modal-title">Registration Successful!</h3>
            <p className="modal-text">
              Team <strong>{teamName}</strong> has been registered successfully
              for <strong>Chakravyuha 2.0</strong>.
            </p>
            <p className="modal-helpline">
              📞 Helpline: <a href="tel:8879310323">8879310323</a>
            </p>

            <a
              href="https://chat.whatsapp.com/BvP54agJL8JDhEGWkmGqxx"
              target="_blank"
              rel="noopener noreferrer"
              className="mc-btn mc-btn-primary"
              style={{ marginBottom: 16, width: '100%' }}
            >
              📱 Join WhatsApp Group
            </a>

            <button
              type="button"
              className="mc-btn"
              onClick={closeModal}
              style={{ width: '100%' }}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </section>
  );
}