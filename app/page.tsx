import Link from "next/link";
import { ArrowRight, Leaf, Truck, ShieldCheck, Sparkles } from "lucide-react";
import { products } from "./products";
import { categoryTiles, getCollection, money } from "./collections";
import ProductCard from "./ProductCard";
import HeroCarousel from "./HeroCarousel";

function Featured({slug,label,title,limit=4}:{slug:string;label?:string;title:string;limit?:number}) {
  const collection=getCollection(slug)!;
  const selection=products.filter(collection.test).slice(0,limit);
  return <section className="featured-section section">
    <div className="section-heading collection-heading"><div>{label&&<p className="eyebrow">{label}</p>}<h2>{title}</h2></div><Link className="collection-link" href={"/collections/"+slug}>View collection <ArrowRight size={16}/></Link></div>
    <div className="product-grid">{selection.map(p=><ProductCard key={p.id} product={p}/>)}</div>
  </section>;
}
export default function Home(){
  return <main>
    <section className="heritage-hero" id="home" aria-labelledby="heritage-title">
      <div className="heritage-copy">
        <p className="heritage-location"><span/> BAGRU · JAIPUR · RAJASTHAN</p>
        <h1 id="heritage-title">From the heart<br className="heritage-break"/> of Bagru.</h1>
        <p className="heritage-subtitle">A tradition in every print.</p>
        <p className="heritage-description">Welcome to RD Handicrafts, rooted in Bagru, Jaipur — known for its traditional hand block printing. Celebrate the beauty of Indian textiles, one print at a time.</p>
        <div className="heritage-actions">
          <Link className="primary-btn" href="/collections/all">Explore our collections <ArrowRight size={17}/></Link>
          <a className="heritage-story-link" href="#story">Discover Bagru <ArrowRight size={15}/></a>
        </div>
      </div>
      <figure className="heritage-figure">
        <img src="/bagru-heritage.webp" alt="Illustration of hands pressing a carved wooden floral block onto cream fabric in a traditional printing workshop" width={1280} height={853} loading="eager" fetchPriority="high" decoding="async"/>
        <figcaption>Hand block printing · Illustrative craft image</figcaption>
      </figure>
    </section>
    <section className="hero collection-feature" id="featured">
      <div className="hero-copy">
        <p className="eyebrow">DISCOVER OUR COLLECTIONS</p>
        <h2>Wear a story.<br/><em>Feel the craft.</em></h2>
        <p className="hero-text">Explore hand-printed cotton and Maheswari silk sarees, short jackets and linen suit sets, beautifully curated for every occasion.</p>
        <a className="primary-btn" href="#shop">Shop by category <ArrowRight size={17}/></a>
      </div>
      <HeroCarousel/>
    </section>
    <section className="category-showcase section" id="shop">
      <div className="section-heading collection-heading"><div><h2>Shop by category</h2></div><Link href="/collections/all" className="collection-link">All products <ArrowRight size={16}/></Link></div>
      <div className="category-tiles">{categoryTiles.map(c=>{
        const items=products.filter(c.test);const photo=products.find(p=>p.id===c.imageId)??items[0];
        return <Link className="category-tile" key={c.slug} href={"/collections/"+c.slug}><div className="category-photo"><img src={photo.image} alt={c.title} loading="lazy"/></div><div className="category-copy"><span><h3>{c.title}</h3><small>{items.length} designs · From {money(Math.min(...items.map(p=>p.price)))}</small></span><ArrowRight size={20}/></div></Link>;
      })}</div>
    </section>
    <section className="promise-strip">
      <div><Leaf/><span><b>Craft-inspired</b><small>Prints with a story</small></span></div>
      <div><Sparkles/><span><b>Thoughtfully picked</b><small>Curated with care</small></span></div>
      <div><Truck/><span><b>Free delivery</b><small>Across India</small></span></div>
      <div><ShieldCheck/><span><b>Easy assistance</b><small>Here when you need us</small></span></div>
    </section>
    <Featured slug="maheswari-silk-sarees" label="NEW ARRIVALS" title="Maheswari silk sarees"/>
    <Featured slug="cotton-sarees" title="Everyday cotton sarees"/>
    <Featured slug="short-kurtis" label="WINTER COLLECTION" title="Short kurtis & jackets" limit={2}/>
    <Featured slug="linen-suits" title="Linen suit sets"/>
    <div className="shop-all-cta"><Link href="/collections/all" className="primary-btn">Shop all {products.length} products <ArrowRight size={17}/></Link></div>
    <section className="story-section" id="story">
      <div className="story-image"/>
      <div className="story-copy bagru-story-copy"><p className="eyebrow">OUR ROOTS · BAGRU, JAIPUR</p><h2>Bagru ki Kahani.<br/><em>Tradition in every print.</em></h2><p>In Bagru, hand block printing is a cherished textile tradition. Carefully carved wooden blocks are pressed onto fabric, creating repeating motifs with a distinctive handmade character.</p><p>RD Handicrafts is rooted in Bagru, Jaipur. Our collections celebrate this rich heritage of print, colour and craftsmanship, bringing traditional textiles into a modern wardrobe.</p><a href="#contact" className="text-link">Get to know us <ArrowRight size={16}/></a></div>
    </section>
    <section className="newsletter"><h2>Need help choosing?</h2><p>We're here to help you find a beautiful design. Ask us about fabrics, sizes and orders.</p><a href="https://wa.me/919950448001" target="_blank" rel="noreferrer" className="primary-btn">Chat on WhatsApp <ArrowRight size={17}/></a></section>
  </main>;
}
