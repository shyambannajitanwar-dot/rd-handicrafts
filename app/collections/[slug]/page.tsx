import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCollection } from "../../collections";
import CollectionView from "../../CollectionView";

type Props={params:{slug:string};searchParams:{q?:string|string[]}};
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params;
  const collection=getCollection(slug);
  return collection?{title:collection.title+" | RD Handicrafts",description:collection.description}:{};
}
export default async function CollectionPage({params,searchParams}:Props){
  const {slug}=await params;
  if(!getCollection(slug))notFound();
  const q=(await searchParams)?.q;
  const query=(Array.isArray(q)?q[0]:q)??"";
  return <CollectionView key={slug+"-"+query} slug={slug} query={query}/>;
}
