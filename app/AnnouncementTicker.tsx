"use client";

import { useState } from "react";
import { MessageCircle, Pause, Play } from "lucide-react";

function AnnouncementMessage({ duplicate = false }: { duplicate?: boolean }) {
  return <span className={"announcement-message" + (duplicate ? " announcement-duplicate" : "")} aria-hidden={duplicate || undefined}>
    <span>Proudly from Bagru, Jaipur, Rajasthan</span><span aria-hidden="true" className="announcement-separator">·</span>
    <span>Free delivery across India</span><span aria-hidden="true" className="announcement-separator">·</span>
    <a href="https://wa.me/918932071373" target="_blank" rel="noreferrer" tabIndex={duplicate ? -1 : 0}><MessageCircle size={14} aria-hidden="true"/> WhatsApp: +91 89320 71373</a><span aria-hidden="true" className="announcement-separator announcement-end">·</span>
  </span>;
}

export default function AnnouncementTicker() {
  const [paused, setPaused] = useState(false);
  return <div className={"announcement announcement-ticker" + (paused ? " announcement-paused" : "")}>
    <div className="announcement-window">
      <div className="announcement-track">
        <div className="announcement-group"><AnnouncementMessage/><AnnouncementMessage duplicate/></div>
        <div className="announcement-group announcement-copy" aria-hidden="true"><AnnouncementMessage duplicate/><AnnouncementMessage duplicate/></div>
      </div>
    </div>
    <button type="button" className="announcement-toggle" onClick={() => setPaused(value => !value)} aria-label={paused ? "Resume announcement motion" : "Pause announcement motion"}>{paused ? <Play size={13}/> : <Pause size={13}/>}</button>
  </div>;
}
