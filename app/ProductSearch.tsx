"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Search, X, ArrowRight } from "lucide-react";
import type { Product } from "./products";

// Match whole searches word-by-word, in any order, across product names,
// materials, categories and variant names. Support both common spellings.
const normalize = (value: string) =>
  value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, " ").trim();

export function matchesProduct(product: Product, query: string) {
  const words = normalize(query).split(" ").filter(Boolean);
  if (!words.length) return true;
  const searchable = normalize([
    product.name, product.category,
    product.sareeType === "Maheswari Silk" ? "Maheswari Maheshwari Silk" : product.category === "Sarees" ? "Cotton" : "",
    product.tag, ...((product.variants ?? []).map(variant => variant.name)),
  ].join(" "));
  return words.every(word => searchable.includes(word));
}

export default function ProductSearch({ query, onQueryChange, results }: {
  query: string;
  onQueryChange: (value: string) => void;
  results: Product[];
}) {
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const show = focused && query.trim().length > 0;
  const suggestions = results.slice(0, 7);
  const showResults = () => {
    setFocused(false);
    inputRef.current?.blur();
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <form className="header-search" role="search"
      onFocus={() => setFocused(true)}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false); }}
      onSubmit={e => { e.preventDefault(); showResults(); }}
      onKeyDown={e => { if (e.key === "Escape") { setFocused(false); inputRef.current?.blur(); } }}
    >
      <div className="search-field">
        <button className="search-icon-btn" type="submit" aria-label="Search all products"><Search size={19} /></button>
        <input ref={inputRef} type="search" value={query} aria-label="Search products by name or colour"
          placeholder="Search products..."
          aria-controls="product-search-results"
          onFocus={() => setFocused(true)}
          onChange={e => { onQueryChange(e.target.value); setFocused(true); }} />
        {query && <button type="button" className="search-clear" aria-label="Clear search" onClick={() => { onQueryChange(""); inputRef.current?.focus(); }}><X size={17} /></button>}
      </div>
      {show && <div className="search-suggestions" id="product-search-results">
        <p className="search-summary" aria-live="polite">{results.length} {results.length === 1 ? "product" : "products"} found</p>
        {suggestions.length ? <>
          <ul>
            {suggestions.map(product => <li key={product.id}>
              <Link href={"/products/" + product.id} onClick={() => setFocused(false)}>
                <img src={product.image} alt="" loading="lazy" />
                <span className="search-result-copy"><b>{product.name}</b><small>{product.sareeType ?? product.category}</small></span>
                <strong>₹{product.price.toLocaleString("en-IN")}</strong>
              </Link>
            </li>)}
          </ul>
          <button className="search-all" type="submit">View all {results.length} {results.length === 1 ? "result" : "results"} <ArrowRight size={16}/></button>
        </> : <p className="search-empty">No matching products. Try another colour or product name.</p>}
      </div>}
    </form>
  );
}
