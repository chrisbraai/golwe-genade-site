import { motion } from "motion/react";

const HERO_IMAGE = "https://images.unsplash.com/photo-1628338129172-bd99be47170e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb2FzdGFsJTIwaG9saWRheSUyMGhvbWUlMjBvY2VhbiUyMHZpZXclMjBTb3V0aCUyMEFmcmljYXxlbnwxfHx8fDE3NzgwNjExNjZ8MA&ixlib=rb-4.1.0&q=80&w=1920";

export function Hero() {
  return (
    <section
      style={{
        position: "relative",
        height: "100svh",
        minHeight: "600px",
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
          backgroundPosition: "center 40%",
        }}
      />

      {/* Gradient Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(28,58,74,0.25) 0%, rgba(28,58,74,0.15) 40%, rgba(28,58,74,0.55) 80%, rgba(28,58,74,0.82) 100%)",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-end",
          height: "100%",
          paddingBottom: "clamp(48px, 8vh, 96px)",
          textAlign: "center",
          padding: "0 24px clamp(48px, 8vh, 96px)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Estate label */}
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "11px",
              fontWeight: 300,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "rgba(253,251,247,0.7)",
              marginBottom: "20px",
            }}
          >
            Die Duine Estate · Stilbaai · Garden Route
          </p>

          {/* Main title */}
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(52px, 8vw, 110px)",
              fontWeight: 400,
              fontStyle: "italic",
              color: "#FDFBF7",
              lineHeight: 1.05,
              letterSpacing: "-0.01em",
              margin: "0 0 16px",
            }}
          >
            Golwe en Genade
          </h1>

          {/* Translation */}
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(16px, 2.2vw, 24px)",
              fontWeight: 300,
              fontStyle: "italic",
              color: "rgba(253,251,247,0.75)",
              letterSpacing: "0.06em",
              marginBottom: "36px",
            }}
          >
            Waves and Grace
          </p>

          {/* Divider */}
          <div
            style={{
              width: "48px",
              height: "1px",
              background: "rgba(184,151,122,0.7)",
              margin: "0 auto 28px",
            }}
          />

          {/* Tagline */}
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "clamp(13px, 1.4vw, 16px)",
              fontWeight: 300,
              letterSpacing: "0.12em",
              color: "rgba(253,251,247,0.82)",
              maxWidth: "480px",
              lineHeight: 1.7,
            }}
          >
            A three-level retreat overlooking the Indian Ocean,
            <br />
            where the dunes meet the sea in unhurried grace.
          </p>

          {/* CTA Buttons */}
          <div
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              marginTop: "44px",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "12px",
                fontWeight: 400,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                background: "#1C3A4A",
                color: "#FDFBF7",
                border: "none",
                padding: "16px 36px",
                cursor: "pointer",
                transition: "all 0.3s",
              }}
              className="hover:opacity-80"
            >
              Reserve Your Stay
            </button>
            <button
              onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "12px",
                fontWeight: 400,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                background: "transparent",
                color: "#FDFBF7",
                border: "1px solid rgba(253,251,247,0.5)",
                padding: "16px 36px",
                cursor: "pointer",
                transition: "all 0.3s",
              }}
              className="hover:opacity-80"
            >
              Explore the Home
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        style={{
          position: "absolute",
          bottom: "28px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          zIndex: 3,
        }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          style={{
            width: "1px",
            height: "40px",
            background: "linear-gradient(to bottom, transparent, rgba(253,251,247,0.6))",
          }}
        />
      </motion.div>
    </section>
  );
}
