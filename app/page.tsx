
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search, ShoppingBag, Menu, X, ArrowRight, Heart,
  Instagram, Leaf, Truck, ShieldCheck, Sparkles
} from "lucide-react";
import { products } from "./products";
import ProductGallery from "./ProductGallery";

const categories = ["All Products", "Sarees", "Short Kurtis", "Suits"];
const money = (n: number) => "₹" + n.toLocaleString("en-IN");

// Interleave the three collections in a stable order. Category filters retain
// their original order, and a reload will not rearrange the catalog.
const mixedProducts = (() => {
  const groups = {
    Sarees: products.filter(p => p.category === "Sarees"),
    "Short Kurtis": products.filter(p => p.category === "Short Kurtis"),
    Suits: products.filter(p => p.category === "Suits"),
  };
  const order = ["Sarees", "Suits", "Sarees", "Short Kurtis", "Sarees", "Suits", "Sarees", "Suits", "Sarees"] as const;
  const result: typeof products = [];
  while (Object.values(groups).some(group => group.length > 0)) {
    for (const category of order) {
      const product = groups[category].shift();
      if (product) result.push(product);
    }
  }
  return result;
})();


export default function Home() {
  const [active, setActive] = useState("All Products");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const visible = useMemo(() => (active === "All Products" ? mixedProducts : products).filter(p =>
    (active === "All Products" || p.category === active) &&
    (p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()) ||
      p.variants?.some(variant => variant.name.toLowerCase().includes(query.toLowerCase())))
  ), [active, query]);

  const cartProducts = cart.map(id => products.find(p => p.id === id)!).filter(Boolean);
  const total = cartProducts.reduce((sum, p) => sum + p.price, 0);

  const add = (id: number) => {
    setCart(v => [...v, id]);
    setNotice("Added to your bag");
    setTimeout(() => setNotice(""), 1800);
  };

  const remove = (index: number) =>
    setCart(v => v.filter((_, i) => i !== index));

  return (
    <main>
      <div className="announcement">
        A little tradition, a lot of love · Free delivery on all listed products
      </div>

      <header className="header">
        <button className="icon-btn mobile-menu" aria-label="Open menu" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X /> : <Menu />}
        </button>

        <a className="brand" href="/">
          <img
            src="/rd-handicrafts-logo.png"
            alt="RD Handicrafts"
            style={{ width: 65, height: 65, objectFit: "contain", borderRadius: "50%" }}
          />
          <span>
            HANDICRAFTS
            <small>INDIAN HAND-PRINTED ELEGANCE</small>
          </span>
        </a>

        <nav className={mobileOpen ? "nav nav-open" : "nav"}>
          <a href="#home" onClick={() => setMobileOpen(false)}>Home</a>
          <a href="#shop" onClick={() => setMobileOpen(false)}>Shop</a>
          <a href="#story" onClick={() => setMobileOpen(false)}>Our Story</a>
          <a href="#contact" onClick={() => setMobileOpen(false)}>Contact</a>
        </nav>

        <div className="header-actions">
          <label className="search-box">
            <Search size={17} />
            <input
              value={query}
              onChange={e => {
                setQuery(e.target.value);
                document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
              }}
              placeholder="Search products"
            />
          </label>

          <button className="bag-btn" onClick={() => setCartOpen(true)} aria-label="Open shopping bag">
            <ShoppingBag size={20} />
            <span>Bag</span>
            <b>{cart.length}</b>
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span /> ROOTED IN TRADITION, MADE FOR TODAY</p>
          <h1>Wear a story.<br /><em>Feel the craft.</em></h1>
          <p className="hero-text">
            Celebrate the beauty of Indian hand-printed sarees, short jackets and linen suits — thoughtfully curated for the moments that matter and the everyday in between.
          </p>
          <a className="primary-btn" href="#shop">
            Explore the collection <ArrowRight size={17} />
          </a>
          <div className="hero-note">
            <span className="sun-symbol">✳</span>
            <span>Artisan-inspired prints<br /><b>Timeless Indian elegance</b></span>
          </div>
        </div>

        <div className="hero-image-wrap">
          <div className="hero-image"></div>
          <div className="round-stamp">MADE WITH<br />LOVE & CRAFT<br /><span>✳</span></div>
          <div className="hero-caption">THE HANDPRINT EDIT · 2026</div>
        </div>
      </section>

      <section className="promise-strip">
        <div><Leaf /><span><b>Craft-inspired</b><small>Prints with a story</small></span></div>
        <div><Sparkles /><span><b>Thoughtfully picked</b><small>Curated with care</small></span></div>
        <div><Truck /><span><b>Across India</b><small>Delivery to your door</small></span></div>
        <div><ShieldCheck /><span><b>Easy assistance</b><small>Here when you need us</small></span></div>
      </section>

      <section className="shop-section section" id="shop">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A CURATED SELECTION</p>
            <h2>Shop our <em>collection.</em></h2>
          </div>
          <p>Discover hand-printed styles by colour, design and collection.</p>
        </div>

        <div className="category-row">
          {categories.map(c => (
            <button key={c} aria-pressed={active === c} onClick={() => setActive(c)} className={active === c ? "category active" : "category"}>
              {c}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {visible.map(p => (
            <article className="product-card" key={p.id}>
              <div className="product-image">
                {p.variants ? <ProductGallery
                  slides={p.variants.flatMap(variant => variant.images.map(src => ({src, label: variant.name})))}
                  href={"/products/" + p.id}
                  name={p.name}
                /> : <Link href={"/products/" + p.id} style={{ display: "block", width: "100%" }}>
                  <img src={p.image} alt={p.name} />
                </Link>}
                <span className="product-tag">{p.tag}</span>
                <button className="wish" aria-label="Save item"><Heart size={18} /></button>
                {p.variants ? <Link className="quick-add choose-variant" href={"/products/" + p.id}>
                  Choose design &amp; size <ArrowRight size={15} />
                </Link> : <button className="quick-add" onClick={() => add(p.id)}>
                  Add to bag <span>+</span>
                </button>}
              </div>

              <div className="product-info">
                <div>
                  <h3>
                    <Link href={`/products/${p.id}`} style={{ color: "inherit", textDecoration: "none" }}>
                      {p.name}
                    </Link>
                  </h3>
                  <p>{p.category}{p.variants ? " · " + p.variants.length + " designs" : ""}</p>
                </div>
                <div className="price">{money(p.price)}{p.oldPrice > p.price && <del>{money(p.oldPrice)}</del>}</div>
              </div>
            </article>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="empty">{active === "Suits" && !products.some(p => p.category === "Suits") ? "Our suit collection is coming soon." : "No products match that search. Try another name or category."}</p>
        )}
        {visible.length > 0 && <p className="catalog-note">{visible.length} {visible.length === 1 ? "product" : "products"} available</p>}
      </section>

      <section className="story-section" id="story">
        <div className="story-image"></div>
        <div className="story-copy">
          <p className="eyebrow">THE HEART OF RD HANDICRAFTS</p>
          <h2>Tradition is not just worn.<br /><em>It is carried forward.</em></h2>
          <p>
            We believe every print carries a little piece of India's rich textile story. RD Handicrafts brings traditional hand-printed textiles into a modern wardrobe — celebrating colour, craft and individuality.
          </p>
          <a href="#contact" className="text-link">Get to know us <ArrowRight size={16} /></a>
        </div>
      </section>

      <section className="newsletter">
        <p className="eyebrow">A NOTE FROM OUR WORLD</p>
        <h2>Good things are <em>worth sharing.</em></h2>
        <p>Have a question about a product or want help choosing one? We'd love to hear from you.</p>
        <a className="primary-btn" href="#contact">Talk to our team <ArrowRight size={17} /></a>
      </section>

      <footer id="contact">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand light" href="/">
              <img
                src="/rd-handicrafts-logo.png"
                alt="RD Handicrafts"
                style={{ width: 75, height: 75, objectFit: "contain", borderRadius: "50%" }}
              />
              <span>
                HANDICRAFTS
                <small>INDIAN HAND-PRINTED ELEGANCE</small>
              </span>
            </a>
            <p>Celebrating Indian prints, colour and timeless style.</p>
          </div>

          <div>
            <h4>EXPLORE</h4>
            <a href="#shop">Shop all products</a>
            <a href="#story">Our story</a>
            <a href="#contact">Contact us</a>
          </div>

          <div>
            <h4>GET IN TOUCH</h4>
            <p>WhatsApp: +91 99504 48001</p>
            <a href="mailto:rahuldevpandit61@gmail.com">rahuldevpandit61@gmail.com</a>
            <p>India</p>
          </div>

          <div>
            <h4>FOLLOW ALONG</h4>
            <a href="#contact"><Instagram size={16} /> Instagram</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 RD Handicrafts. All rights reserved.</span>
          <span>Made with love for Indian craft.</span>
        </div>
      </footer>

      {notice && <div className="toast">{notice} ✓</div>}

      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <aside className="cart-drawer" onClick={e => e.stopPropagation()}>
            <div className="cart-head">
              <h2>Your bag ({cart.length})</h2>
              <button className="icon-btn" onClick={() => setCartOpen(false)}><X /></button>
            </div>

            {cartProducts.length ? (
              <>
                <div className="cart-items">
                  {cartProducts.map((p, i) => (
                    <div className="cart-item" key={`${p.id}-${i}`}>
                      <img src={p.image} alt="" />
                      <div>
                        <b>{p.name}</b>
                        <p>{money(p.price)}</p>
                        <button onClick={() => remove(i)}>Remove</button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-total">
                  <span>Subtotal</span>
                  <b>{money(total)}</b>
                </div>
                <p className="cart-hint">Free delivery on listed products. Confirm final details on WhatsApp.</p>
                <a
                  className="primary-btn checkout"
                  href={`https://wa.me/919950448001?text=${encodeURIComponent("Hello RD Handicrafts! I'd like to order: " + cartProducts.map(p => p.name).join(", ") + ". Total: " + money(total) + ". Delivery: FREE")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Enquire on WhatsApp <ArrowRight size={17} />
                </a>
              </>
            ) : (
              <div className="empty-cart">
                <ShoppingBag size={34} />
                <p>Your bag is waiting for something beautiful.</p>
                <button className="primary-btn" onClick={() => setCartOpen(false)}>Explore products</button>
              </div>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}
