"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, SlidersHorizontal, X, ChevronRight } from "lucide-react";
import { products } from "./products";
import { categoryTiles, collections, getCollection, mixedProducts, fabricOf, colours, prints, priceBands, matchesColour } from "./collections";
import { matchesProduct } from "./ProductSearch";
import ProductCard from "./ProductCard";
import { useStore } from "./StoreShell";

const PAGE_SIZE=24;
export default function CollectionView({slug,query}:{slug:string;query:string}) {
  const collection=getCollection(slug)!;
  const {wishlist}=useStore();
  const [sort,setSort]=useState("featured");
  const [selectedColours,setColours]=useState<string[]>([]);
  const [selectedFabrics,setFabrics]=useState<string[]>([]);
  const [selectedPrints,setPrints]=useState<string[]>([]);
  const [selectedPrices,setPrices]=useState<string[]>([]);
  const [limit,setLimit]=useState(PAGE_SIZE);
  const [filterOpen,setFilterOpen]=useState(false);
  const base=useMemo(()=>(slug==="all"?mixedProducts:products).filter(p=>collection.test(p)&&matchesProduct(p,query)&&(slug!=="wishlist"||wishlist.includes(p.id))),[collection,slug,query,wishlist]);
  const fabrics=Array.from(new Set(base.map(fabricOf)));
  const colourOptions=colours.filter(c=>base.some(p=>matchesColour(p,c.label)));
  const printOptions=prints.filter(pr=>base.some(pr.test));
  const prices=priceBands.filter(b=>base.some(p=>p.price>=b.min&&p.price<=b.max));
  const activeCount=selectedColours.length+selectedFabrics.length+selectedPrints.length+selectedPrices.length;
  const results=useMemo(()=>{
    const r=base.filter(p=>(!selectedColours.length||selectedColours.some(c=>matchesColour(p,c)))&&(!selectedFabrics.length||selectedFabrics.includes(fabricOf(p)))&&(!selectedPrints.length||prints.some(pr=>selectedPrints.includes(pr.label)&&pr.test(p)))&&(!selectedPrices.length||priceBands.some(b=>selectedPrices.includes(b.label)&&p.price>=b.min&&p.price<=b.max)));
    if(sort==="price-low")r.sort((a,b)=>a.price-b.price);
    else if(sort==="price-high")r.sort((a,b)=>b.price-a.price);
    else if(sort==="newest")r.sort((a,b)=>b.id-a.id);
    else if(sort==="name")r.sort((a,b)=>a.name.localeCompare(b.name));
    return r;
  },[base,sort,selectedColours,selectedFabrics,selectedPrints,selectedPrices]);
  const toggle=(value:string,apply:(fn:(v:string[])=>string[])=>void)=>{apply(v=>v.includes(value)?v.filter(x=>x!==value):[...v,value]);setLimit(PAGE_SIZE);};
  const reset=()=>{setColours([]);setFabrics([]);setPrints([]);setPrices([]);setLimit(PAGE_SIZE);};
  return <main className="collection-page">
    <div className="collection-intro">
      <div className="breadcrumbs"><Link href="/">Home</Link><ChevronRight size={14}/><span>{collection.title}</span></div>
      <h1>{query?"Search results":collection.title}</h1>
      <p>{query?'Showing products matching “'+query+'”':collection.description}</p>
      {query&&<Link className="collection-link" href="/collections/all">Clear search <X size={14}/></Link>}
      {slug!=="wishlist"&&<div className="collection-tabs"><Link href="/collections/all" className={slug==="all"?"selected":""}>All Products</Link>{categoryTiles.map(c=><Link key={c.slug} href={"/collections/"+c.slug} className={slug===c.slug?"selected":""}>{c.title}</Link>)}</div>}
    </div>
    <div className="collection-body">
      <div className="collection-toolbar">
        <button className="filter-toggle" type="button" aria-expanded={filterOpen} onClick={()=>setFilterOpen(v=>!v)}><SlidersHorizontal size={18}/> Filters{activeCount>0?" ("+activeCount+")":""}</button>
        <p aria-live="polite"><b>{results.length}</b> {results.length===1?"product":"products"}</p>
        <label className="sort-label">Sort by <select aria-label="Sort products" value={sort} onChange={e=>{setSort(e.target.value);setLimit(PAGE_SIZE);}}><option value="featured">Featured</option><option value="newest">Newest arrivals</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name: A–Z</option></select></label>
      </div>
      <div className="collection-layout">
        <aside className={"filter-panel"+(filterOpen?" filters-open":"")} aria-label="Product filters">
          <div className="filter-title"><h2>Filter by</h2>{activeCount>0&&<button onClick={reset}>Clear all</button>}</div>
          {fabrics.length>0&&<fieldset><legend>Fabric</legend>{fabrics.map(f=><label key={f}><input type="checkbox" checked={selectedFabrics.includes(f)} onChange={()=>toggle(f,setFabrics)}/>{f}</label>)}</fieldset>}
          {colourOptions.length>0&&<fieldset><legend>Colour</legend>{colourOptions.map(c=><label key={c.label}><input type="checkbox" checked={selectedColours.includes(c.label)} onChange={()=>toggle(c.label,setColours)}/><span className="colour-dot" style={{background:c.hex}}/>{c.label}</label>)}</fieldset>}
          {printOptions.length>0&&<fieldset><legend>Print</legend>{printOptions.map(p=><label key={p.slug}><input type="checkbox" checked={selectedPrints.includes(p.label)} onChange={()=>toggle(p.label,setPrints)}/>{p.label}</label>)}</fieldset>}
          {prices.length>0&&<fieldset><legend>Price</legend>{prices.map(p=><label key={p.label}><input type="checkbox" checked={selectedPrices.includes(p.label)} onChange={()=>toggle(p.label,setPrices)}/>{p.label}</label>)}</fieldset>}
          <button className="primary-btn filter-apply" onClick={()=>setFilterOpen(false)}>Show {results.length} products</button>
        </aside>
        <div className="collection-results">
          {activeCount>0&&<div className="active-filter-list">{[...selectedColours,...selectedFabrics,...selectedPrints,...selectedPrices].map(f=><span key={f}>{f}</span>)}<button onClick={reset}>Clear filters <X size={14}/></button></div>}
          {results.length?<><div className="product-grid">{results.slice(0,limit).map(p=><ProductCard product={p} key={p.id}/>)}</div><p className="catalog-note">Showing {Math.min(limit,results.length)} of {results.length} products</p>{results.length>limit&&<div className="load-more"><button className="primary-btn" onClick={()=>setLimit(v=>v+PAGE_SIZE)}>Load more products <ArrowRight size={16}/></button></div>}</>:<div className="collection-empty"><h2>{slug==="wishlist"&&!wishlist.length?"Your wishlist is empty":"No products match"}</h2><p>{slug==="wishlist"&&!wishlist.length?"Tap the heart on any design to save it here.":"Try clearing some filters or searching a different colour."}</p>{activeCount>0?<button className="primary-btn" onClick={reset}>Clear filters</button>:<Link className="primary-btn" href="/collections/all">Explore all products</Link>}</div>}
        </div>
      </div>
    </div>
  </main>;
}
