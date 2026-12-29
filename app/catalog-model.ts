import { products, type Product } from "./products";
export type CatalogProduct = Product & { archived?: boolean; images?: string[]; customDescription?: boolean };
export type Catalog = { items: CatalogProduct[]; revision: number };
export type CatalogScope = "preview" | "production";
export const initialCatalog: Catalog = { items: products, revision: 0 };
export const visibleProducts = (catalog: Catalog) => catalog.items.filter(p=>!p.archived);
export const catalogPath = (scope: CatalogScope) => "storeCatalogs/"+scope;
export const mediaPath = (scope: CatalogScope,id:string) => "storeMedia/"+scope+"_"+id;
export function decodeCatalog(payload: unknown,revision: unknown): Catalog {
  if(typeof payload!=="string" || typeof revision!=="number" || !Number.isSafeInteger(revision) || revision<1) throw new Error("Invalid catalog");
  const items:unknown=JSON.parse(payload);
  if(!Array.isArray(items)||items.length>2000||items.some(p=>!p||!Number.isSafeInteger(p.id)||p.id<1||typeof p.name!=="string"||!["Sarees","Short Kurtis","Suits"].includes(p.category)||!Number.isFinite(p.price)||p.price<=0||!Number.isFinite(p.oldPrice)||typeof p.image!=="string"||typeof p.description!=="string"||typeof p.tag!=="string")||new Set(items.map(p=>p.id)).size!==items.length) throw new Error("Invalid catalog items");
  return {items,revision};
}
