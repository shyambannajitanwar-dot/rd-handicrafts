"use client";

import { useMemo, useState } from "react";
import { Search, ShoppingBag, Menu, X, ArrowRight, Heart, Instagram, Leaf, Truck, ShieldCheck, Sparkles } from "lucide-react";

type Product = { id: number; name: string; category: string; price: number; oldPrice: number; image: string; tag: string; description: string };

const products: Product[] = [
  { id: 1, name: "Gulab Bagh Block Print Saree", category: "Block Print", price: 1899, oldPrice: 2499, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85", tag: "Bestseller", description: "A graceful floral-inspired print for everyday elegance." },
  { id: 2, name: "Saanjh Floral Cotton Saree", category: "Floral Prints", price: 2199, oldPrice: 2799, image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=85", tag: "New", description: "Lightweight comfort with a timeless traditional look." },
  { id: 3, name: "Bagru Heritage Print Saree", category: "Bagru", price: 2499, oldPrice: 2999, image: "https://images.unsplash.com/photo-1583391733956-6c78276477e7?auto=format&fit=crop&w=900&q=85", tag: "Handcrafted", description: "Inspired by the rich heritage of Indian hand printing." },
  { id: 4, name: "Sanganeri Gulmohar Saree", category: "Sanganeri", price: 1999, oldPrice: 2599, image: "https://images.unsplash.com/photo-1610189012906-4c2f5e7c7f4b?auto=format&fit=crop&w=900&q=85", tag: "Popular", description: "Delicate motifs and a fresh, versatile palette." },
  { id: 5, name: "Madhuban Garden Cotton Saree", category: "Floral Prints", price: 2299, oldPrice: 2899, image: "https://images.unsplash.com/photo-1610030469668-8e9f641aaf2b?auto=format&fit=crop&w=900&q=85", tag: "Editor's pick", description: "A charming statement piece for festive and casual wear." },
  { id: 6, name: "Rangrez Traditional Print Saree", category: "Block Print", price: 1799, oldPrice: 2299, image: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=900&q=85", tag: "Value pick", description: "An easy-to-style classic with artisanal character." },
];

const categories = ["All Sarees", "Block Print", "Sanganeri", "Bagru", "Floral Prints"];
const money = (n: number) => "₹" + n.toLocaleString("en-IN");

export default function Home() {
  const [active, setActive] = useState("All Sarees");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const visible = useMemo(() => products.filter(p =>
    (active === "All Sarees" || p.category === active) &&
    (p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()))
  ), [active, query]);
  const cartProducts = cart.map(id => products.find(p => p.id === id)!).filter(Boolean);
  const total = cartProducts.reduce((sum, p) => sum + p.price, 0);
  const add = (id: number) => { setCart(v => [...v, id]); setNotice("Added to your bag"); setTimeout(() => setNotice(""), 1800); };
  const remove = (index: number) => setCart(v => v.filter((_, i) => i !== index));

  return (
    <main>
      <div className="announcement">A little tradition, a lot of love · Free shipping on orders above ₹2,999</div>
      <header className="header">
        <button className="icon-btn mobile-menu" aria-label="Open menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
        <a className="brand" href="#"><span className="brand-mark">RD</span><span>HANDICRAFTS<small>INDIAN HAND-PRINTED ELEGANCE</small></span></a>
        <nav className={mobileOpen ? "nav nav-open" : "nav"}>
          <a href="#home" onClick={() => setMobileOpen(false)}>Home</a><a href="#shop" onClick={() => setMobileOpen(false)}>Shop Sarees</a><a href="#story" onClick={() => setMobileOpen(false)}>Our Story</a><a href="#contact" onClick={() => setMobileOpen(false)}>Contact</a>
        </nav>
        <div className="header-actions">
          <label className="search-box"><Search size={17}/><input value={query} onChange={e => {setQuery(e.target.value); document.getElementById("shop")?.scrollIntoView({behavior:"smooth"});}} placeholder="Search sarees"/></label>
          <button className="bag-btn" onClick={() => setCartOpen(true)} aria-label="Open shopping bag"><ShoppingBag size={20}/><span>Bag</span><b>{cart.length}</b></button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span/> ROOTED IN TRADITION, MADE FOR TODAY</p>
          <h1>Wear a story.<br/><em>Feel the craft.</em></h1>
          <p className="hero-text">Celebrate the beauty of Indian hand-printed sarees — thoughtfully curated for the moments that matter and the everyday in between.</p>
          <a className="primary-btn" href="#shop">Explore the collection <ArrowRight size={17}/></a>
          <div className="hero-note"><span className="sun-symbol">✳</span><span>Artisan-inspired prints<br/><b>Timeless Indian elegance</b></span></div>
        </div>
        <div className="hero-image-wrap"><div className="hero-image"></div><div className="round-stamp">MADE WITH<br/>LOVE & CRAFT<br/><span>✳</span></div><div className="hero-caption">THE HANDPRINT EDIT · 2026</div></div>
      </section>

      <section className="promise-strip">
        <div><Leaf/><span><b>Craft-inspired</b><small>Prints with a story</small></span></div><div><Sparkles/><span><b>Thoughtfully picked</b><small>Curated with care</small></span></div><div><Truck/><span><b>Across India</b><small>Delivery to your door</small></span></div><div><ShieldCheck/><span><b>Easy assistance</b><small>Here when you need us</small></span></div>
      </section>

      <section className="shop-section section" id="shop">
        <div className="section-heading"><div><p className="eyebrow">A CURATED SELECTION</p><h2>Find your <em>forever saree.</em></h2></div><p>Beautiful prints, versatile drapes, and a touch of tradition in every detail.</p></div>
        <div className="category-row">{categories.map(c => <button key={c} onClick={() => setActive(c)} className={active === c ? "category active" : "category"}>{c}</button>)}</div>
        <div className="product-grid">{visible.map(p => <article className="product-card" key={p.id}><div className="product-image"><img src={p.image} alt={p.name}/><span className="product-tag">{p.tag}</span><button className="wish" aria-label="Save item"><Heart size={18}/></button><button className="quick-add" onClick={() => add(p.id)}>Add to bag <span>+</span></button></div><div className="product-info"><div><h3>{p.name}</h3><p>{p.category}</p></div><div className="price">{money(p.price)}<del>{money(p.oldPrice)}</del></div></div></article>)}</div>
        {visible.length === 0 && <p className="empty">No sarees match that search. Try another name or category.</p>}
        <p className="catalog-note">Product names, photos and prices shown are sample placeholders. Replace them with your actual catalogue before launch.</p>
      </section>

      <section className="story-section" id="story"><div className="story-image"></div><div className="story-copy"><p className="eyebrow">THE HEART OF RD HANDICRAFTS</p><h2>Tradition is not just worn.<br/><em>It is carried forward.</em></h2><p>We believe every print carries a little piece of India's rich textile story. RD Handicrafts brings hand-printed saree inspiration into a modern wardrobe — celebrating colour, craft and individuality.</p><a href="#contact" className="text-link">Get to know us <ArrowRight size={16}/></a></div></section>

      <section className="newsletter"><p className="eyebrow">A NOTE FROM OUR WORLD</p><h2>Good things are <em>worth sharing.</em></h2><p>Have a question about a saree or want help choosing one? We'd love to hear from you.</p><a className="primary-btn" href="#contact">Talk to our team <ArrowRight size={17}/></a></section>

      <footer id="contact"><div className="footer-main"><div className="footer-brand"><a className="brand light" href="#"><span className="brand-mark">RD</span><span>HANDICRAFTS<small>INDIAN HAND-PRINTED ELEGANCE</small></span></a><p>Celebrating Indian prints, colour and timeless saree style.</p></div><div><h4>EXPLORE</h4><a href="#shop">Shop all sarees</a><a href="#story">Our story</a><a href="#contact">Contact us</a></div><div><h4>GET IN TOUCH</h4><p>Add your WhatsApp number</p><p>Add your email address</p><p>India</p></div><div><h4>FOLLOW ALONG</h4><a href="#contact"><Instagram size={16}/> Instagram</a></div></div><div className="footer-bottom"><span>© 2026 RD Handicrafts. All rights reserved.</span><span>Made with love for Indian craft.</span></div></footer>

      {notice && <div className="toast">{notice} ✓</div>}
      {cartOpen && <div className="overlay" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={e => e.stopPropagation()}><div className="cart-head"><h2>Your bag ({cart.length})</h2><button className="icon-btn" onClick={() => setCartOpen(false)}><X/></button></div>{cartProducts.length ? <><div className="cart-items">{cartProducts.map((p,i)=><div className="cart-item" key={`${p.id}-${i}`}><img src={p.image} alt=""/><div><b>{p.name}</b><p>{money(p.price)}</p><button onClick={() => remove(i)}>Remove</button></div></div>)}</div><div className="cart-total"><span>Subtotal</span><b>{money(total)}</b></div><p className="cart-hint">Shipping and final details can be confirmed at checkout.</p><a className="primary-btn checkout" href={`https://wa.me/919950448001?text=${encodeURIComponent("Hello RD Handicrafts! I'd like to order: " + cartProducts.map(p=>p.name).join(", ") + ". Total: " + money(total))}`} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowRight size={17}/></a></> : <div className="empty-cart"><ShoppingBag size={34}/><p>Your bag is waiting for something beautiful.</p><button className="primary-btn" onClick={() => setCartOpen(false)}>Explore sarees</button></div>}</aside></div>}
    </main>
  );
}
