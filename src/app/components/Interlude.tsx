import { motion } from "motion/react";
import { useRef } from "react";
import { useInView } from "motion/react";

const BRAAI_IMAGE = "https://images.unsplash.com/photo-1589475194737-9d2702c5f465?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFhaSUyMG91dGRvb3IlMjBlbnRlcnRhaW5pbmclMjBhcmVhJTIwc2VhJTIwdmlld3xlbnwxfHx8fDE3NzgwNjExNjh8MA&ixlib=rb-4.1.0&q=80&w=1920";

export function Interlude() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      style={{
        position: "relative",
        height: "clamp(480px, 65vw, 700px)",
        overflow: "hidden",
      }}
    >
      {/* Background */}
      <motion.div
        initial={{ scale: 1.06 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${BRAAI_IMAGE})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to right, rgba(28,58,74,0.78) 0%, rgba(28,58,74,0.3) 60%, rgba(28,58,74,0.1) 100%)",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "0 clamp(32px, 8vw, 120px)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ maxWidth: "560px" }}
        >
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "10px",
              fontWeight: 400,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "rgba(184,151,122,0.9)",
              marginBottom: "20px",
            }}
          >
            The Braai
          </p>
          <blockquote
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(28px, 4vw, 52px)",
              fontWeight: 300,
              fontStyle: "italic",
              color: "#FDFBF7",
              lineHeight: 1.3,
              margin: "0 0 28px",
            }}
          >
            "There is a particular magic
            <br />
            in a fire lit by the sea."
          </blockquote>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "clamp(13px, 1.2vw, 16px)",
              fontWeight: 300,
              color: "rgba(253,251,247,0.78)",
              lineHeight: 1.8,
              maxWidth: "400px",
            }}
          >
            The braai area at Golwe en Genade is built for slow evenings —
            fires that take their time, conversations that follow suit,
            and the sea offering its quiet approval in the background.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
