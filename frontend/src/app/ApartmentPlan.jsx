
"use client";

export default function ApartmentPlan() {
  return (
    <section className="apartment-plan">
      <p className="eyebrow">AURELIA RESIDENCES</p>
      <h2>Discover Your Space</h2>
      <p className="plan-description">
        Three Bedroom Luxury Residence
      </p>

      <div className="floor-map">
        <div className="room living">
          LIVING ROOM
          <span>320 sq.ft</span>
        </div>

        <div className="room kitchen">
          KITCHEN
          <span>140 sq.ft</span>
        </div>

        <div className="room master">
          MASTER BEDROOM
          <span>220 sq.ft</span>
        </div>

        <div className="room bedroom">
          BEDROOM 2
          <span>160 sq.ft</span>
        </div>

        <div className="room bedroom-three">
          BEDROOM 3
          <span>150 sq.ft</span>
        </div>
        

        <div className="room bathroom">
          BATHROOM
        </div>

        <div className="room balcony">
          BALCONY
        </div>
      </div>

      <div className="plan-summary">
        <div>
          <strong>1850</strong>
          <span>AREA SQ.FT</span>
        </div>
        <div>
          <strong>3</strong>
          <span>BEDROOMS</span>
        </div>
        <div>
          <strong>3</strong>
          <span>BATHROOMS</span>
        </div>
        <div>
          <strong>2</strong>
          <span>BALCONIES</span>
        </div>
      </div>

      <a href="#contact" className="explore-button">
        BOOK A VIEWING ↗
      </a>
    </section>
  );
}
