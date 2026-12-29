"use client";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { ArrowRight, Heart, ChevronDown, ShoppingBag, Menu, X, MessageCircle, UserRound, Home, LayoutGrid } from "lucide-react";
import { type Product, products as originalProducts } from "./products";
import { mixProducts, money, getCollection, prints } from "./collections";
import ProductSearch, { matchesProduct } from "./ProductSearch";
import AnnouncementTicker from "./AnnouncementTicker";

type Store = { products: Product[]; wishlist: number[]; toggleWish: (id:number) => void; add: (id:number)=>void };
const StoreContext = createContext<Store>({products:originalProducts,wishlist:[],toggleWish:()=>{},add:()=>{}});
export const useStore = () => useContext(StoreContext);
const menu = [
  {title:"Sarees",slugs:["sarees","cotton-sarees","maheswari-silk-sarees"]},
  {title:"Short Kurtis",slugs:["short-kurtis"]},
  {title:"Suits",slugs:["suits","linen-suits"]},
  {title:"Shop by Print",slugs:prints.map(p=>p.slug)}
];
function readIds(key: string,products:Product[]): number[] {
  try { const value: unknown = JSON.parse(localStorage.getItem(key) ?? "[]"); return Array.isArray(value) ? value.filter((id): id is number => typeof id === "number" && products.some(p=>p.id===id)) : []; }
  catch { return []; }
}
export default function StoreShell({children,products}:{children:ReactNode;products:Product[]}) {
  const [cart,setCart]=useState<number[]>([]);
  const [wishlist,setWishlist]=useState<number[]>([]);
  const [loaded,setLoaded]=useState(false);
  const [cartOpen,setCartOpen]=useState(false);
  const [mobileOpen,setMobileOpen]=useState(false);
  const [openMenu,setOpenMenu]=useState("");
  const [query,setQuery]=useState("");
  const [notice,setNotice]=useState("");
  const router=useRouter();
  const path=usePathname();
  useEffect(()=>{setCart(readIds("rd-cart",products));setWishlist(readIds("rd-wishlist",products));setLoaded(true);},[]);
  useEffect(()=>{if(loaded){try{localStorage.setItem("rd-cart",JSON.stringify(cart));localStorage.setItem("rd-wishlist",JSON.stringify(wishlist));}catch{}}},[cart,wishlist,loaded]);
  useEffect(()=>{setOpenMenu("");setMobileOpen(false);setQuery("");},[path]);
  useEffect(()=>{if(!notice)return;const timer=setTimeout(()=>setNotice(""),1700);return()=>clearTimeout(timer);},[notice]);
  useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpenMenu("");setMobileOpen(false);setCartOpen(false);}};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close);},[]);
  const results=useMemo(()=>mixProducts(products).filter(p=>matchesProduct(p,query)),[query,products]);
  const cartEntries=cart.flatMap((id,index)=>{const p=products.find(p=>p.id===id);return p?[{p,index}]:[]});
  const cartProducts=cartEntries.map(e=>e.p);
  const total=cartProducts.reduce((s,p)=>s+p.price,0);
  const add=(id:number)=>{setCart(v=>[...v,id]);setNotice("Added to your bag");};
  const toggleWish=(id:number)=>setWishlist(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id]);
  const close=()=>{setOpenMenu("");setMobileOpen(false);};
  const search=()=>{close();router.push("/collections/all"+(query.trim()?"?q="+encodeURIComponent(query.trim()):""));};
  if(path.startsWith("/admin"))return <>{children}</>;
  return <StoreContext.Provider value={{products,wishlist,toggleWish,add}}>
    <AnnouncementTicker/>
    <header className="store-header" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node|null))setOpenMenu("");}}>
      <div className="store-top">
        <button type="button" className="store-mobile-toggle icon-btn" aria-label={mobileOpen?"Close menu":"Open menu"} aria-expanded={mobileOpen} onClick={()=>{setMobileOpen(v=>!v);setOpenMenu("");}}>{mobileOpen?<X/>:<Menu/>}</button>
        <Link href="/" className="brand store-brand" onClick={close}><img src="/rd-handicrafts-logo.png" alt="RD Handicrafts" width="65" height="65"/><span>HANDICRAFTS<small>INDIAN HAND-PRINTED ELEGANCE</small></span></Link>
        <div className="store-actions">
          <ProductSearch query={query} onQueryChange={v=>{setQuery(v);close();}} results={results} onSubmitSearch={search}/>
          <Link href="/account" className="store-action" aria-label="My account" title="My account" onClick={close}><UserRound size={21}/></Link>
          <Link href="/collections/wishlist" className="store-action" aria-label={"Wishlist ("+wishlist.length+")"} onClick={close}><Heart size={21}/>{wishlist.length>0&&<b>{wishlist.length}</b>}</Link>
          <button className="store-action" type="button" onClick={()=>{close();setCartOpen(true);}} aria-label={"Open shopping bag ("+cart.length+")"}><ShoppingBag size={21}/><b>{cart.length}</b></button>
        </div>
      </div>
      <nav aria-label="Main navigation" className={"store-nav"+(mobileOpen?" store-nav-open":"")}>
        <Link href="/" onClick={close}>Home</Link>
        <Link href="/collections/new-arrivals" onClick={close}>New Arrivals</Link>
        {menu.map(group=><div className="menu-group" key={group.title}>
          <button className="nav-trigger" type="button" aria-expanded={openMenu===group.title} onClick={()=>setOpenMenu(v=>v===group.title?"":group.title)}>{group.title}<ChevronDown size={14}/></button>
          {openMenu===group.title&&<div className="store-dropdown">
            {group.slugs.map(slug=><Link key={slug} href={"/collections/"+slug} onClick={close}>{getCollection(slug)?.title}</Link>)}
          </div>}
        </div>)}
        <Link href="/collections/sale" className="sale-nav" onClick={close}>Sale</Link>
        <Link href="/collections/all" onClick={close}>All Products</Link>
        <Link href="/#story" onClick={close}>Our Story</Link>
      </nav>
    </header>
    {children}
    <nav className="mobile-shop-nav" aria-label="Mobile shopping navigation">
      <Link href="/" className={path==="/"?"current":""} aria-current={path==="/"?"page":undefined} onClick={close}><Home size={22}/><span>Home</span></Link>
      <Link href="/collections/all" className={(path.startsWith("/collections/")&&path!=="/collections/wishlist")||path.startsWith("/products/")?"current":""} aria-current={path==="/collections/all"?"page":undefined} onClick={close}><LayoutGrid size={22}/><span>Shop</span></Link>
      <Link href="/collections/wishlist" className={path==="/collections/wishlist"?"current":""} aria-current={path==="/collections/wishlist"?"page":undefined} onClick={close}><span className="mobile-nav-icon"><Heart size={22}/>{wishlist.length>0&&<b>{wishlist.length}</b>}</span><span>Wishlist</span></Link>
      <button type="button" className={cartOpen?"current":""} aria-label={"Open shopping bag ("+cart.length+")"} aria-expanded={cartOpen} onClick={()=>{close();setCartOpen(true);}}><span className="mobile-nav-icon"><ShoppingBag size={22}/>{cart.length>0&&<b>{cart.length}</b>}</span><span>Bag</span></button>
      <Link href="/account" className={path.startsWith("/account")?"current":""} aria-current={path==="/account"?"page":undefined} onClick={close}><UserRound size={22}/><span>Account</span></Link>
    </nav>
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
            <p>Rooted in Bagru, Jaipur. Celebrating Indian prints, colour and timeless style.</p>
          </div>

          <div>
            <h4>EXPLORE</h4>
            <Link href="/collections/all">Shop all products</Link>
            <Link href="/collections/cotton-sarees">Cotton Sarees</Link>
            <Link href="/collections/maheswari-silk-sarees">Maheswari Silk Sarees</Link>
            <Link href="/collections/short-kurtis">Short Kurtis & Jackets</Link>
            <Link href="/collections/linen-suits">Linen Suit Sets</Link>
            <a href="/#story">Our story</a>
            <a href="/#contact">Contact us</a>
          </div>

          <div>
            <h4>GET IN TOUCH</h4>
            <a href="https://wa.me/918932071373" target="_blank" rel="noreferrer">WhatsApp: +91 89320 71373</a>
            <a href="mailto:rahuldevpandit61@gmail.com">rahuldevpandit61@gmail.com</a>
            <p>Bagru, Jaipur, Rajasthan, India</p>
          </div>

          <div>
            <h4>CUSTOMER CARE</h4>
            <Link href="/account">My account</Link>
            <a href="https://wa.me/918932071373" target="_blank" rel="noreferrer">Shipping &amp; order help</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 RD Handicrafts. All rights reserved.</span>
          <span>Made with love for Indian craft.</span>
        </div>
        <div style={{textAlign:"center",paddingTop:18,fontSize:11,lineHeight:1.8,color:"#e0dfd4"}}>
          <div>Website developed by khemraj.mardan</div>
          <div>Developer contact: <a href="mailto:khemrajmardan@gmail.com">khemrajmardan@gmail.com</a></div>
        </div>
      </footer>


    <a className="floating-whatsapp" href="https://wa.me/918932071373" target="_blank" rel="noreferrer" aria-label="Contact RD Handicrafts on WhatsApp"><MessageCircle size={23}/></a>
    {notice&&<div className="toast" role="status">{notice} ✓</div>}
    {cartOpen&&<div className="overlay" onClick={()=>setCartOpen(false)}>
      <aside className="cart-drawer" aria-label="Shopping bag" role="dialog" aria-modal="true" onClick={e=>e.stopPropagation()}>
        <div className="cart-head"><h2>Your bag ({cart.length})</h2><button className="icon-btn" aria-label="Close bag" onClick={()=>setCartOpen(false)}><X/></button></div>
        {cartProducts.length?<><div className="cart-items">{cartEntries.map(({p,index:i})=><div className="cart-item" key={p.id+"-"+i}><Link href={"/products/"+p.id} onClick={()=>setCartOpen(false)}><img src={p.image} alt={p.name}/></Link><div><b>{p.name}</b><p>{money(p.price)}</p><button onClick={()=>setCart(v=>v.filter((_,j)=>j!==i))}>Remove</button></div></div>)}</div>
          <div className="cart-total"><span>Subtotal</span><b>{money(total)}</b></div><p className="cart-hint">Free delivery on listed products. Confirm final details on WhatsApp.</p>
          <a className="primary-btn checkout" href={"https://wa.me/918932071373?text="+encodeURIComponent("Hello RD Handicrafts! I'd like to order: "+cartProducts.map(p=>p.name).join(", ")+". Total: "+money(total)+". Delivery: FREE")} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowRight size={17}/></a></>:<div className="empty-cart"><ShoppingBag size={34}/><p>Your bag is waiting for something beautiful.</p><Link href="/collections/all" className="primary-btn" onClick={()=>setCartOpen(false)}>Explore products</Link></div>}
      </aside>
    </div>}
  </StoreContext.Provider>;
}

