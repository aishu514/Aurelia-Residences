
import Building3D from "./Building3D";
import RoomTour from "./RoomTour";
import ContactForm from "./ContactForm";
export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <h2>AURELIA</h2>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#residences">Residences</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Book a Viewing
        </a>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">
            PRIVATE LUXURY RESIDENCES · BENGALURU
          </p>

          <h1>
            A Higher
            <br />
            Form of Living.
          </h1>

          <p className="description">
            Discover a new perspective on luxury.
            Designed for those who appreciate
            extraordinary living.
          </p>

          <a href="#residences" className="explore-button">
            EXPLORE RESIDENCES ↗
          </a>
        </div>

        <div className="hero-footer">
          <span>01 — ARCHITECTURE</span>
          <span>CRAFTED FOR GENERATIONS</span>
          <span>BENGALURU, INDIA</span>
        </div>
      </section>

      {/* 3D BUILDING SECTION */}

      <section id="residences" className="building-section">
        <div className="building-heading">
          <p className="eyebrow">EXPLORE IN THREE DIMENSIONS</p>
          <h2>Architecture Beyond Ordinary.</h2>
          <p>Drag to rotate · Scroll to zoom · Click a floor to highlight it</p>
        </div>

        <div className="building-canvas">
          <Building3D />
        </div>
      </section>
 <RoomTour />
 <ContactForm />
    </main>
  );
}
