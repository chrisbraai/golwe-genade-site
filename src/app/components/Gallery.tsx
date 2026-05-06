import { motion } from "motion/react";
import { useRef, useState } from "react";
import { useInView } from "motion/react";
import { X } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const images = [
  {
    src: "https://images.unsplash.com/photo-1628338129172-bd99be47170e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb2FzdGFsJTIwaG9saWRheSUyMGhvbWUlMjBvY2VhbiUyMHZpZXclMjBTb3V0aCUyMEFmcmljYXxlbnwxfHx8fDE3NzgwNjExNjZ8MA&ixlib=rb-4.1.0&q=80&w=1600",
    alt: "The exterior of Golwe en Genade",
    colSpan: 2,
    rowSpan: 2,
  },
  {
    src: "https://images.unsplash.com/photo-1695259496167-c05f25f1d793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMGhvdXNlJTIwc3RvZXAlMjB2ZXJhbmRhJTIwb2NlYW4lMjB2aWV3fGVufDF8fHx8MTc3ODA2MTE2Nnww&ixlib=rb-4.1.0&q=80&w=1200",
    alt: "The stoep overlooking the ocean",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    src: "https://images.unsplash.com/photo-1762199904138-d163fe89540a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwbHV4dXJ5JTIwYmVkcm9vbSUyMHdoaXRlJTIwbGluZW4lMjBjb2FzdGFsfGVufDF8fHx8MTc3ODA2MTE3N3ww&ixlib=rb-4.1.0&q=80&w=1200",
    alt: "Master bedroom",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    src: "https://images.unsplash.com/photo-1600493505873-cddd69453072?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBvcGVuJTIwcGxhbiUyMGtpdGNoZW4lMjBsaXZpbmclMjByb29tJTIwY29hc3RhbHxlbnwxfHx8fDE3NzgwNjExNjd8MA&ixlib=rb-4.1.0&q=80&w=1200",
    alt: "Open-plan kitchen and living area",
    colSpan: 2,
    rowSpan: 1,
  },
  {
    src: "https://images.unsplash.com/photo-1641985863588-dd5c6f2c6c4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiYXRocm9vbSUyMG1hcmJsZSUyMGNvYXN0YWwlMjBibGVhY2hlZCUyMHdvb2R8ZW58MXx8fHwxNzc4MDYxMTY5fDA&ixlib=rb-4.1.0&q=80&w=1200",
    alt: "En-suite bathroom",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    src: "https://images.unsplash.com/photo-1694408885399-2d006e925918?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBPY2VhbiUyMHdhdmVzJTIwU291dGglMjBBZnJpY2ElMjBiZWFjaCUyMGR1bmVzJTIwc3Vuc2V0fGVufDF8fHx8MTc3ODA2MTE2OHww&ixlib=rb-4.1.0&q=80&w=1200",
    alt: "The Indian Ocean at dusk",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    src: "https://images.unsplash.com/photo-1767206106085-3da1bf5bd92c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwZmlyZXBsYWNlJTIwZXZlbmluZyUyMGNvYXN0YWwlMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzc4MDYxMTc0fDA&ixlib=rb-4.1.0&q=80&w=1200",
    alt: "Evening fire on the stoep",
    colSpan: 2,
    rowSpan: 1,
  },
  {
    src: "https://images.unsplash.com/photo-1554626899-5b06ea9c8dd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxtJTIwSW5kaWFuJTIwT2NlYW4lMjBob3Jpem9uJTIwYmx1ZSUyMHNlYSUyMGFlcmlhbHxlbnwxfHx8fDE3NzgwNjExNzR8MA&ixlib=rb-4.1.0&q=80&w=1200",
    alt: "Ocean horizon",
    colSpan: 2,
    rowSpan: 1,
  },
  {
    src: "https://images.unsplash.com/photo-1589475194737-9d2702c5f465?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFhaSUyMG91dGRvb3IlMjBlbnRlcnRhaW5pbmclMjBhcmVhJTIwc2VhJTIwdmlld3xlbnwxfHx8fDE3NzgwNjExNjh8MA&ixlib=rb-4.1.0&q=80&w=1200",
    alt: "Braai area",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    src: "https://images.unsplash.com/photo-1703830808077-ccecdcc8832c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMGNvYXN0YWwlMjBkdW5lJTIwZnluYm9zJTIwbmF0dXJhbCUyMHJlc2VydmV8ZW58MXx8fHwxNzc4MDYxMTc3fDA&ixlib=rb-4.1.0&q=80&w=1200",
    alt: "Coastal dunes near the estate",
    colSpan: 1,
    rowSpan: 1,
  },
];

