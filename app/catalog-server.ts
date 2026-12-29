import { cache } from "react";
import { catalogPath, decodeCatalog, initialCatalog, visibleProducts, type CatalogScope } from "./catalog-model";
export const catalogScope = (): CatalogScope => process.env.VERCEL_ENV==="production" ? "production" : "preview";
export function firestoreDocument(path: string) {
  const project=process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if(!project) throw new Error("Firebase not configured");
  return "https://firestore.googleapis.com/v1/projects/"+encodeURIComponent(project)+"/databases/(default)/documents/"+path;
}
export const getCatalog=cache(async()=>{
  if(!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) return initialCatalog;
  const res=await fetch(firestoreDocument(catalogPath(catalogScope())),{next:{revalidate:20},signal:AbortSignal.timeout(8000)});
  if(res.status===404) return initialCatalog;
  if(!res.ok) throw new Error("Catalog database unavailable ("+res.status+")");
  const data=await res.json();
  return decodeCatalog(data.fields?.payload?.stringValue,Number(data.fields?.revision?.integerValue));
});
export const getProducts=cache(async()=>visibleProducts(await getCatalog()));
