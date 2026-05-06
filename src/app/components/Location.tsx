import { MapPin } from "lucide-react";
import { FadeIn } from "./shared/FadeIn";

const OCEAN_IMAGE = "https://images.unsplash.com/photo-1694408885399-2d006e925918?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBPY2VhbiUyMHdhdmVzJTIwU291dGglMjBBZnJpY2ElMjBiZWFjaCUyMGR1bmVzJTIwc3Vuc2V0fGVufDF8fHx8MTc3ODA2MTE2OHww&ixlib=rb-4.1.0&q=80&w=1400";
const DUNES_IMAGE = "https://images.unsplash.com/photo-1703830808077-ccecdcc8832c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMGNvYXN0YWwlMjBkdW5lJTIwZnluYm9zJTIwbmF0dXJhbCUyMHJlc2VydmV8ZW58MXx8fHwxNzc4MDYxMTc3fDA&ixlib=rb-4.1.0&q=80&w=1400";


const nearby = [
  { label: "Stilbaai Beach", dist: "Walk" },
  { label: "Stilbaai Town", dist: "2 min" },
  { label: "Mossel Bay", dist: "45 min" },
  { label: "Swellendam", dist: "1 hr" },
  { label: "Garden Route Nat. Park", dist: "30 min" },
  { label: "George Airport", dist: "1 hr 15 min" },
];

export function Location() {
  return (
    <section
      id="location"
      style={{ background: "#FDFBF7" }}
    >
      {/* Top: Die Duine Estate */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          minHeight: "600px",
        }}
        className="loc-grid"
      >
        {/* Image */}
        <div style={{ position: "relative", overflow: "hidden", minHeight: "460px" }}>
          <img
            src={DUNES_IMAGE}
            alt="Die Duine coastal estate"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(28,58,74,0.1)",
            }}
          />
        </div>

        {/* Text */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "clamp(48px, 6vw, 96px) clamp(32px, 5vw, 72px)",
            background: "#FDFBF7",
          }}
        >
          <FadeIn direction="right">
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
              The Estate
            </p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(30px, 3.8vw, 50px)",
                fontWeight: 400,
                fontStyle: "italic",
                color: "#1C3A4A",
                lineHeight: 1.2,
                marginBottom: "24px",
              }}
            >
              Die Duine —
              <br />
              Where Privilege
              <br />
              Meets Nature
            </h2>
            <div
              style={{
                width: "40px",
                height: "1px",
                background: "#B8977A",
                marginBottom: "24px",
              }}
            />
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "clamp(14px, 1.2vw, 16px)",
                fontWeight: 300,
                lineHeight: 1.9,
                color: "#5A4D44",
                marginBottom: "20px",
                maxWidth: "460px",
              }}
            >
              Die Duine is one of the Western Cape's most sought-after private coastal
              estates. Nestled against the dunes of Stilbaai, it is a community that
              values quiet — gated, immaculate, and bounded by natural fynbos reserve
              and beach. The estate maintains strict environmental standards, preserving
              the indigenous coastal vegetation that gives the area its singular beauty.
            </p>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "clamp(14px, 1.2vw, 16px)",
                fontWeight: 300,
                lineHeight: 1.9,
                color: "#5A4D44",
                maxWidth: "460px",
              }}
            >
              Residents walk to the beach through paths lined with milkwood trees and
              wild restio. The ocean is never more than a few minutes away. Security
              is discreet and complete. What remains is an uninterrupted sense of place.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Bottom: Stilbaai & Getting Here */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          minHeight: "600px",
        }}
        className="loc-grid"
      >
        {/* Text */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "clamp(48px, 6vw, 96px) clamp(32px, 5vw, 72px)",
            background: "#F5EFE3",
            order: 0,
          }}
        >
          <FadeIn direction="left">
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
              Stilbaai
            </p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(30px, 3.8vw, 50px)",
                fontWeight: 400,
                fontStyle: "italic",
                color: "#1C3A4A",
                lineHeight: 1.2,
                marginBottom: "24px",
              }}
            >
              A Town That
              <br />
              Still Knows
              <br />
              How to Rest
            </h2>
            <div
              style={{
                width: "40px",
                height: "1px",
                background: "#B8977A",
                marginBottom: "24px",
              }}
            />
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "clamp(14px, 1.2vw, 16px)",
                fontWeight: 300,
                lineHeight: 1.9,
                color: "#5A4D44",
                marginBottom: "20px",
                maxWidth: "460px",
              }}
            >
              Stilbaai — Still Bay — earned its name honestly. This small coastal
              town on the Garden Route has resisted the pace of commercialisation
              that has changed so many similar places. It has a harbour, a tidal
              pool, a market on Saturdays, and a beach that belongs to the people
              who come to swim in it — quietly, without fuss.
            </p>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "clamp(14px, 1.2vw, 16px)",
                fontWeight: 300,
                lineHeight: 1.9,
                color: "#5A4D44",
                maxWidth: "460px",
              }}
            >
              The Gourikwa Nature Reserve borders the town. The Goukou River estuary
              is home to rare pink flamingos. The seafood is exceptional. The pace
              is entirely your own.
            </p>

            {/* Distances */}
            <div
              style={{
                marginTop: "36px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0",
                borderTop: "1px solid rgba(184,151,122,0.3)",
              }}
            >
              {nearby.map((item) => (
                <div
                  key={item.label}
                  style={{
                    padding: "14px 0",
                    borderBottom: "1px solid rgba(184,151,122,0.2)",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <MapPin size={12} color="#B8977A" />
                  <span
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "12px",
                      fontWeight: 400,
                      color: "#2A2520",
                    }}
                  >
                    {item.label}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "11px",
                      fontWeight: 300,
                      color: "#B8977A",
                      marginLeft: "auto",
                    }}
                  >
                    {item.dist}
                  </span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Image */}
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            minHeight: "460px",
            order: 1,
          }}
        >
          <img
            src={OCEAN_IMAGE}
            alt="The Indian Ocean at Stilbaai"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(28,58,74,0.12)",
            }}
          />
          {/* Coordinates badge */}
          <div
            style={{
              position: "absolute",
              bottom: "28px",
              right: "28px",
              background: "rgba(28,58,74,0.8)",
              backdropFilter: "blur(8px)",
              padding: "12px 20px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <MapPin size={14} color="#B8977A" />
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "11px",
                fontWeight: 300,
                letterSpacing: "0.1em",
                color: "rgba(253,251,247,0.8)",
              }}
            >
              34°22'S · 21°25'E
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .loc-grid {
            grid-template-columns: 1fr !important;
          }
          .loc-grid > *:first-child {
            order: 1 !important;
          }
          .loc-grid > *:last-child {
            order: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