function GalleryItem({ img, index, onClick }: { img: typeof images[0]; index: number; onClick: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 1.02 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      style={{
        gridColumn: `span ${img.colSpan}`,
        gridRow: `span ${img.rowSpan}`,
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
      }}
      onClick={onClick}
    >
      <ImageWithFallback
        src={img.src}
        alt={img.alt}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          transition: "transform 0.6s ease",
        }}
        className="gallery-img"
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(28,58,74,0)",
          transition: "background 0.3s",
          display: "flex",
          alignItems: "flex-end",
          padding: "20px",
        }}
        className="gallery-overlay"
      >
        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "11px",
            fontWeight: 300,
            letterSpacing: "0.14em",
            color: "#FDFBF7",
            opacity: 0,
            transition: "opacity 0.3s",
          }}
          className="gallery-caption"
        >
          {img.alt}
        </p>
      </div>
    </motion.div>
  );
}

export function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      style={{
        background: "#1C3A4A",
        padding: "clamp(80px, 10vw, 140px) 0",
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "clamp(48px, 6vw, 80px)",
          padding: "0 24px",
        }}
      >
        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "10px",
            fontWeight: 400,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgba(184,151,122,0.8)",
            marginBottom: "16px",
          }}
        >
          The Gallery
        </p>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(32px, 4.5vw, 56px)",
            fontWeight: 400,
            fontStyle: "italic",
            color: "#FDFBF7",
            lineHeight: 1.2,
          }}
        >
          Seen Through
          <br />
          the Light of the Coast
        </h2>
      </div>

      {/* Mosaic Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gridAutoRows: "280px",
          gap: "3px",
          padding: "0 3px",
        }}
        className="gallery-grid"
      >
        {images.map((img, i) => (
          <GalleryItem
            key={i}
            img={img}
            index={i}
            onClick={() => setLightbox(i)}
          />
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(10,20,28,0.96)",
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            style={{
              position: "absolute",
              top: "24px",
              right: "24px",
              background: "none",
              border: "none",
              color: "#FDFBF7",
              cursor: "pointer",
              padding: "8px",
            }}
          >
            <X size={28} />
          </button>
          <img
            src={images[lightbox].src.replace("w=1200", "w=2000")}
            alt={images[lightbox].alt}
            style={{
              maxWidth: "90vw",
              maxHeight: "85vh",
              objectFit: "contain",
              borderRadius: "2px",
            }}
            onClick={(e) => e.stopPropagation()}
          />
          <p
            style={{
              position: "absolute",
              bottom: "32px",
              fontFamily: "'Jost', sans-serif",
              fontSize: "12px",
              fontWeight: 300,
              letterSpacing: "0.16em",
              color: "rgba(253,251,247,0.6)",
            }}
          >
            {images[lightbox].alt}
          </p>
        </div>
      )}

      <style>{`
        .gallery-img:hover {
          transform: scale(1.04);
        }
        .gallery-overlay:hover {
          background: rgba(28,58,74,0.38) !important;
        }
        .gallery-overlay:hover .gallery-caption {
          opacity: 1 !important;
        }
        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            grid-auto-rows: 200px !important;
          }
          .gallery-grid > * {
            grid-column: span 1 !important;
            grid-row: span 1 !important;
          }
        }
      `}</style>
    </section>
  );
}
