"use client";
import { useEffect, useMemo, useState, type FormEvent, type ChangeEvent } from "react";
import Link from "next/link";
import { LayoutDashboard, Package, Layers, Warehouse, LogOut, Plus, Search, Pencil, Archive, RotateCcw, ExternalLink, ShieldCheck, ImagePlus, X, ChevronRight, Download, ArrowLeft, CheckCircle, Menu } from "lucide-react";
import { getApps, initializeApp } from "firebase/app";
import { getAuth, onIdTokenChanged, GoogleAuthProvider, signInWithPopup, signOut, type Auth, type User } from "firebase/auth";
import { getFirestore, doc, getDocFromServer, runTransaction, type Firestore } from "firebase/firestore";
import { initialCatalog, decodeCatalog, catalogPath, mediaPath, type Catalog, type CatalogProduct, type CatalogScope } from "../catalog-model";
import { kurtiSizes, type ProductVariant } from "../products";
import { collectionOf, money } from "../collections";

const config={apiKey:process.env.NEXT_PUBLIC_FIREBASE_API_KEY,authDomain:process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,projectId:process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,appId:process.env.NEXT_PUBLIC_FIREBASE_APP_ID};
const owner="shyambannajitanwar@gmail.com";
const sections=[{key:"overview",label:"Overview",icon:LayoutDashboard},{key:"products",label:"Products",icon:Package},{key:"categories",label:"Categories",icon:Layers},{key:"inventory",label:"Availability",icon:Warehouse}] as const;
type Section=(typeof sections)[number]["key"];
const categories=[{label:"Cotton sarees",slug:"cotton-sarees"},{label:"Maheswari silk sarees",slug:"maheswari-silk-sarees"},{label:"Short kurtis & jackets",slug:"short-kurtis"},{label:"Linen suit sets",slug:"linen-suits"}];
const deepCopy=<T,>(value:T):T=>JSON.parse(JSON.stringify(value));
const clean=(p:CatalogProduct)=>JSON.parse(JSON.stringify(p)) as CatalogProduct;
const jpg=async(file:File)=>{
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>15*1024*1024)throw new Error("Choose a JPG, PNG or WebP image up to 15 MB.");
 const bitmap=await createImageBitmap(file);
 try{
  const factor=Math.min(1,1800/Math.max(bitmap.width,bitmap.height));
  const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(bitmap.width*factor));canvas.height=Math.max(1,Math.round(bitmap.height*factor));
  const ctx=canvas.getContext("2d");if(!ctx)throw new Error("Image processing unavailable.");
  ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
  for(const quality of [.87,.77,.67,.57,.45]){const data=canvas.toDataURL("image/jpeg",quality).split(",")[1];if(data.length<=700000)return data;}
  throw new Error("This image is too detailed. Please resize it and try again.");
 }finally{bitmap.close();}
};
const formatError=(e:unknown)=>e instanceof Error?e.message:"Unable to complete this request.";
export default function AdminPanel({scope}:{scope:CatalogScope}){
 const [auth,setAuth]=useState<Auth|null>(null),[db,setDb]=useState<Firestore|null>(null),[user,setUser]=useState<User|null>(null);
 const [authorized,setAuthorized]=useState(false),[checking,setChecking]=useState(true),[catalog,setCatalog]=useState<Catalog|null>(null);
 const [section,setSection]=useState<Section>("overview"),[query,setQuery]=useState(""),[filter,setFilter]=useState("all"),[status,setStatus]=useState("all");
 const [draft,setDraft]=useState<CatalogProduct|null>(null),[pending,setPending]=useState<Record<string,string>>({}),[busy,setBusy]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState(""),[menu,setMenu]=useState(false);
 useEffect(()=>{
  if(!Object.values(config).every(Boolean)){setChecking(false);setError("Firebase authentication is not configured.");return;}
  const app=getApps().find(a=>a.name==="rd-dashboard")??initializeApp(config,"rd-dashboard");
  const a=getAuth(app);setAuth(a);setDb(getFirestore(app));
  return onIdTokenChanged(a,async u=>{
   setUser(u);setAuthorized(false);setCatalog(null);setDraft(null);setPending({});setChecking(true);
   try{
    if(u){const token=await u.getIdTokenResult();setAuthorized(token.signInProvider==="google.com"&&u.emailVerified&&u.email===owner);}
   }catch{setError("Unable to verify admin access.");}finally{setChecking(false);}
  });
 },[]);
 async function reload(){
  if(!db||!authorized)return;
  setBusy(true);setError("");
  try{const snap=await getDocFromServer(doc(db,catalogPath(scope)));setCatalog(snap.exists()?decodeCatalog(snap.data().payload,snap.data().revision):deepCopy(initialCatalog));}
  catch(e){setError("Catalog could not be loaded: "+formatError(e));}finally{setBusy(false);}
 }
 useEffect(()=>{if(authorized&&db)void reload();},[authorized,db]);
 async function login(){if(!auth)return;setError("");setBusy(true);try{const provider=new GoogleAuthProvider();provider.setCustomParameters({prompt:"select_account"});await signInWithPopup(auth,provider);}catch(e){setError("Google sign-in failed: "+formatError(e));}finally{setBusy(false);}}
 async function logout(){if(auth)await signOut(auth);}
 const items=catalog?.items??[];
 const live=items.filter(p=>!p.archived);
 const filtered=useMemo(()=>items.filter(p=>(filter==="all"||collectionOf(p)===filter)&&(status==="all"||(status==="archived"?p.archived:!p.archived))&&(!query||[p.name,p.id,p.category].join(" ").toLowerCase().includes(query.toLowerCase()))),[items,filter,status,query]);
 function navigate(s:Section){setSection(s);setDraft(null);setPending({});setFilter("all");setQuery("");setStatus("all");setMenu(false);setError("");}
 function open(p?:CatalogProduct){if(!catalog)return;setDraft(p?deepCopy(p):{id:Math.max(0,...catalog.items.map(x=>x.id))+1,name:"",category:"Sarees",price:599,oldPrice:999,image:"",tag:"New arrival",description:"",images:[],customDescription:true});setPending({});setError("");setNotice("");setSection("products");}
 async function commit(next:CatalogProduct[],uploads:Record<string,string>={}){
  if(!db||!catalog||!authorized)throw new Error("Admin authorization required.");
  const payload=JSON.stringify(next.map(clean));
  if(Object.values(uploads).reduce((n,x)=>n+x.length,0)>6500000)throw new Error("Too many large photos at once. Save fewer photos per update.");
  if(new TextEncoder().encode(payload).length>600000)throw new Error("Catalog is at its current storage limit.");
  const expected=catalog.revision;
  await runTransaction(db,async tx=>{
   const ref=doc(db,catalogPath(scope));const snapshot=await tx.get(ref);
   const current=snapshot.exists()?snapshot.data().revision:0;
   if(current!==expected)throw new Error("Catalog changed in another session. Refresh and try again.");
   for(const [id,jpeg] of Object.entries(uploads))tx.set(doc(db,mediaPath(scope,id)),{jpeg});
   tx.set(ref,{payload,revision:expected+1});
  });
  setCatalog({items:next,revision:expected+1});
 }
 async function save(e:FormEvent){
  e.preventDefault();if(!draft||!catalog)return;
  setError("");setBusy(true);
  try{
   const p=clean(draft);
   p.name=p.name.trim();p.description=p.description.trim();p.tag=p.tag.trim();
   if(!p.name||!p.description||!p.image||!Number.isFinite(p.price)||p.price<=0||p.oldPrice<p.price||!Number.isFinite(p.oldPrice))throw new Error("Enter a title, description, photo and valid prices (MRP must be at least the sale price).");
   if(p.category==="Short Kurtis"&&(!p.variants?.length||p.variants.some(v=>!v.name.trim()||!v.images.length)))throw new Error("Each kurti design needs a name and at least one photo.");
   const used=new Set([p.image,...(p.images??[]),...(p.variants??[]).flatMap(v=>v.images)]);
   const uploads=Object.fromEntries(Object.entries(pending).filter(([id])=>used.has("/api/catalog-image/"+scope+"/"+id)));
   const exists=catalog.items.some(x=>x.id===p.id);
   await commit(exists?catalog.items.map(x=>x.id===p.id?p:x):[...catalog.items,p],uploads);
   setDraft(null);setPending({});setNotice("Product saved. Storefront updates within about 20 seconds.");
  }catch(e){setError(formatError(e));}finally{setBusy(false);}
 }
 async function availability(p:CatalogProduct){
  if(!catalog)return;
  if(!p.archived&&!window.confirm("Hide this product from the storefront? You can restore it at any time."))return;
  setBusy(true);setError("");setNotice("");
  try{await commit(catalog.items.map(x=>x.id===p.id?{...x,archived:!x.archived}:x));setNotice(p.archived?"Product restored.":"Product hidden from storefront.");}catch(e){setError(formatError(e));}finally{setBusy(false);}
 }
 function update(p:Partial<CatalogProduct>){setDraft(old=>old?{...old,...p}:old);}
 function changeCategory(slug:string){
  if(!draft)return;
  if(draft.variants?.length&&slug!=="short-kurtis"&&!window.confirm("Change product type and remove its design variants?"))return;
  const category=slug==="short-kurtis"?"Short Kurtis":slug==="linen-suits"?"Suits":"Sarees";
  const next:CatalogProduct={...draft,category,sareeType:slug==="maheswari-silk-sarees"?"Maheswari Silk":undefined};
  if(category==="Short Kurtis"){next.variants=draft.variants?.length?draft.variants:[{name:"",images:draft.image?[draft.image]:[]}];delete next.images;}
  else {delete next.variants;next.images=draft.images?.length?draft.images:draft.image?[draft.image]:[];}
  setDraft(next);
 }
 function changeVariant(index:number,patch:Partial<ProductVariant>){if(!draft?.variants)return;const variants=draft.variants.map((v,i)=>i===index?{...v,...patch}:v);update({variants,image:variants[0]?.images[0]??""});}
 function removePhoto(src:string,index?:number){
  if(!draft)return;
  if(index!==undefined){changeVariant(index,{images:draft.variants![index].images.filter(v=>v!==src)});return;}
  const images=(draft.images?.length?draft.images:[draft.image]).filter(v=>v!==src);update({images,image:images[0]??""});
 }
 async function upload(e:ChangeEvent<HTMLInputElement>,index?:number){
  if(!draft)return;
  const files=Array.from(e.target.files??[]);e.target.value="";if(!files.length)return;
  const old=index===undefined?(draft.images?.length?draft.images:draft.image?[draft.image]:[]):draft.variants![index].images;
  if(old.length+files.length>8){setError("Maximum eight photos per design.");return;}
  setBusy(true);setError("");
  try{
   const refs:string[]=[];const additions:Record<string,string>={};
   for(const file of files){const id=crypto.randomUUID();additions[id]=await jpg(file);refs.push("/api/catalog-image/"+scope+"/"+id);}
   setPending(v=>({...v,...additions}));const images=[...old,...refs];
   if(index===undefined)update({images,image:images[0]??""});else changeVariant(index,{images});
  }catch(e){setError(formatError(e));}finally{setBusy(false);}
 }
 function imageSrc(src:string){const id=src.split("/").pop()??"";return pending[id]?"data:image/jpeg;base64,"+pending[id]:src;}
 function exportBackup(){if(!catalog)return;const url=URL.createObjectURL(new Blob([JSON.stringify(catalog,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="rd-catalog-"+scope+".json";a.click();URL.revokeObjectURL(url);}
 function photos(images:string[],index?:number){return <div className="ad-photo-set">{images.filter(Boolean).map(src=><div className="ad-photo" key={src}><img src={imageSrc(src)} alt="Product photo"/><button type="button" disabled={busy} onClick={()=>removePhoto(src,index)} aria-label="Remove photo"><X size={16}/></button></div>)}<label className="ad-upload"><ImagePlus size={24}/><span>Add photos</span><input type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={busy} onChange={e=>void upload(e,index)}/></label></div>;}
 if(checking||!authorized)return <main className="ad-login"><div className="ad-login-card"><img src="/rd-handicrafts-logo.png" alt="RD Handicrafts"/><span className="ad-kicker"><ShieldCheck size={16}/> PRIVATE ADMINISTRATION</span><h1>Store management</h1><p>{checking?"Verifying your session…":user?"This Google account is not authorized to manage the store.":"Sign in using your approved Google account."}</p>{error&&<div role="alert" className="ad-error">{error}</div>}{!checking&&(user?<button className="ad-primary" onClick={logout}>Sign out</button>:<button className="ad-primary" disabled={!auth||busy} onClick={login}>{busy?"Signing in…":"Continue with Google"}</button>)}<Link href="/" className="ad-text"><ArrowLeft size={16}/> Return to store</Link></div></main>;
 return <div className="ad-app">
  <aside className={"ad-side"+(menu?" ad-side-open":"")}><div className="ad-brand"><img src="/rd-handicrafts-logo.png" alt=""/><div><b>RD Handicrafts</b><span>Store administration</span></div></div><nav aria-label="Admin navigation">{sections.map(s=><button key={s.key} className={section===s.key?"ad-active":""} onClick={()=>navigate(s.key)}><s.icon size={19}/>{s.label}</button>)}</nav><div className="ad-side-bottom"><Link href="/" target="_blank"><ExternalLink size={17}/> View storefront</Link><button onClick={logout}><LogOut size={17}/> Sign out</button></div></aside>
  <main className="ad-main">
  <header className="ad-top"><button className="ad-menu-btn" aria-label="Toggle administration menu" onClick={()=>setMenu(v=>!v)}><Menu/></button><div><span>Store workspace</span><h1>{draft?(items.some(p=>p.id===draft.id)?"Edit product":"Add product"):sections.find(s=>s.key===section)?.label}</h1></div><div className="ad-owner"><span className="ad-env">{scope==="preview"?"Preview catalog":"Production catalog"}</span><ShieldCheck size={22}/><span>{user?.displayName??"Store owner"}</span></div></header>
  <div className="ad-content">
   {scope==="preview"&&<div className="ad-info">Preview workspace: product changes here do not change the live store.</div>}
   {error&&<div className="ad-error" role="alert">{error}</div>}
   {notice&&<div className="ad-notice" role="status"><CheckCircle size={18}/>{notice}</div>}
   {!catalog?<section className="ad-panel"><h2>{busy?"Loading catalog…":"Catalog not available"}</h2><button className="ad-secondary" disabled={busy} onClick={reload}>Retry connection</button></section>:draft?<form className="ad-editor" onSubmit={save}>
    <div className="ad-panel"><div className="ad-panel-head"><h2>Product details</h2><span>#{draft.id}</span></div>
     <label>Product title<input required maxLength={150} value={draft.name} onChange={e=>update({name:e.target.value})}/></label>
     <label>Category<select value={collectionOf(draft)} onChange={e=>changeCategory(e.target.value)}>{categories.map(c=><option key={c.slug} value={c.slug}>{c.label}</option>)}</select></label>
     <div className="ad-two"><label>Sale price (₹)<input required type="number" min="1" max="1000000" step="1" value={draft.price} onChange={e=>update({price:Number(e.target.value)})}/></label><label>Original price (₹)<input required type="number" min={draft.price} max="1000000" step="1" value={draft.oldPrice} onChange={e=>update({oldPrice:Number(e.target.value)})}/></label></div>
     <label>Product tag<input maxLength={60} value={draft.tag} onChange={e=>update({tag:e.target.value})}/></label>
     <label>Description<textarea required rows={7} maxLength={3000} value={draft.description} onChange={e=>update({description:e.target.value,customDescription:true})}/></label>
    </div>
    <div className="ad-panel"><h2>Product photographs</h2><p className="ad-muted">First image appears as the cover. Photos are compressed for faster loading.</p>
     {draft.category==="Short Kurtis"?<>{(draft.variants??[]).map((v,i)=><div className="ad-variant" key={i}><label>Design name<input required value={v.name} onChange={e=>changeVariant(i,{name:e.target.value})}/></label>{photos(v.images,i)}<label>Available sizes</label><div className="ad-sizes">{(["S","M","L","XL","XXL"] as const).map(s=><label key={s}><input type="checkbox" checked={(v.sizes??["S","M","L","XL","XXL"]).includes(s)} onChange={()=>{const sizes=v.sizes??kurtiSizes.map(x=>x.label);changeVariant(i,{sizes:sizes.includes(s)?sizes.filter(x=>x!==s):[...sizes,s]});}}/>{s}</label>)}</div>{(draft.variants?.length??0)>1&&<button type="button" className="ad-text" onClick={()=>{const variants=draft.variants!.filter((_,j)=>i!==j);update({variants,image:variants[0]?.images[0]??""});}}>Remove design</button>}</div>)}<button type="button" className="ad-secondary" onClick={()=>update({variants:[...(draft.variants??[]),{name:"",images:[]}]})}><Plus size={16}/> Add design</button></>:photos(draft.images?.length?draft.images:draft.image?[draft.image]:[])}
     <label className="ad-checkbox"><input type="checkbox" checked={!draft.archived} onChange={e=>update({archived:!e.target.checked})}/> Visible in storefront</label>
     <div className="ad-editor-actions"><button type="button" className="ad-secondary" disabled={busy} onClick={()=>{setDraft(null);setPending({});setError("");}}>Cancel</button><button className="ad-primary" disabled={busy}>{busy?"Working…":"Save product"}</button></div>
    </div>
   </form>:section==="overview"?<>
   <div className="ad-welcome"><div><h2>Manage your collection.</h2><p>Update products, pricing and availability from one place.</p></div><button className="ad-primary" onClick={()=>open()}><Plus size={19}/> Add product</button></div>
   <div className="ad-stats">{[{name:"Total products",n:items.length,icon:Package},{name:"Visible in store",n:live.length,icon:CheckCircle},{name:"Hidden products",n:items.length-live.length,icon:Archive},{name:"Collections",n:categories.length,icon:Layers}].map(s=><div className="ad-stat" key={s.name}><span><s.icon size={21}/>{s.name}</span><strong>{s.n}</strong></div>)}</div>
   <section className="ad-panel"><div className="ad-panel-head"><h2>Collections overview</h2><button className="ad-text" onClick={()=>navigate("categories")}>View collections <ChevronRight size={16}/></button></div><div className="ad-collection-grid">{categories.map(c=>{const group=live.filter(p=>collectionOf(p)===c.slug);return <button key={c.slug} onClick={()=>{navigate("products");setFilter(c.slug);}}>{group[0]&&<img src={group[0].image} alt=""/>}<span><b>{c.label}</b><small>{group.length} visible products</small></span><ChevronRight size={18}/></button>;})}</div></section>
   <section className="ad-panel"><div className="ad-panel-head"><h2>Catalog maintenance</h2></div><p className="ad-muted">Export your current catalog data as a JSON backup. Uploaded photo files are stored separately.</p><div className="ad-row"><button className="ad-secondary" onClick={exportBackup}><Download size={17}/> Export catalog</button><button className="ad-secondary" disabled={busy} onClick={reload}><RotateCcw size={17}/> Refresh</button></div></section>
   </>:section==="categories"?<section className="ad-panel"><h2>Product collections</h2><p className="ad-muted">Manage the existing store categories by opening their product lists.</p><div className="ad-collection-grid">{categories.map(c=><button key={c.slug} onClick={()=>{navigate("products");setFilter(c.slug);}}><span><b>{c.label}</b><small>{items.filter(p=>collectionOf(p)===c.slug).length} products</small></span><ChevronRight size={18}/></button>)}</div></section>:<section className="ad-panel ad-list">
   <div className="ad-panel-head"><h2>{section==="inventory"?"Product availability":"All products"}</h2><button className="ad-primary" onClick={()=>open()}><Plus size={17}/> Add product</button></div>
   <div className="ad-filters"><label className="ad-search"><Search size={18}/><input aria-label="Search products" placeholder="Search title or ID" value={query} onChange={e=>setQuery(e.target.value)}/></label><select aria-label="Filter category" value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All categories</option>{categories.map(c=><option key={c.slug} value={c.slug}>{c.label}</option>)}</select><select aria-label="Filter availability" value={status} onChange={e=>setStatus(e.target.value)}><option value="all">All statuses</option><option value="visible">Visible</option><option value="archived">Hidden</option></select></div>
   <p className="ad-muted">{filtered.length} products</p><div className="ad-table-scroll"><table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead><tbody>{filtered.map(p=><tr key={p.id}><td><div className="ad-product"><img src={p.image} alt=""/><span><b>{p.name}</b><small>ID {p.id}</small></span></div></td><td>{categories.find(c=>c.slug===collectionOf(p))?.label}</td><td><b>{money(p.price)}</b>{p.oldPrice>p.price&&<del>{money(p.oldPrice)}</del>}</td><td><span className={"ad-status "+(p.archived?"ad-hidden":"")}>{p.archived?"Hidden":"Visible"}</span></td><td><div className="ad-row"><button className="ad-icon-btn" disabled={busy} onClick={()=>open(p)} aria-label={"Edit "+p.name}><Pencil size={17}/></button><button className="ad-icon-btn" disabled={busy} onClick={()=>availability(p)} aria-label={(p.archived?"Restore ":"Hide ")+p.name}>{p.archived?<RotateCcw size={17}/>:<Archive size={17}/>}</button>{!p.archived&&<Link className="ad-icon-btn" href={"/products/"+p.id} target="_blank" aria-label={"View "+p.name}><ExternalLink size={17}/></Link>}</div></td></tr>)}</tbody></table></div>{!filtered.length&&<p>No matching products.</p>}</section>}
  </div></main>
 </div>;
}
