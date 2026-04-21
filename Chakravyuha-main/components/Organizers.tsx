"use client";

import { useEffect, useRef } from "react";

/* ─── SVG Icons ─── */
const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const GlobeIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
  </svg>
);

/* ─── DATA ─── */
interface Person {
  name: string;
  role: string;
  img: string;
  links: { type: "linkedin" | "website"; url: string }[];
}

const categories: { title: string; people: Person[] }[] = [
  {
    title: "Faculty & Management",
    people: [
      {
        name: "Dr. Subash Shinde",
        role: "Principal, LTCE (Patron)",
        img: "/images/LTCE_Principal_photo.jpg",
        links: [
          {
            type: "linkedin",
            url: "https://in.linkedin.com/in/subhashshinde",
          },
        ],
      },
      {
        name: "Dr. Shilpa Wakode",
        role: "HOD & CSESA Chairperson",
        img: "/images/HOD_CSESA_CHAIRPERSON.jpg",
        links: [
          {
            type: "linkedin",
            url: "https://in.linkedin.com/in/dr-shilpa-wakode-5143b253",
          },
        ],
      },
      {
        name: "Dr. Vaishali Ramtekkar",
        role: "Teacher Coordinator",
        img: "/images/CSESA_Coordinator_Vaishali.jpg",
        links: [],
      },
      {
        name: "Ms. Kirti Suryawanshi",
        role: "Teacher Coordinator",
        img: "/images/CSESA_Coordinator_Kirti.jpg",
        links: [],
      },
    ],
  },
  {
    title: "Organizing Committee — CSESA",
    people: [
      {
        name: "Mr. Raj Anil Dubey",
        role: "President",
        img: "/images/CSESA_President.jpg",
        links: [
          {
            type: "linkedin",
            url: "https://www.linkedin.com/in/shadowcipher",
          },
          { type: "website", url: "https://www.breachless.me" },
        ],
      },
      {
        name: "Mr. Yash Maurya",
        role: "Vice President",
        img: "/images/CSESA_Vice_President.jpg",
        links: [
          {
            type: "linkedin",
            url: "https://www.linkedin.com/in/yash-maurya29/",
          },
        ],
      },
      {
        name: "Mr. Saaduddin Shaikh",
        role: "Event Head",
        img: "/images/Event_Head.jpg",
        links: [
          { type: "linkedin", url: "https://www.linkedin.com/in/saaduddin-shaikh-643800382/" },
        ],
      },
    ],
  },
  {
    title: "Collaborator — PODS Technology Solutions",
    people: [
      {
        name: "PODS Technology Solutions",
        role: "Guide",
        img: "/images/PODS_Logo.png",
        links: [
          {
            type: "linkedin",
            url: "https://www.linkedin.com/company/pods-technology-solutions",
          },
        ],
      },
    ],
  },
  {
    title: "Designer — APPEXE SOFTWARE",
    people: [
      {
        name: "Ms. Reisha Kumar",
        role: "Co Founder, APPEXE SOFTWARE",
        img: "/images/Reisha_Kumar.jpg",
        links: [
          {
            type: "linkedin",
            url: "https://www.linkedin.com/in/reisha-kumar",
          },
        ],
      },
    ],
  },
];

/* ─── COMPONENT ─── */
export default function Organizers() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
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

  return (
    <section className="organizers" id="organizers" ref={ref}>
      <h2 className="section-title reveal">Leadership &amp; Organizers</h2>

      {categories.map((cat, ci) => (
        <div className="org-category" key={ci}>
          <h3
            className="org-category-title reveal"
            style={{ transitionDelay: `${ci * 0.1}s` }}
          >
            {cat.title}
          </h3>

          <div className="org-grid">
            {cat.people.map((p, pi) => (
              <div
                className="org-card reveal"
                key={pi}
                style={{ transitionDelay: `${(ci * 3 + pi) * 0.08}s` }}
              >
                {/* Minecraft block corner decorations */}
                <div className="mc-corner mc-corner-tl" />
                <div className="mc-corner mc-corner-tr" />
                <div className="mc-corner mc-corner-bl" />
                <div className="mc-corner mc-corner-br" />
                <img 
                  className={`org-avatar ${cat.title.includes("PODS") ? "logo" : ""}`}
                  src={p.img} 
                  alt={p.name} 
                />
                <div className="org-name">{p.name}</div>
                <div className="org-role">{p.role}</div>

                {p.links.length > 0 && (
                  <div className="org-socials">
                    {p.links.map((l, li) => (
                      <a
                        key={li}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={
                          l.type === "linkedin"
                            ? "LinkedIn"
                            : "Website"
                        }
                      >
                        {l.type === "linkedin" ? (
                          <LinkedInIcon />
                        ) : (
                          <GlobeIcon />
                        )}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
