"use client";

import { useState, useEffect, useRef, FormEvent } from "react";

/* ═══════════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════════ */
interface FormData {
  name: string;
  yearOfStudy: string;
  branch: string;
  domains: string[];
  contactNumber: string;
  email: string;
}

const DOMAINS = [
  "Operational Technology",
  "Web Exploitation",
  "Binary Exploitation",
  "Cryptography",
  "Reverse Engineering",
  "Application",
  "Digital Forensics",
  "OSINT",
  "Pwning",
];

const DOMAIN_ICONS: Record<string, string> = {
  "Operational Technology": "🏭",
  "Web Exploitation": "🌐",
  "Binary Exploitation": "💻",
  "Cryptography": "🔐",
  "Reverse Engineering": "🔧",
  "Application": "📱",
  "Digital Forensics": "🔍",
  "OSINT": "🕵️",
  "Pwning": "💀",
};

const YEAR_OPTIONS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

const STEPS = ["Personal Info", "Domain & Details", "Review & Submit"];

const GOOGLE_SHEET_URL = process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL || "";

/* ═══════════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════════ */
export default function Registration() {
  const sectionRef = useRef<HTMLElement>(null);

  /* ── state ── */
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    yearOfStudy: "",
    branch: "",
    domains: [],
    contactNumber: "",
    email: "",
  });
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
  const updateField = (field: keyof FormData, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleDomain = (domain: string) => {
    setFormData((prev) => {
      const domains = prev.domains.includes(domain)
        ? prev.domains.filter((d) => d !== domain)
        : [...prev.domains, domain];
      return { ...prev, domains };
    });
  };

  /* ── validation ── */
  const validate = (): string[] => {
    const errs: string[] = [];
    if (step === 1) {
      if (!formData.name.trim()) errs.push("Name is required.");
      if (!formData.yearOfStudy) errs.push("Year of Study is required.");
      if (!formData.branch.trim()) errs.push("Branch is required.");
    }
    if (step === 2) {
      if (formData.domains.length === 0) errs.push("Select at least one domain.");
      if (!formData.contactNumber.trim() || !/^\d{10}$/.test(formData.contactNumber))
        errs.push("Valid 10-digit contact number required.");
      if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email))
        errs.push("Valid email address required.");
    }
    return errs;
  };

  const scrollToForm = () => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const next = () => {
    const errs = validate();
    setErrors(errs);
    if (errs.length === 0) {
      setStep((s) => Math.min(s + 1, 3));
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
    setSubmitting(true);
    try {
      // Submit to Google Sheet via Apps Script
      const sheetData = new URLSearchParams();
      sheetData.append("data", JSON.stringify(formData));
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        body: sheetData,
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
    setFormData({
      name: "",
      yearOfStudy: "",
      branch: "",
      domains: [],
      contactNumber: "",
      email: "",
    });
    setErrors([]);
  };

  /* ── progress ── */
  const progress = ((step - 1) / (STEPS.length - 1)) * 100;

  /* ═══════════════════════════════════════════════════════
     RENDER
     ═══════════════════════════════════════════════════════ */
  return (
    <section className="registration" id="register" ref={sectionRef}>
      <h2 className="section-title reveal">Register as a Challenge Developer</h2>

      <div className="reg-container">
        {/* certificate banner */}
        <div className="reg-certificate-banner reveal">
          <p>🏆 All Challenge Developers will receive a <strong>Certificate</strong></p>
          <p style={{ fontSize: "0.6rem", marginTop: 8, color: "var(--dev-stone)" }}>
            Chakravyuha 2.0 — CTF Challenge Development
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
              background: "rgba(255,68,68,0.08)",
              border: "2px solid rgba(255,68,68,0.3)",
              borderRadius: 8,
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
          {/* ═══════════ STEP 1 — Personal Info ═══════════ */}
          {step === 1 && (
            <div className="form-step" key="step1">
              <h3 className="step-title">👤 Personal Information</h3>
              <p className="step-desc">
                Tell us about yourself.
              </p>

              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="e.g. Raj Dubey"
                  value={formData.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  maxLength={64}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Year of Study</label>
                <select
                  className="form-select"
                  value={formData.yearOfStudy}
                  onChange={(e) => updateField("yearOfStudy", e.target.value)}
                >
                  <option value="">— Select Year —</option>
                  {YEAR_OPTIONS.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Branch</label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="e.g. Computer Science, IoT, CSBT"
                  value={formData.branch}
                  onChange={(e) => updateField("branch", e.target.value)}
                  maxLength={64}
                />
              </div>

              <div className="form-nav">
                <span />
                <button type="button" className="dev-btn dev-btn-primary" onClick={next}>
                  Next →
                </button>
              </div>
            </div>
          )}

          {/* ═══════════ STEP 2 — Domain & Contact ═══════════ */}
          {step === 2 && (
            <div className="form-step" key="step2">
              <h3 className="step-title">⚔️ Domain &amp; Contact</h3>
              <p className="step-desc">
                Select the domain(s) you want to create challenges for.
              </p>

              <div className="form-group">
                <label className="form-label">Domain (select one or more)</label>
                <div className="domain-selector">
                  {DOMAINS.map((d) => (
                    <label
                      key={d}
                      className={`domain-option${formData.domains.includes(d) ? " selected" : ""}`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.domains.includes(d)}
                        onChange={() => toggleDomain(d)}
                      />
                      <span>{DOMAIN_ICONS[d]} {d}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Contact Number</label>
                <input
                  className="form-input"
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={formData.contactNumber}
                  onChange={(e) =>
                    updateField(
                      "contactNumber",
                      e.target.value.replace(/\D/g, "").slice(0, 10)
                    )
                  }
                  maxLength={10}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  className="form-input"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                />
              </div>

              <div className="form-nav">
                <button type="button" className="dev-btn" onClick={prev}>
                  ← Back
                </button>
                <button type="button" className="dev-btn dev-btn-primary" onClick={next}>
                  Next →
                </button>
              </div>
            </div>
          )}

          {/* ═══════════ STEP 3 — Review & Submit ═══════════ */}
          {step === 3 && (
            <div className="form-step" key="step3">
              <h3 className="step-title">📋 Review &amp; Submit</h3>
              <p className="step-desc">
                Please review your details before submitting.
              </p>

              <div
                className="dev-card"
                style={{ marginBottom: 24 }}
              >
                <h4
                  style={{
                    fontFamily: "var(--font-pixel)",
                    fontSize: "0.6rem",
                    color: "var(--dev-gold)",
                    marginBottom: 20,
                  }}
                >
                  Registration Summary
                </h4>
                <table
                  style={{
                    width: "100%",
                    fontSize: "0.95rem",
                    lineHeight: 2.4,
                    textAlign: "left",
                  }}
                >
                  <tbody>
                    <tr>
                      <td style={{ color: "var(--dev-gray)", width: "40%" }}>Name</td>
                      <td style={{ color: "var(--dev-white)" }}>
                        {formData.name || "—"}
                      </td>
                    </tr>
                    <tr>
                      <td style={{ color: "var(--dev-gray)" }}>Year of Study</td>
                      <td style={{ color: "var(--dev-white)" }}>
                        {formData.yearOfStudy || "—"}
                      </td>
                    </tr>
                    <tr>
                      <td style={{ color: "var(--dev-gray)" }}>Branch</td>
                      <td style={{ color: "var(--dev-white)" }}>
                        {formData.branch || "—"}
                      </td>
                    </tr>
                    <tr>
                      <td style={{ color: "var(--dev-gray)" }}>Domain(s)</td>
                      <td style={{ color: "var(--dev-cyan)" }}>
                        {formData.domains.length > 0
                          ? formData.domains.join(", ")
                          : "—"}
                      </td>
                    </tr>
                    <tr>
                      <td style={{ color: "var(--dev-gray)" }}>Contact</td>
                      <td style={{ color: "var(--dev-white)" }}>
                        {formData.contactNumber || "—"}
                      </td>
                    </tr>
                    <tr>
                      <td style={{ color: "var(--dev-gray)" }}>Email</td>
                      <td style={{ color: "var(--dev-white)" }}>
                        {formData.email || "—"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div
                style={{
                  textAlign: "center",
                  padding: "16px",
                  background: "rgba(255,215,0,0.06)",
                  border: "2px solid rgba(255,215,0,0.2)",
                  borderRadius: 8,
                  marginBottom: 24,
                }}
              >
                <p style={{
                  fontFamily: "var(--font-pixel)",
                  fontSize: "0.6rem",
                  color: "var(--dev-gold)",
                }}>
                  🏆 You will receive a certificate for challenge development
                </p>
              </div>

              <div className="form-nav" style={{ flexDirection: "column", alignItems: "center" }}>
                <button type="button" className="dev-btn" onClick={prev} style={{ marginBottom: 16 }}>
                  ← Back
                </button>
                <button
                  type="submit"
                  className="dev-btn dev-btn-primary"
                  disabled={submitting}
                  style={{
                    fontSize: "1rem",
                    padding: "18px 48px",
                    boxShadow: "0 0 20px rgba(57,255,20,0.3)",
                  }}
                >
                  {submitting ? "⏳ Submitting..." : "🚀 Submit Registration"}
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
              <strong>{formData.name}</strong> has been registered successfully
              as a <strong>Challenge Developer</strong> for <strong>Chakravyuha 2.0</strong>.
            </p>
            <div className="modal-certificate">
              🏆 You will receive a certificate for your contribution as a challenge developer.
            </div>
            <p className="modal-text" style={{ fontSize: "0.9rem" }}>
              We will contact you at <strong>{formData.email}</strong> with
              further details.
            </p>

            <button
              type="button"
              className="dev-btn dev-btn-primary"
              onClick={closeModal}
              style={{ width: "100%", marginTop: 16 }}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
