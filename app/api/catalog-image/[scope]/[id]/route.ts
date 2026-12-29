import { firestoreDocument } from "../../../../catalog-server";
import { mediaPath } from "../../../../catalog-model";
export async function GET(_:Request,{params}:{params:{scope:string;id:string}}){
 const {scope,id}=params;
 if((scope!=="preview"&&scope!=="production")||!/^[-a-f0-9]{36}$/.test(id))return new Response(null,{status:404});
 try{
  const res=await fetch(firestoreDocument(mediaPath(scope,id)),{next:{revalidate:86400},signal:AbortSignal.timeout(8000)});
  if(!res.ok)return new Response(null,{status:res.status===404?404:503});
  const base64=(await res.json()).fields?.jpeg?.stringValue;
  if(typeof base64!=="string"||base64.length>750000)return new Response(null,{status:404});
  const bytes=Buffer.from(base64,"base64");
  if(bytes[0]!==255||bytes[1]!==216)return new Response(null,{status:404});
  return new Response(new Uint8Array(bytes),{headers:{"Content-Type":"image/jpeg","X-Content-Type-Options":"nosniff","Cache-Control":"public, max-age=31536000, immutable"}});
 }catch{return new Response(null,{status:503});}
}
