"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const slides = [
  { src: "/bagru-heritage.webp", alt: "Hands pressing a carved floral wooden block onto cream fabric", title: "Hand block printing" },
  { src: "/bagru-carved-blocks.webp", alt: "Hands carving an intricate floral motif into a wooden printing block", title: "Carved wooden blocks" },
  { src: "/bagru-ink-tray.webp", alt: "A wooden printing block being dipped into a tray of textile dye", title: "Preparing the colours" },
  { src: "/bagru-printed-fabric.webp", alt: "An artisan aligning a printing block on patterned cotton", title: "Printing by hand" },
  { src: "/bagru-drying-textiles.webp", alt: "Hand-block printed fabrics hanging in a sunlit courtyard", title: "Beautiful printed textiles" }
];

export default function HeritageCarousel() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => { if (media.matches) setPlaying(false); };
    change();
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);

  useEffect(() => {
    if (!playing || hovered || focused) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActive(current => {
        const next = (current + 1) % slides.length;
        const image = imageRefs.current[next];
        return image?.complete && image.naturalWidth > 0 ? next : current;
      });
    }, 1800);
    return () => window.clearInterval(timer);
  }, [playing, hovered, focused, active]);

  return (
    <figure className="heritage-figure heritage-carousel" role="region" aria-roledescription="carousel" aria-label="Bagru hand block printing craft illustrations"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false); }}>
      <div className="heritage-carousel-frame">
        {slides.map((slide, index) => (
          <img key={slide.src} ref={node => {imageRefs.current[index] = node;}} className={active === index ? "heritage-slide is-active" : "heritage-slide"}
            src={slide.src} alt={slide.alt} aria-hidden={active !== index} width={1280} height={853}
            loading="eager" fetchPriority={index === 0 ? "high" : "low"} decoding="async" draggable={false}/>
        ))}
      </div>
      <figcaption className="heritage-carousel-footer">
        <span className="heritage-slide-caption">{slides[active].title} <span className="heritage-image-disclaimer">· Illustrative craft image</span></span>
        <div className="heritage-slide-controls">
          {slides.map((slide, index) => <button key={slide.src} type="button" className={"heritage-dot" + (active === index ? " active" : "")}
            aria-label={"Show craft image " + (index + 1) + ": " + slide.title} aria-pressed={active === index} onClick={() => setActive(index)}/>)}
          <button type="button" className="heritage-play" aria-label={playing ? "Pause craft slideshow" : "Play craft slideshow"} onClick={() => setPlaying(value => !value)}>{playing ? <Pause size={15}/> : <Play size={15}/>}</button>
        </div>
      </figcaption>
    </figure>
  );
}
