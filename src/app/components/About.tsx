import { motion } from "motion/react";
import { useRef } from "react";
import { useInView } from "motion/react";
import { FadeIn } from "./shared/FadeIn";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const STOEP_IMAGE = "https://images.unsplash.com/photo-1695259496167-c05f25f1d793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMGhvdXNlJTIwc3RvZXAlMjB2ZXJhbmRhJTIwb2NlYW4lMjB2aWV3fGVufDF8fHx8MTc3ODA2MTE2Nnww&ixlib=rb-4.1.0&q=80&w=1200";
const KITCHEN_IMAGE = "https://images.unsplash.com/photo-1600493505873-cddd69453072?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBvcGVuJTIwcGxhbiUyMGtpdGNoZW4lMjBsaXZpbmclMjByb29tJTIwY29hc3RhbHxlbnwxfHx8fDE3NzgwNjExNjd8MA&ixlib=rb-4.1.0&q=80&w=1200";
const BEDROOM_IMAGE = "https://images.unsplash.com/photo-1762199904138-d163fe89540a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwbHV4dXJ5JTIwYmVkcm9vbSUyMHdoaXRlJTIwbGluZW4lMjBjb2FzdGFsfGVufDF8fHx8MTc3ODA2MTE3N3ww&ixlib=rb-4.1.0&q=80&w=1200";

interface LevelProps {
  number: string;
  label: string;
  title: string;
  body: string;
  image: string;
  reverse?: boolean;
}

function Level({ number, label, title, body, image, reverse }: LevelProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div
      ref={ref}
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "0",
        direction: reverse ? "rtl" : "ltr",
      }}
      className="level-grid"
    >
      {/* Image */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "relative",
          overflow: "hidden",
          aspectRatio: "4/3",
          direction: "ltr",
        }}
      >
        <ImageWithFallback
          src={image}
          alt={title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.8s ease",
          }}
          className="hover-zoom"
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(28,58,74,0.08)",
          }}
        />
      </motion.div>

      {/* Text */}
      <motion.div
        initial={{ opacity: 0, x: reverse ? -24 : 24 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        style={{
          direction: "ltr",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "clamp(40px, 6vw, 80px) clamp(32px, 5vw, 72px)",
          background: "#FDFBF7",
        }}
      >
        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "10px",
            fontWeight: 400,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#B8977A",
            marginBottom: "14px",
          }}
        >
          {number} — {label}
        </p>
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(28px, 3.5vw, 44px)",
            fontWeight: 400,
            fontStyle: "italic",
            color: "#1C3A4A",
            lineHeight: 1.2,
            marginBottom: "24px",
          }}
        >
          {title}
        </h3>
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
            lineHeight: 1.85,
            color: "#5A4D44",
            maxWidth: "460px",
          }}
        >
          {body}
        </p>
      </motion.div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" style={{ background: "#FDFBF7" }}>
      {/* Section Header */}
      <div
        style={{
          padding: "clamp(80px, 10vw, 140px) 24px clamp(60px, 7vw, 100px)",
          textAlign: "center",
          maxWidth: "720px",
          margin: "0 auto",
        }}
      >
        <FadeIn>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "10px",
              fontWeight: 400,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#B8977A",
              marginBottom: "20px",
            }}
          >
            The Home
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(36px, 5vw, 64px)",
              fontWeight: 400,
              fontStyle: "italic",
              color: "#1C3A4A",
              lineHeight: 1.15,
              marginBottom: "28px",
            }}
          >
            Three Levels of Living,
            <br />
            One View of the Sea
          </h2>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "clamp(14px, 1.2vw, 17px)",
              fontWeight: 300,
              lineHeight: 1.9,
              color: "#5A4D44",
            }}
          >
            Golwe en Genade unfolds across three levels, each opening a little wider
            to the sky and the sea. It is a home built for long mornings, slow dinners,
            and the kind of rest that only salt air and stillness can deliver.
          </p>
        </FadeIn>
      </div>

      {/* Levels */}
      <div>
        <Level
          number="Level One"
          label="Ground Floor"
          title="Arrival & Foundation"
          body="The journey begins quietly. A generous double garage and storage room occupy the ground floor — practical, unhurried, welcoming. This is where surfboards lean against walls and wet towels dry in the shade. The entrance invites you upward, and so you go."
          image={STOEP_IMAGE}
        />

        <Level
          number="Level Two"
          label="Main Living"
          title="The Heart of the House"
          body="The second level is where life happens. A fully equipped kitchen opens into a lounge that seems to lean toward the sea — the Indian Ocean fills every window, shifting light throughout the day. Step through to the braai area and the stoep beyond, where evenings begin with slow fire and end under stars. Two sleeping rooms — a comfortable bedroom with its own bathroom, and a private master suite — complete this level, each thoughtfully appointed with the ease of a coastal home in mind."
          image={KITCHEN_IMAGE}
          reverse
        />

        <Level
          number="Level Three"
          label="Top Floor"
          title="Above the Dunes"
          body="The top floor is pure sanctuary. Two generous master bedrooms, each with its own en-suite bathroom, open onto the upper stoep — a perch above the dunes and the beach, where the horizon stretches unbroken to the south. In the morning, the light arrives first here. The sound of the waves is closer. This is where the name of the house is most fully felt."
          image={BEDROOM_IMAGE}
        />
      </div>

      <style>{`
        @media (max-width: 768px) {
          .level-grid {
            grid-template-columns: 1fr !important;
            direction: ltr !important;
          }
          .level-grid > * {
            direction: ltr !important;
          }
        }
        .hover-zoom:hover {
          transform: scale(1.03);
        }
      `}</style>
    </section>
  );
}
