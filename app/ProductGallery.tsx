"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Slide = { src: string; label: string };

export default function ProductGallery({ slides, name, href, thumbnails = false }: {
  slides: Slide[];
  name: string;
  href?: string;
  thumbnails?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<number | null>(null);
  const slide = slides[index] ?? slides[0];
  const move = (offset: number) => setIndex(current => (current + offset + slides.length) % slides.length);
  const picture = <img src={slide.src} alt={name + " — " + slide.label + " photo " + (index + 1)} loading={thumbnails ? "eager" : "lazy"} draggable={false} />;
  return <div className={thumbnails ? "gallery gallery-detail" : "gallery gallery-card"} role="region" aria-label={name + " photo gallery"}>
    <div className="gallery-main"
      onTouchStart={e => { touchStart.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        if (touchStart.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStart.current;
        touchStart.current = null;
        if (Math.abs(delta) > 45) move(delta > 0 ? -1 : 1);
      }}
      onKeyDown={e => {
        if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
        if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
      }}
    >
      {href ? <Link href={href} className="gallery-image-link">{picture}</Link> : picture}
      {slides.length > 1 && <>
        <button className="gallery-arrow gallery-prev" aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft size={21} /></button>
        <button className="gallery-arrow gallery-next" aria-label="Next photo" onClick={() => move(1)}><ChevronRight size={21} /></button>
      </>}
      <div className="gallery-counter" aria-live="polite">{index + 1} / {slides.length}</div>
    </div>
    {!thumbnails && <div className="gallery-caption" aria-live="polite">{slide.label}</div>}
    {thumbnails && <div className="gallery-thumbnails" aria-label="Choose photo">
      {slides.map((item, i) => <button key={item.src} type="button" aria-label={"View photo " + (i + 1)} aria-pressed={index === i} onClick={() => setIndex(i)}><img src={item.src} alt="" loading="lazy" /></button>)}
    </div>}
  </div>;
}
