import { products, type Product } from "./products";

export const money = (n: number) => "₹" + n.toLocaleString("en-IN");
export const fabricOf = (p: Product) => p.sareeType === "Maheswari Silk" ? "Maheswari Silk" : p.category === "Sarees" ? "Cotton" : p.category === "Suits" ? "Linen Cotton" : "Cotton Cambric";
export const collectionOf = (p: Product) => p.category === "Sarees" ? (p.sareeType ? "maheswari-silk-sarees" : "cotton-sarees") : p.category === "Suits" ? "linen-suits" : "short-kurtis";
const has = (p: Product, pattern: RegExp) => pattern.test([p.name, ...(p.variants ?? []).map(v => v.name)].join(" "));
export const prints = [
  { label: "Floral & botanical", slug: "floral-prints", test: (p: Product) => has(p, /floral|flower|lotus|botanical|leaf|vine|tree/i) },
  { label: "Paisley", slug: "paisley-prints", test: (p: Product) => has(p, /paisley/i) },
  { label: "Geometric & stripes", slug: "geometric-prints", test: (p: Product) => has(p, /geometric|stripe|check|grid|chevron|spiral|wave|abstract|circle|circular/i) },
  { label: "Traditional motifs", slug: "motif-prints", test: (p: Product) => has(p, /motif|buti|medallion|arch/i) },
];
export const colours = [
  { label: "Green", hex: "#47674c", test: /green|olive|sage|teal/i },
  { label: "Blue", hex: "#3c6088", test: /blue|navy|indigo|turquoise|teal/i },
  { label: "Pink", hex: "#d593a4", test: /pink|rose|magenta|fuchsia|coral/i },
  { label: "Red & Maroon", hex: "#8b3444", test: /red|maroon|burgundy|wine|rust/i },
  { label: "Black & Grey", hex: "#454747", test: /black|grey|gray|charcoal|slate/i },
  { label: "White & Cream", hex: "#f4efe2", test: /white|cream|ivory|off.white/i },
  { label: "Yellow & Orange", hex: "#c59438", test: /yellow|mustard|orange|gold|ochre/i },
  { label: "Purple", hex: "#806084", test: /purple|plum|lavender|lilac|violet|mauve/i },
  { label: "Brown & Beige", hex: "#9b795d", test: /brown|beige|taupe|chocolate|tan/i },
];
export const matchesColour = (p: Product, colour: string) => colours.some(c => c.label === colour && has(p,c.test));
export const priceBands = [
  { label: "Under ₹1,000", min: 0, max: 999 },
  { label: "₹1,000 – ₹1,999", min: 1000, max: 1999 },
  { label: "₹2,000 and above", min: 2000, max: Infinity },
];

export function mixProducts(products: Product[]) {
const groups = [
  products.filter(p => collectionOf(p) === "cotton-sarees"),
  products.filter(p => collectionOf(p) === "linen-suits"),
  products.filter(p => collectionOf(p) === "maheswari-silk-sarees"),
  products.filter(p => collectionOf(p) === "short-kurtis"),
];
const mixedProducts: Product[] = [];
while (groups.some(g => g.length)) {
  for (const i of [0,1,2,3,0,1,0,2,0,1,0]) {
    const p = groups[i].shift();
    if (p) mixedProducts.push(p);
  }
}
return mixedProducts;
}
export const mixedProducts = mixProducts(products);
type Collection = { slug: string; title: string; description: string; test: (p: Product) => boolean; imageId?: number };
export const collections: Collection[] = [
  {slug:"all",title:"All Products",description:"Explore the entire RD Handicrafts collection.",test:() => true},
  {slug:"new-arrivals",title:"New Arrivals",description:"Discover our recently added Maheswari silk sarees.",test:p => p.tag.toLowerCase().includes("new arrival")},
  {slug:"sarees",title:"All Sarees",description:"Everyday cotton and elegant Maheswari silk sarees.",test:p => p.category === "Sarees"},
  {slug:"cotton-sarees",title:"Cotton Sarees",description:"Light, comfortable hand-printed cotton sarees for every day.",test:p => collectionOf(p) === "cotton-sarees",imageId:6},
  {slug:"maheswari-silk-sarees",title:"Maheswari Silk Sarees",description:"Pure hand block printed silk sarees with matching blouse pieces.",test:p => collectionOf(p) === "maheswari-silk-sarees",imageId:91},
  {slug:"short-kurtis",title:"Short Kurtis & Jackets",description:"Double-layered Bagru printed short jackets in beautiful designs.",test:p => p.category === "Short Kurtis",imageId:54},
  {slug:"suits",title:"All Suits",description:"Hand block printed three-piece suit sets.",test:p => p.category === "Suits"},
  {slug:"linen-suits",title:"Linen Suit Sets",description:"Hand block printed linen-cotton suit sets with coordinating dupattas.",test:p => p.category === "Suits",imageId:58},
  {slug:"sale",title:"Sale",description:"Explore special prices across our collections.",test:p => p.oldPrice > p.price},
  {slug:"wishlist",title:"Your Wishlist",description:"Keep your favourite designs together.",test:() => true},
  ...prints.map(p => ({slug:p.slug,title:p.label,description:"Explore hand-printed designs by motif and pattern.",test:p.test})),
];
export const getCollection = (slug: string) => collections.find(c => c.slug === slug);
export const categoryTiles = ["cotton-sarees","maheswari-silk-sarees","short-kurtis","linen-suits"].map(slug => getCollection(slug)!);

