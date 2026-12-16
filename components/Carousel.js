"use client";

import { useRef } from "react";
import ProductCard from "@/components/ProductCard";

export default function Carousel({ products }) {
  const trackRef = useRef(null);

  const scrollBy = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.querySelector(".carousel-slide");
    const step = slide ? slide.offsetWidth + 18 : 300;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  if (!products.length) return null;

  return (
    <div className="carousel">
      <div className="carousel-track" ref={trackRef}>
        {products.map((product) => (
          <div className="carousel-slide" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
      <div className="carousel-controls">
        <button
          type="button"
          className="carousel-btn"
          onClick={() => scrollBy(-1)}
          aria-label="Назад"
        >
          ←
        </button>
        <button
          type="button"
          className="carousel-btn"
          onClick={() => scrollBy(1)}
          aria-label="Вперёд"
        >
          →
        </button>
      </div>
    </div>
  );
}
