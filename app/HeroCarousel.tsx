"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { type Product } from "./products";

const slides = [
  { title: "Discover our hand-printed collections", ids: [6, 91, 58, 54, 90], collage: true },
  { title: "New arrival · Maheswari silk", ids: [104, 89], collage: false },
  { title: "Linen suit sets", ids: [67, 82], collage: false },
  { title: "Winter short jackets", ids: [54, 55], collage: false },
  { title: "Everyday cotton sarees", ids: [3, 46], collage: false },
];

export default function HeroCarousel({products}:{products:Product[]}) {
  const slideData=slides.map(slide=>({...slide,products:slide.ids.map(id=>products.find(p=>p.id===id)).filter((p):p is Product=>Boolean(p))}));
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);
  const swiped = useRef(false);
  const move = (offset: number) => setActive(i => (i + offset + slides.length) % slides.length);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) setPlaying(false);
    const onChange = () => { if (reduced.matches) setPlaying(false); };
    reduced.addEventListener("change", onChange);
    return () => reduced.removeEventListener("change", onChange);
  }, []);
  useEffect(() => {
    const node = carouselRef.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.35), { threshold: [0, 0.35] });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || hovered || focused || !visible) return;
    const timer = window.setInterval(() => setActive(i => (i + 1) % slides.length), 4500);
    return () => window.clearInterval(timer);
  }, [playing, hovered, focused, active, visible]);

  return (
    <div ref={carouselRef} className="hero-carousel" role="region" aria-roledescription="carousel" aria-label="Featured product collections"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false); }}>
      <div className="hero-carousel-frame"
        onTouchStart={e => { touchStart.current = e.touches[0].clientX; swiped.current = false; }}
        onTouchEnd={e => {
          if (touchStart.current === null) return;
          const delta = e.changedTouches[0].clientX - touchStart.current;
          touchStart.current = null;
          if (Math.abs(delta) > 40) { swiped.current = true; move(delta > 0 ? -1 : 1); }
        }}
        onClickCapture={e => { if (swiped.current) { e.preventDefault(); swiped.current = false; } }}>
        <div className="hero-slides" style={{transform: "translateX(-" + active * 100 + "%)"}}>
          {slideData.map((slide, index) => (
            <div key={slide.title} className={slide.collage ? "hero-slide hero-collage" : "hero-slide hero-pair"}
              role="group" aria-label={(index + 1) + " of " + slides.length + ": " + slide.title} aria-hidden={active !== index}>
              {slide.products.map((product, i) => <Link key={product.id} className={slide.collage && i === 0 ? "hero-photo hero-lead-photo" : "hero-photo"}
                href={"/products/" + product.id} tabIndex={active === index ? 0 : -1}>
                <img src={product.image} alt={product.name} loading="lazy" fetchPriority="auto" decoding="async" draggable={false} />
              </Link>)}
            </div>
          ))}
        </div>
        <button className="hero-arrow hero-prev" type="button" onClick={() => move(-1)} aria-label="Previous featured slide"><ChevronLeft size={21}/></button>
        <button className="hero-arrow hero-next" type="button" onClick={() => move(1)} aria-label="Next featured slide"><ChevronRight size={21}/></button>
      </div>
      <div className="hero-carousel-footer">
        <span className="hero-slide-title" aria-live={playing ? "off" : "polite"}>{slides[active].title}</span>
        <div className="hero-slide-controls">
          {slides.map((slide, i) => <button type="button" key={slide.title} className={i === active ? "hero-dot active" : "hero-dot"} aria-label={"Show slide " + (i + 1) + ": " + slide.title} aria-pressed={i === active} onClick={() => setActive(i)}/>)}
          <button type="button" className="hero-play" aria-label={playing ? "Pause featured slideshow" : "Play featured slideshow"} onClick={() => setPlaying(p => !p)}>{playing ? <Pause size={16}/> : <Play size={16}/>}</button>
        </div>
      </div>
    </div>
  );
}

