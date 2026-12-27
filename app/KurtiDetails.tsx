"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Truck, PackageCheck, MessageCircle } from "lucide-react";
import ProductGallery from "./ProductGallery";
import { DetailActions } from "./RelatedProducts";
import { kurtiSizes, type KurtiSize, type Product } from "./products";

export default function KurtiDetails({ product }: { product: Product }) {
  const variants = product.variants!;
  const [selected, setSelected] = useState(0);
  const [size, setSize] = useState<KurtiSize | "">("");
  const variant = variants[selected];
  const available = variant.sizes ?? kurtiSizes.map(s => s.label);
  const changeDesign = (index: number) => {
    setSelected(index);
    setSize("");
  };
  const selectedBust = kurtiSizes.find(s => s.label === size)?.bust;
  const message = "Hello RD Handicrafts! I want to order " + product.name + ".\n\nDesign: " + variant.name + "\nSize: " + size + " (Bust " + selectedBust + ")\nPrice: ₹" + product.price + "\nDelivery: FREE\nProduct Link: https://rd-handicrafts.vercel.app/products/" + product.id + "\n\nPlease confirm availability and share order details.";

  return <main className="kurti-detail-page">
    <Link className="kurti-back" href="/collections/short-kurtis"><ArrowLeft size={17} /> Back to collection</Link>
    <div className="kurti-detail-grid">
      <div className="kurti-photos">
        <ProductGallery key={selected} name={product.name} slides={variant.images.map(src => ({src, label: variant.name}))} thumbnails />
      </div>
      <div className="kurti-details">
        <p className="kurti-eyebrow">RD HANDICRAFTS · WINTER SPECIAL</p>
        <h1>{product.name}</h1>
        <div className="kurti-prices">
          <span className="kurti-current-price">₹{product.price.toLocaleString("en-IN")}</span>
          <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
          <span className="kurti-save">Save ₹{product.oldPrice - product.price}</span>
        </div>
        <div className="kurti-perks"><span><Truck size={17} /> Free delivery</span><span><PackageCheck size={17} /> Ready to dispatch</span></div>
        <div className="kurti-option">
          <h2>Choose design <span>{variant.name}</span></h2>
          <div className="kurti-variants">
            {variants.map((v, i) => <button key={v.name} type="button" aria-pressed={selected === i} className={selected === i ? "selected" : ""} onClick={() => changeDesign(i)}>
              <img src={v.images[0]} alt="" />
              <span>{v.name}</span>
              {selected === i && <Check size={16} className="variant-check" />}
            </button>)}
          </div>
        </div>
        <div className="kurti-option">
          <h2>Size <span>{size ? size + " · Bust " + selectedBust : "Choose your size"}</span></h2>
          <div className="kurti-sizes">
            {kurtiSizes.map(s => <button key={s.label} type="button" disabled={!available.includes(s.label)} aria-pressed={size === s.label} onClick={() => setSize(s.label)}>{s.label}</button>)}
          </div>
          <p className="kurti-hint">{variant.sizes ? "Available sizes shown for this design." : "Size availability will be confirmed on WhatsApp."}</p>
        </div>
        {size ? <a className="kurti-order" target="_blank" rel="noreferrer" href={"https://wa.me/919950448001?text=" + encodeURIComponent(message)}><MessageCircle size={20} /> Order on WhatsApp</a> : <button className="kurti-order" disabled type="button"><MessageCircle size={20} /> Select a size to order</button>}
        <DetailActions product={product}/>
        <section className="kurti-description">
          <h2>Product details</h2>
          <p>{product.description}</p>
          <dl>
            <div><dt>Outer fabric</dt><dd>60×60 cotton cambric (super quality)</dd></div>
            <div><dt>Inner fabric (asthar)</dt><dd>Cotton flex</dd></div>
            <div><dt>Construction</dt><dd>Two layers · two pockets</dd></div>
            <div><dt>Length</dt><dd>27 inches</dd></div>
          </dl>
        </section>
        <section className="kurti-description">
          <h2>Size chart</h2>
          <table className="kurti-size-chart">
            <thead><tr><th>Size</th><th>Bust (inches)</th></tr></thead>
            <tbody>{kurtiSizes.map(s => <tr key={s.label}><td>{s.label}</td><td>{s.bust}</td></tr>)}</tbody>
          </table>
          <p className="kurti-hint">Confirm measurements and availability before placing your order.</p>
        </section>
      </div>
    </div>
  </main>;
}
