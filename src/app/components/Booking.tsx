import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { FadeIn } from "./shared/FadeIn";

const HERO_IMAGE = "https://images.unsplash.com/photo-1554626899-5b06ea9c8dd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxtJTIwSW5kaWFuJTIwT2NlYW4lMjBob3Jpem9uJTIwYmx1ZSUyMHNlYSUyMGFlcmlhbHxlbnwxfHx8fDE3NzgwNjExNzR8MA&ixlib=rb-4.1.0&q=80&w=1920";


export function Booking() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    arrival: "",
    departure: "",
    guests: "2",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Booking Enquiry — ${form.arrival} to ${form.departure}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n` +
      `Arrival: ${form.arrival}\nDeparture: ${form.departure}\nGuests: ${form.guests}\n\n${form.message}`
    );
    window.open(`mailto:bookings@golweengenade.co.za?subject=${subject}&body=${body}`);
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "rgba(253,251,247,0.08)",
    border: "1px solid rgba(253,251,247,0.2)",
    borderRadius: "0",
    padding: "14px 16px",
    fontFamily: "'Jost', sans-serif",
    fontSize: "14px",
    fontWeight: 300,
    color: "#FDFBF7",
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box",
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: "'Jost', sans-serif",
    fontSize: "10px",
    fontWeight: 400,
    letterSpacing: "0.22em",
    textTransform: "uppercase",
    color: "rgba(184,151,122,0.9)",
    display: "block",
    marginBottom: "8px",
  };

  return (
    <section
      id="booking"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#1C3A4A",
      }}
    >
      {/* Background Image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${HERO_IMAGE})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.18,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "clamp(80px, 10vw, 140px) 24px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(40px, 6vw, 100px)",
          alignItems: "start",
        }}
        className="booking-grid"
      >
        {/* Left: Info */}
        <div>
          <FadeIn>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "10px",
                fontWeight: 400,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "rgba(184,151,122,0.85)",
                marginBottom: "20px",
              }}
            >
              Book Your Stay
            </p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(36px, 5vw, 64px)",
                fontWeight: 400,
                fontStyle: "italic",
                color: "#FDFBF7",
                lineHeight: 1.15,
                marginBottom: "28px",
              }}
            >
              When Would You
              <br />
              Like to Come?
            </h2>
            <div
              style={{
                width: "40px",
                height: "1px",
                background: "rgba(184,151,122,0.6)",
                marginBottom: "28px",
              }}
            />
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "clamp(14px, 1.2vw, 16px)",
                fontWeight: 300,
                lineHeight: 1.9,
                color: "rgba(253,251,247,0.72)",
                marginBottom: "40px",
              }}
            >
              Golwe en Genade welcomes guests year-round. The Western Cape coast
              is at its finest from October through April, though the crisp,
              uncrowded winter months have their own quiet charm.
            </p>

            {/* Pricing */}
            <div
              style={{
                background: "rgba(253,251,247,0.06)",
                border: "1px solid rgba(184,151,122,0.2)",
                padding: "28px 32px",
                marginBottom: "32px",
              }}
            >
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "10px",
                  fontWeight: 400,
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "rgba(184,151,122,0.8)",
                  marginBottom: "16px",
                }}
              >
                Rates
              </p>
              {[
                { season: "Peak Season", dates: "Dec – Jan, Easter", rate: "R 4,800 / night" },
                { season: "High Season", dates: "Oct – Nov, Feb – Apr", rate: "R 3,600 / night" },
                { season: "Shoulder / Winter", dates: "May – Sep", rate: "R 2,800 / night" },
              ].map((item) => (
                <div
                  key={item.season}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(253,251,247,0.08)",
                  }}
                >
                  <div>
                    <p
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "17px",
                        fontWeight: 500,
                        color: "#FDFBF7",
                        marginBottom: "2px",
                      }}
                    >
                      {item.season}
                    </p>
                    <p
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "11px",
                        fontWeight: 300,
                        color: "rgba(253,251,247,0.5)",
                      }}
                    >
                      {item.dates}
                    </p>
                  </div>
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "20px",
                      fontWeight: 400,
                      fontStyle: "italic",
                      color: "#B8977A",
                    }}
                  >
                    {item.rate}
                  </p>
                </div>
              ))}
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "11px",
                  fontWeight: 300,
                  color: "rgba(253,251,247,0.4)",
                  marginTop: "14px",
                }}
              >
                Minimum 3 nights. Rates subject to confirmation. Cleaning fee applies.
              </p>
            </div>

            {/* Airbnb CTA */}
            <a
              href="https://www.airbnb.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                fontFamily: "'Jost', sans-serif",
                fontSize: "12px",
                fontWeight: 400,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(253,251,247,0.6)",
                textDecoration: "none",
                borderBottom: "1px solid rgba(253,251,247,0.2)",
                paddingBottom: "4px",
                transition: "color 0.2s",
              }}
              className="hover:opacity-80"
            >
              Also available on Airbnb
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 11L11 3M11 3H5M11 3v6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </FadeIn>
        </div>

        {/* Right: Form */}
        <FadeIn delay={0.2}>
          {submitted ? (
            <div
              style={{
                background: "rgba(253,251,247,0.06)",
                border: "1px solid rgba(184,151,122,0.25)",
                padding: "48px 40px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "20px",
              }}
            >
              <CheckCircle size={48} color="#B8977A" />
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "32px",
                  fontWeight: 400,
                  fontStyle: "italic",
                  color: "#FDFBF7",
                }}
              >
                Thank you for your enquiry
              </h3>
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "14px",
                  fontWeight: 300,
                  lineHeight: 1.8,
                  color: "rgba(253,251,247,0.65)",
                  maxWidth: "340px",
                }}
              >
                We'll be in touch within 24 hours to confirm availability and
                share booking details. We look forward to welcoming you to
                Golwe en Genade.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={labelStyle}>Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Email</label>
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={labelStyle}>Arrival</label>
                  <input
                    type="date"
                    required
                    value={form.arrival}
                    onChange={(e) => setForm({ ...form, arrival: e.target.value })}
                    style={{ ...inputStyle, colorScheme: "dark" }}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Departure</label>
                  <input
                    type="date"
                    required
                    value={form.departure}
                    onChange={(e) => setForm({ ...form, departure: e.target.value })}
                    style={{ ...inputStyle, colorScheme: "dark" }}
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={labelStyle}>Guests</label>
                  <select
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    style={{ ...inputStyle, cursor: "pointer" }}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n} style={{ background: "#1C3A4A" }}>
                        {n} {n === 1 ? "guest" : "guests"}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Phone</label>
                  <input
                    type="tel"
                    placeholder="+27 ..."
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Message (optional)</label>
                <textarea
                  rows={4}
                  placeholder="Any special requirements or questions..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  style={{
                    ...inputStyle,
                    resize: "vertical",
                    minHeight: "100px",
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "12px",
                  fontWeight: 400,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  background: "#B8977A",
                  color: "#FDFBF7",
                  border: "none",
                  padding: "18px 36px",
                  cursor: "pointer",
                  transition: "all 0.3s",
                  width: "100%",
                }}
                className="hover:opacity-85"
              >
                Send Enquiry
                <Send size={14} />
              </button>
            </form>
          )}
        </FadeIn>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .booking-grid {
            grid-template-columns: 1fr !important;
          }
        }
        input::placeholder, textarea::placeholder {
          color: rgba(253,251,247,0.3);
        }
        input:focus, textarea:focus, select:focus {
          border-color: rgba(184,151,122,0.6) !important;
        }
      `}</style>
    </section>
  );
}
