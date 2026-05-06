import "../styles/fonts.css";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Amenities } from "./components/Amenities";
import { Interlude } from "./components/Interlude";
import { Gallery } from "./components/Gallery";
import { Location } from "./components/Location";
import { Booking } from "./components/Booking";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div
      style={{
        fontFamily: "'Jost', sans-serif",
        background: "#FDFBF7",
        overflowX: "hidden",
      }}
    >
      <Nav />
      <Hero />
      <About />
      <Amenities />
      <Interlude />
      <Gallery />
      <Location />
      <Booking />
      <Footer />
    </div>
  );
}
