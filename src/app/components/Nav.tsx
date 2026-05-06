import { useState, useEffect } from "react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(253, 251, 247, 0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(184,151,122,0.18)" : "none",
      }}
    >
      <div
        className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between"
        style={{ height: "72px" }}
      >
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex flex-col leading-none"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: scrolled ? "#1C3A4A" : "#FDFBF7",
          }}
        >
          <span style={{ fontSize: "18px", fontWeight: 500, letterSpacing: "0.08em" }}>
            GOLWE EN GENADE
          </span>
          <span
            style={{
              fontSize: "10px",
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              letterSpacing: "0.22em",
              color: scrolled ? "#B8977A" : "rgba(253,251,247,0.7)",
            }}
          >
            STILBAAI · DIE DUINE
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "The Home", id: "about" },
            { label: "Amenities", id: "amenities" },
            { label: "Gallery", id: "gallery" },
            { label: "Location", id: "location" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "12px",
                fontWeight: 400,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: scrolled ? "#2A2520" : "rgba(253,251,247,0.88)",
                transition: "color 0.2s",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
              className="hover:opacity-70"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("booking")}
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "12px",
              fontWeight: 400,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              background: scrolled ? "#1C3A4A" : "rgba(253,251,247,0.15)",
              color: "#FDFBF7",
              border: scrolled ? "none" : "1px solid rgba(253,251,247,0.5)",
              padding: "10px 22px",
              cursor: "pointer",
              transition: "all 0.3s",
            }}
            className="hover:opacity-80"
          >
            Book a Stay
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menu"
        >
          <span
            style={{
              display: "block",
              width: "22px",
              height: "1.5px",
              background: scrolled ? "#1C3A4A" : "#FDFBF7",
              transition: "all 0.3s",
              transform: menuOpen ? "translateY(6px) rotate(45deg)" : "none",
            }}
          />
          <span
            style={{
              display: "block",
              width: "22px",
              height: "1.5px",
              background: scrolled ? "#1C3A4A" : "#FDFBF7",
              opacity: menuOpen ? 0 : 1,
              transition: "all 0.3s",
            }}
          />
          <span
            style={{
              display: "block",
              width: "22px",
              height: "1.5px",
              background: scrolled ? "#1C3A4A" : "#FDFBF7",
              transition: "all 0.3s",
              transform: menuOpen ? "translateY(-6px) rotate(-45deg)" : "none",
            }}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            background: "rgba(253,251,247,0.98)",
            backdropFilter: "blur(12px)",
            borderTop: "1px solid rgba(184,151,122,0.18)",
            padding: "24px 24px 32px",
          }}
        >
          {[
            { label: "The Home", id: "about" },
            { label: "Amenities", id: "amenities" },
            { label: "Gallery", id: "gallery" },
            { label: "Location", id: "location" },
            { label: "Book a Stay", id: "booking" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              style={{
                display: "block",
                width: "100%",
                textAlign: "left",
                padding: "14px 0",
                fontFamily: "'Jost', sans-serif",
                fontSize: "13px",
                fontWeight: 400,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#2A2520",
                background: "none",
                border: "none",
                borderBottom: "1px solid rgba(184,151,122,0.15)",
                cursor: "pointer",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
