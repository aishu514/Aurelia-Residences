
"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import ApartmentPlan from "./ApartmentPlan";

const apartments = [
  {
    id: "A",
    name: "3 Bed Corner",
    area: "1850 sq.ft",
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    status: "Available",
    price: "₹2.4 Cr"
  },
  {
    id: "B",
    name: "2 Bed Premium",
    area: "1450 sq.ft",
    bedrooms: 2,
    bathrooms: 2,
    balconies: 1,
    status: "Available",
    price: "₹1.8 Cr"
  },
  {
    id: "C",
    name: "3 Bed Luxury",
    area: "1900 sq.ft",
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    status: "Sold",
    price: "₹2.5 Cr"
  },
  {
    id: "D",
    name: "2 Bed Garden View",
    area: "1400 sq.ft",
    bedrooms: 2,
    bathrooms: 2,
    balconies: 1,
    status: "Available",
    price: "₹1.7 Cr"
  }
];

function Tower({ position, selectedFloor }) {
  return (
    <group position={position}>
      {Array.from({ length: 14 }, (_, i) => (
        <mesh key={i} position={[0, i * 0.34 + 0.25, 0]}>
          <boxGeometry args={[2, 0.32, 1.8]} />
          <meshStandardMaterial
            color={
              selectedFloor === i + 1
                ? "#e8c77e"
                : "#416b7b"
            }
          />
        </mesh>
      ))}
      <mesh position={[0, 5.1, 0]}>
        <boxGeometry args={[2.15, 0.15, 1.95]} />
        <meshStandardMaterial color="#d6bd8a" />
      </mesh>
    </group>
  );
}

function Scene({ selectedFloor }) {
  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 10, 5]} intensity={3} />

      <Tower position={[-1.5, 0, 0]} selectedFloor={selectedFloor} />
      <Tower position={[1.5, 0, 0]} selectedFloor={selectedFloor} />

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.12, 0]}
      >
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#27332c" />
      </mesh>

      <OrbitControls
        enablePan={false}
        minDistance={5}
        maxDistance={16}
        maxPolarAngle={Math.PI / 2}
      />
    </>
  );
}

export default function Building3D() {
  const [selectedFloor, setSelectedFloor] = useState(10);
  const [selectedApartment, setSelectedApartment] = useState(null);
  const [showFloorPlan, setShowFloorPlan] = useState(false);
  const [showApartmentPlan, setShowApartmentPlan] = useState(false);
  return (
    <div>

      <div className="building-layout">

        <div className="floor-picker">
          <h3>SELECT YOUR FLOOR</h3>

          <div className="floor-list">
            {Array.from({ length: 14 }, (_, i) => {
              const floor = i + 1;

              return (
                <button
                  key={floor}
                  className={
                    selectedFloor === floor
                      ? "floor-btn active"
                      : "floor-btn"
                  }
                  onClick={() => {
                    setSelectedFloor(floor);
                    setSelectedApartment(null);
                    setShowFloorPlan(false);
                  }}
                >
                  Level {floor}
                </button>
              );
            })}
          </div>

          <div className="selected-floor">
            <span>SELECTED LEVEL</span>
            <h2>Level {selectedFloor}</h2>
            <p>Luxury residences · Tower A & B</p>

            <button
              className="plan-button"
              onClick={() => {
                setShowFloorPlan(true);
                setSelectedApartment(null);
              }}
            >
              VIEW FLOOR PLAN ↗
            </button>
          </div>
        </div>

        <div className="building-view">
          <Canvas camera={{ position: [8, 7, 10], fov: 40 }}>
            <Scene selectedFloor={selectedFloor} />
          </Canvas>
        </div>

      </div>

      {showFloorPlan && (
        <section className="apartment-section">

          <p className="eyebrow">
            LEVEL {selectedFloor} · RESIDENCES
          </p>

          <h2>Choose Your Apartment</h2>

          <p className="apartment-subtitle">
            Explore the available residences on this floor.
          </p>

          <div className="apartment-grid">

            {apartments.map((apt) => (
              <button
                key={apt.id}
                className={
                  selectedApartment?.id === apt.id
                    ? "apartment-card selected"
                    : "apartment-card"
                }
                onClick={() => setSelectedApartment(apt)}
              >
                <span className="apartment-number">
                  APARTMENT {apt.id}
                </span>

                <h3>{apt.name}</h3>

                <p>{apt.area}</p>

                <span
                  className={
                    apt.status === "Available"
                      ? "available"
                      : "sold"
                  }
                >
                  {apt.status}
                </span>
              </button>
            ))}

          </div>

          {selectedApartment && (
            <div className="apartment-details">

              <p className="eyebrow">
                APARTMENT {selectedApartment.id}
              </p>

              <h2>{selectedApartment.name}</h2>

              <div className="apartment-numbers">
                <div>
                  <strong>{selectedApartment.area}</strong>
                  <span>AREA</span>
                </div>

                <div>
                  <strong>{selectedApartment.bedrooms}</strong>
                  <span>BEDROOMS</span>
                </div>

                <div>
                  <strong>{selectedApartment.bathrooms}</strong>
                  <span>BATHROOMS</span>
                </div>

                <div>
                  <strong>{selectedApartment.balconies}</strong>
                  <span>BALCONIES</span>
                </div>
              </div>

              <h3>{selectedApartment.price}</h3>

              <p className={
                selectedApartment.status === "Available"
                  ? "available"
                  : "sold"
              }>
                {selectedApartment.status}
              </p>

              <button
                className="plan-button"
                disabled={selectedApartment.status === "Sold"}
                onClick={() => setShowApartmentPlan(true)}
              >
                VIEW APARTMENT PLAN ↗
              </button>

            </div>
          )}

        </section>
      )}

      {showApartmentPlan && (
        <ApartmentPlan />
      )}

    </div>
  );
}
