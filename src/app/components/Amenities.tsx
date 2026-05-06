import { FadeIn } from "./shared/FadeIn";

const amenities = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3L4 10v15h7v-8h6v8h7V10L14 3z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" fill="none"/>
      </svg>
    ),
    title: "4 Bedrooms",
    desc: "Including 3 en-suite master suites",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 14h20M4 14V9a2 2 0 012-2h2M4 14v5a2 2 0 002 2h16a2 2 0 002-2v-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M8 7V6a3 3 0 016 0v1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
    title: "4 Bathrooms",
    desc: "En-suite on upper levels, shared on main",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="1.4" fill="none"/>
        <path d="M14 4v10l6 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
    title: "Ocean Views",
    desc: "From both upper and main level stoeps",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M6 20c0-6 3-10 8-12 5 2 8 6 8 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
        <path d="M10 20c0-3 1.5-5 4-6 2.5 1 4 3 4 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
        <line x1="14" y1="20" x2="14" y2="24" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
    title: "Braai Area",
    desc: "Traditional outdoor braai with stoep",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="12" width="20" height="12" rx="1" stroke="currentColor" strokeWidth="1.4" fill="none"/>
        <path d="M8 12V9a6 6 0 0112 0v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
    title: "Secure Garage",
    desc: "Double garage with internal access",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 14c0 0 2-6 10-6s10 6 10 6-2 6-10 6-10-6-10-6z" stroke="currentColor" strokeWidth="1.4" fill="none"/>
        <circle cx="14" cy="14" r="3" stroke="currentColor" strokeWidth="1.4" fill="none"/>
      </svg>
    ),
    title: "Stoep & Terrace",
    desc: "Covered veranda on both upper levels",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="5" y="8" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.4" fill="none"/>
        <path d="M9 8V6a5 5 0 0110 0v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <circle cx="14" cy="15" r="2" stroke="currentColor" strokeWidth="1.4" fill="none"/>
      </svg>
    ),
    title: "WiFi & DSTV",
    desc: "High-speed internet throughout",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M8 6h12v4H8zM8 14h12v4H8zM10 10h8M10 18h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M6 6v16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M22 6v16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
    title: "Laundry Room",
    desc: "Washing machine & drying facilities",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4C8 4 4 9 4 14s4 10 10 10 10-5 10-10S20 4 14 4z" stroke="currentColor" strokeWidth="1.4" fill="none"/>
        <path d="M14 9v5l4 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
    title: "Fully Equipped Kitchen",
    desc: "Everything needed for long stays",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4v4M14 20v4M4 14h4M20 14h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <circle cx="14" cy="14" r="5" stroke="currentColor" strokeWidth="1.4" fill="none"/>
      </svg>
    ),
    title: "Beach Access",
    desc: "Direct access to Stilbaai beach",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M7 20l4-8 3 5 2-3 5 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="3" y="4" width="22" height="20" rx="2" stroke="currentColor" strokeWidth="1.4" fill="none"/>
      </svg>
    ),
    title: "Gated Estate",
    desc: "Die Duine — private, secure & serene",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M5 22c0-5 3-9 9-9s9 4 9 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M14 4a5 5 0 010 10A5 5 0 0114 4z" stroke="currentColor" strokeWidth="1.4" fill="none"/>
      </svg>
    ),
    title: "Sleeps 8 Guests",
    desc: "Ideal for families or groups",
  },
];

export function Amenities() {
  return (
    <section
      id="amenities"
      style={{
        background: "#F5EFE3",
        padding: "clamp(80px, 10vw, 140px) 24px",
      }}
    >
      <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
        {/* Header */}
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: "clamp(60px, 7vw, 96px)" }}>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "10px",
                fontWeight: 400,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "#B8977A",
                marginBottom: "16px",
              }}
            >
              What Awaits You
            </p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(32px, 4.5vw, 56px)",
                fontWeight: 400,
                fontStyle: "italic",
                color: "#1C3A4A",
                lineHeight: 1.2,
              }}
            >
              Comfort Considered,
              <br />
              Nothing Overlooked
            </h2>
          </div>
        </FadeIn>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "2px",
          }}
        >
          {amenities.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.04}>
              <div
                style={{
                  background: "#FDFBF7",
                  padding: "clamp(28px, 3vw, 40px) clamp(24px, 2.5vw, 36px)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  transition: "background 0.3s",
                }}
                className="amenity-card"
              >
                <div style={{ color: "#2D5F6E" }}>{item.icon}</div>
                <div>
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "20px",
                      fontWeight: 500,
                      color: "#1C3A4A",
                      marginBottom: "6px",
                    }}
                  >
                    {item.title}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "13px",
                      fontWeight: 300,
                      color: "#6B5E54",
                      lineHeight: 1.6,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      <style>{`
        .amenity-card:hover {
          background: #F0EAD8 !important;
        }
      `}</style>
    </section>
  );
}
