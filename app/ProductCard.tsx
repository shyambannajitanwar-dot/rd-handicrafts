"use client";
import Link from "next/link";
import { Heart, ArrowRight, Plus, MessageCircle } from "lucide-react";
import ProductGallery from "./ProductGallery";
import { type Product } from "./products";
import { fabricOf, money } from "./collections";
import { useStore } from "./StoreShell";
import { buyNowUrl } from "./order";

export default function ProductCard({product:p}:{product:Product}) {
  const {wishlist,toggleWish,add}=useStore();
  const saved=wishlist.includes(p.id);
  const discount=p.oldPrice>p.price?Math.round((1-p.price/p.oldPrice)*100):0;
  return <article className="product-card">
    <div className="product-image">
      {p.variants?<ProductGallery slides={p.variants.flatMap(v=>v.images.map(src=>({src,label:v.name})))} href={"/products/"+p.id} name={p.name}/>:p.images&&p.images.length>1?<ProductGallery slides={p.images.map(src=>({src,label:p.name}))} href={"/products/"+p.id} name={p.name}/>:<Link href={"/products/"+p.id}><img src={p.image} alt={p.name} loading="lazy" decoding="async"/></Link>}
      {discount>0&&<span className="product-tag discount-tag">{discount}% OFF</span>}
      <button type="button" className={"wish"+(saved?" saved":"")} aria-label={saved?"Remove "+p.name+" from wishlist":"Save "+p.name+" to wishlist"} aria-pressed={saved} onClick={()=>toggleWish(p.id)}><Heart size={18} fill={saved?"currentColor":"none"}/></button>
    </div>
    <div className="product-info">
      <div><p className="product-material">{fabricOf(p)}{p.variants?" · "+p.variants.length+" designs":""}</p><h3><Link href={"/products/"+p.id}>{p.name}</Link></h3></div>
      <div className="price">{money(p.price)}{p.oldPrice>p.price&&<del>{money(p.oldPrice)}</del>}</div>
    </div>
    {p.variants?<Link className="card-buy card-buy-variant" href={"/products/"+p.id}>Buy now · choose size <ArrowRight size={15}/></Link>:<div className="card-purchase-actions"><button type="button" className="card-bag" onClick={()=>add(p.id)} aria-label={"Add "+p.name+" to bag"}><Plus size={15}/> <span>Add to bag</span></button><a className="card-buy" href={buyNowUrl(p)} target="_blank" rel="noreferrer" aria-label={"Buy "+p.name+" now on WhatsApp"}><MessageCircle size={15}/> Buy now</a></div>}
  </article>;
}

