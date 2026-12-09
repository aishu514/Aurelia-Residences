"use client";

import { useRef, useState } from "react";

const rooms = [
  {
    name: "Living Room",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=2000",
  },
  {
    name: "Master Bedroom",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=2000",
  },
];

export default function RoomTour() {
  const [selectedRoom, setSelectedRoom] = useState(0);
  const [position, setPosition] = useState(50);
  const dragStart = useRef(null);

  const handlePointerDown = (e) => {
    dragStart.current = {
      x: e.clientX,
      position: position,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragStart.current) return;

    const difference = e.clientX - dragStart.current.x;
    const newPosition = dragStart.current.position - difference / 8;

    setPosition(Math.max(0, Math.min(100, newPosition)));
  };

  const handlePointerUp = () => {
    dragStart.current = null;
  };

  return (
    <section className="room-tour" id="room-tour">
      <p className="eyebrow">EXPERIENCE THE INTERIORS</p>

      <h2>Explore Every Corner.</h2>

      <p className="tour-description">
        Discover the beauty of Aurelia's luxury interiors.
        Drag the image to explore.
      </p>

      <div className="room-tabs">
        {rooms.map((room, index) => (
          <button
            key={room.name}
            className={
              selectedRoom === index ? "room-tab active" : "room-tab"
            }
            onClick={() => {
              setSelectedRoom(index);
              setPosition(50);
            }}
          >
            {room.name}
          </button>
        ))}
      </div>

      <div
        className="panorama-view"
        style={{
          backgroundImage: `url(${rooms[selectedRoom].image})`,
          backgroundPosition: `${position}% center`,
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className="tour-label">
          360° ROOM EXPERIENCE
        </div>
        <div className="drag-hint">
          ↔ DRAG TO EXPLORE
        </div>
      </div>
    </section>
  );
}