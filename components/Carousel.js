"use client";

import { Children, useRef } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/Icons";

export default function Carousel({ children, label }) {
  const track = useRef(null);

  const scrollTrack = (direction) => {
    const element = track.current;
    if (!element) return;
    element.scrollBy({ left: direction * element.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="carousel">
      <div className="carousel-track" ref={track} role="list" aria-label={label}>
        {Children.map(children, (child) => (
          <div className="carousel-slide" role="listitem">
            {child}
          </div>
        ))}
      </div>
      <div className="carousel-nav">
        <button type="button" className="round-btn" onClick={() => scrollTrack(-1)} aria-label="Назад">
          <ArrowLeftIcon size={22} />
        </button>
        <button type="button" className="round-btn" onClick={() => scrollTrack(1)} aria-label="Вперёд">
          <ArrowRightIcon size={22} />
        </button>
      </div>
    </div>
  );
}
