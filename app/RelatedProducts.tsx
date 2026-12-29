"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, ArrowRight, Plus } from "lucide-react";
import { type Product } from "./products";
import { collectionOf, getCollection } from "./collections";
import ProductCard from "./ProductCard";
import { useStore } from "./StoreShell";
export function DetailActions({product}:{product:Product}) {
  const {wishlist,toggleWish,add}=useStore();
  const saved=wishlist.includes(product.id);
  return <div className="detail-actions">
    {!product.variants&&<button onClick={()=>add(product.id)} type="button" className="detail-add"><Plus size={17}/> Add to bag</button>}
    <button type="button" className="detail-add" aria-pressed={saved} onClick={()=>toggleWish(product.id)}><Heart size={17} fill={saved?"currentColor":"none"}/>{saved?"Saved to wishlist":"Save to wishlist"}</button>
  </div>;
}
export default function RelatedProducts({id}:{id:number}) {
  const {products}=useStore();
  const [recent,setRecent]=useState<number[]>([]);
  const product=products.find(p=>p.id===id);
  const slug=product?collectionOf(product):"";
  const related=products.filter(p=>p.id!==id&&collectionOf(p)===slug).slice(0,4);
  useEffect(()=>{try{const stored:unknown=JSON.parse(localStorage.getItem("rd-recent")??"[]");const ids=Array.isArray(stored)?stored.filter((v):v is number=>typeof v==="number"&&v!==id&&products.some(p=>p.id===v)):[];setRecent(ids.slice(0,4));localStorage.setItem("rd-recent",JSON.stringify([id,...ids].slice(0,12)));}catch{}},[id,products]);
  return <div className="related-sections">
    {related.length>0&&<section className="featured-section section"><div className="section-heading collection-heading"><h2>You may also like</h2><Link href={"/collections/"+slug} className="collection-link">{getCollection(slug)?.title}<ArrowRight size={16}/></Link></div><div className="product-grid">{related.map(p=><ProductCard key={p.id} product={p}/>)}</div></section>}
    {recent.length>0&&<section className="featured-section section"><div className="section-heading collection-heading"><h2>Recently viewed</h2></div><div className="product-grid">{recent.flatMap(id=>{const p=products.find(p=>p.id===id);return p?[<ProductCard key={id} product={p}/>]:[]})}</div></section>}
  </div>;
}

