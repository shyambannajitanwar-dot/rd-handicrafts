"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";

type Slide = { src: string; label: string };

export default function ProductGallery({ slides, name, href, thumbnails = false }: {
  slides: Slide[];
  name: string;
  href?: string;
  thumbnails?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [opened,setOpened] = useState(false);
  const touchStart = useRef<number | null>(null);
  const lastSwipe=useRef(0);
  const dialog=useRef<HTMLDialogElement>(null);
  const stage=useRef<HTMLDivElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const slide = slides[index] ?? slides[0];
  const move = (offset: number) => {setIndex(current => (current + offset + slides.length) % slides.length);setZoom(1);};
  useEffect(()=>{
    if(!opened||!stage.current)return;
    const el=stage.current;
    el.scrollLeft=(el.scrollWidth-el.clientWidth)/2;
    el.scrollTop=(el.scrollHeight-el.clientHeight)/2;
  },[zoom,index,opened]);
  useEffect(()=>{
    if(!opened)return;
    const previous=document.body.style.overflow;
    document.body.style.overflow="hidden";
    return ()=>{document.body.style.overflow=previous;};
  },[opened]);
  const open=()=>{
    if(Date.now()-lastSwipe.current<400)return;
    if(dialog.current&&!dialog.current.open){setZoom(1);dialog.current.showModal();setOpened(true);}
  };
  const close=()=>dialog.current?.close();
  const onClosed=()=>{setOpened(false);setZoom(1);trigger.current?.focus();};
  if(!slide)return null;
  const picture = <img src={slide.src} alt={name + " — " + slide.label + (slides.length>1?" photo " + (index + 1):"")} loading={thumbnails ? "eager" : "lazy"} draggable={false} />;
  return <div className={thumbnails ? "gallery gallery-detail"+(slides.length===1?" gallery-single":"") : "gallery gallery-card"} role="region" aria-label={name + " photo gallery"}>
    <div className="gallery-main"
      onTouchStart={e => { touchStart.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        if (touchStart.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStart.current;
        touchStart.current = null;
        if (slides.length>1 && Math.abs(delta) > 45) {lastSwipe.current=Date.now();move(delta > 0 ? -1 : 1);}
      }}
      onKeyDown={e => {
        if(slides.length<2) return;
        if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
        if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
      }}
    >
      {href ? <Link href={href} className="gallery-image-link" onClick={e=>{if(Date.now()-lastSwipe.current<400)e.preventDefault();}}>{picture}</Link> : <button className="gallery-zoom-trigger" type="button" ref={trigger} aria-label={"Enlarge photo of "+name} onClick={open}>{picture}<span className="gallery-zoom-badge"><Maximize2 size={17}/> Zoom</span></button>}
      {slides.length > 1 && <>
        <button type="button" className="gallery-arrow gallery-prev" aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft size={21} /></button>
        <button type="button" className="gallery-arrow gallery-next" aria-label="Next photo" onClick={() => move(1)}><ChevronRight size={21} /></button>
        <div className="gallery-counter" aria-live="polite">{index + 1} / {slides.length}</div>
      </>}
    </div>
    {!thumbnails && <div className="gallery-caption" aria-live="polite">{slide.label}</div>}
    {thumbnails && slides.length>1 && <div className="gallery-thumbnails" aria-label="Choose photo">
      {slides.map((item, i) => <button key={item.src+i} type="button" aria-label={"View photo " + (i + 1)} aria-pressed={index === i} onClick={() => {setIndex(i);setZoom(1);}}><img src={item.src} alt="" loading="lazy" /></button>)}
    </div>}
    {!href&&<dialog ref={dialog} className="image-lightbox" aria-label={"Enlarged photo of "+name} onClose={onClosed} onClick={e=>{if(e.target===dialog.current)close();}} onKeyDown={e=>{if(zoom===1&&slides.length>1){if(e.key==="ArrowLeft"){e.preventDefault();move(-1);}if(e.key==="ArrowRight"){e.preventDefault();move(1);}}}}>
      {opened&&<div className="lightbox-inner">
        <div className="lightbox-header"><div><strong>{name}</strong><span>{slides.length>1?slide.label+" · "+(index+1)+" / "+slides.length:"Product photo"}</span></div><button type="button" className="lightbox-icon" aria-label="Close enlarged photo" onClick={close} autoFocus><X size={23}/></button></div>
        <div ref={stage} className={"lightbox-stage"+(zoom>1?" is-zoomed":"")} tabIndex={0} aria-label="Product photo. Scroll to explore the enlarged image.">
          <img src={slide.src} alt={name+" — "+slide.label} style={zoom>1?{width:(zoom*100)+"%",maxWidth:"none",maxHeight:"none"}:undefined} draggable={false}/>
        </div>
        <div className="lightbox-controls">
          {slides.length>1&&<button type="button" className="lightbox-icon" aria-label="Previous enlarged photo" onClick={()=>move(-1)}><ChevronLeft size={21}/></button>}
          <button type="button" className="lightbox-icon" aria-label="Zoom out" disabled={zoom===1} onClick={()=>setZoom(v=>Math.max(1,v-1))}><ZoomOut size={21}/></button>
          <button type="button" className="lightbox-reset" onClick={()=>setZoom(1)} aria-label="Reset zoom">{zoom}×</button>
          <button type="button" className="lightbox-icon" aria-label="Zoom in" disabled={zoom===3} onClick={()=>setZoom(v=>Math.min(3,v+1))}><ZoomIn size={21}/></button>
          {slides.length>1&&<button type="button" className="lightbox-icon" aria-label="Next enlarged photo" onClick={()=>move(1)}><ChevronRight size={21}/></button>}
        </div>
        <p className="lightbox-hint">{zoom>1?"Scroll the image to inspect the fabric and print.":"Zoom in to inspect the fabric and print."}</p>
      </div>}
    </dialog>}
  </div>;
}
