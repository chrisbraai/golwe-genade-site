export function Footer() {
  return (
    <footer
      style={{
        background: "#101E27",
        padding: "clamp(48px, 6vw, 80px) 24px clamp(32px, 4vw, 48px)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* Top Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "40px",
            paddingBottom: "clamp(40px, 5vw, 60px)",
            borderBottom: "1px solid rgba(253,251,247,0.08)",
            marginBottom: "32px",
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "22px",
                fontWeight: 500,
                fontStyle: "italic",
                color: "#FDFBF7",
                marginBottom: "10px",
              }}
            >
              Golwe en Genade
            </h3>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "11px",
                fontWeight: 300,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(184,151,122,0.7)",
                marginBottom: "20px",
              }}
            >
              Waves & Grace · Stilbaai
            </p>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "13px",
                fontWeight: 300,
                lineHeight: 1.8,
                color: "rgba(253,251,247,0.45)",
              }}
            >
              A three-level retreat in Die Duine Estate,<br />
              overlooking the Indian Ocean.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "10px",
                fontWeight: 400,
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "rgba(184,151,122,0.7)",
                marginBottom: "20px",
              }}
            >
              Navigate
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {["The Home", "Amenities", "Gallery", "Location", "Book a Stay"].map((label) => (
                <button
                  key={label}
                  onClick={() => {
                    const map: Record<string, string> = {
                      "The Home": "about",
                      Amenities: "amenities",
                      Gallery: "gallery",
                      Location: "location",
                      "Book a Stay": "booking",
                    };
                    document.getElementById(map[label])?.scrollIntoView({ behavior: "smooth" });
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    padding: "0",
                    textAlign: "left",
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "13px",
                    fontWeight: 300,
                    color: "rgba(253,251,247,0.5)",
                    cursor: "pointer",
                    transition: "color 0.2s",
                    width: "fit-content",
                  }}
                  className="footer-link"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "10px",
                fontWeight: 400,
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "rgba(184,151,122,0.7)",
                marginBottom: "20px",
              }}
            >
              Contact
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { label: "bookings@golweengenade.co.za", href: "mailto:bookings@golweengenade.co.za" },
                { label: "+27 (0)82 000 0000", href: "tel:+27820000000" },
                { label: "Die Duine Estate, Stilbaai", href: "#" },
                { label: "Western Cape, South Africa", href: "#" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "13px",
                    fontWeight: 300,
                    color: "rgba(253,251,247,0.5)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  className="footer-link"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "11px",
              fontWeight: 300,
              color: "rgba(253,251,247,0.25)",
              letterSpacing: "0.06em",
            }}
          >
            © 2026 Golwe en Genade. All rights reserved.
          </p>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "11px",
              fontWeight: 300,
              color: "rgba(253,251,247,0.2)",
              letterSpacing: "0.06em",
            }}
          >
            Die Duine · Stilbaai · 34°22'S
          </p>
        </div>
      </div>

      <style>{`
        .footer-link:hover {
          color: rgba(253,251,247,0.85) !important;
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
