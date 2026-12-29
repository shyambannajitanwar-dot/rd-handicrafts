"use client";
import { useState, type FormEvent } from "react";
import { Star, MessageCircle, ArrowRight } from "lucide-react";
import type { Product } from "./products";

export default function CustomerReviews({product}:{product?:Product}) {
  const [rating,setRating]=useState(0);
  const [review,setReview]=useState("");
  const [notice,setNotice]=useState("");
  const [formOpen,setFormOpen]=useState(false);
  function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(!rating||review.trim().length<10)return;
    const text=["Hello RD Handicrafts! I would like to share my review.",product?"Product: "+product.name:"Store: RD Handicrafts",product?"Product Link: https://rd-handicrafts.vercel.app/products/"+product.id:"","Rating: "+rating+"/5","My feedback: "+review.trim()].filter(Boolean).join("\n");
    window.open("https://wa.me/918932071373?text="+encodeURIComponent(text),"_blank","noopener,noreferrer");
    setNotice("Please send the draft in WhatsApp to share your review. Reviews are checked before publication.");
  }
  return <section className={"customer-reviews"+(product?" product-review-section":"")} id="reviews" aria-labelledby="reviews-title">
    <div className="review-intro">
      <div className="review-symbol"><MessageCircle size={27}/></div>
      <h2 id="reviews-title">Customer reviews</h2>
      <p>{product?"No published reviews for this design yet.":"No customer reviews have been published yet."} Purchased from us? We'd love to hear about your experience.</p>
      <button type="button" className="review-toggle" aria-expanded={formOpen} aria-controls="review-form" onClick={()=>setFormOpen(v=>!v)}>{formOpen?"Close review form":"Write a review"} <ArrowRight size={17}/></button>
    </div>
    {formOpen&&<form id="review-form" className="review-form" onSubmit={submit}>
      <fieldset><legend>Your rating</legend><div className="review-stars">{[1,2,3,4,5].map(n=><label className={rating>=n?"filled":""} key={n}><input type="radio" name="review-rating" value={n} required checked={rating===n} onChange={()=>setRating(n)} aria-label={n+" out of 5 stars"}/><Star size={28} fill={rating>=n?"currentColor":"none"} aria-hidden="true"/></label>)}</div></fieldset>
      <label htmlFor="review-message">Your review</label>
      <textarea id="review-message" rows={4} placeholder="Share your experience with the fabric, print or service…" minLength={10} maxLength={800} value={review} onChange={e=>{setReview(e.target.value);setNotice("");}} required/>
      <p className="review-privacy">Feedback is sent privately on WhatsApp for review. It is not automatically published. Please avoid including personal or payment details.</p>
      <button className="primary-btn" type="submit" disabled={!rating||review.trim().length<10}><MessageCircle size={17}/> Share review on WhatsApp</button>
      {notice&&<p role="status" className="review-notice">{notice}</p>}
    </form>}
  </section>;
}
