import type { Metadata } from "next";
import "./globals.css";
import { getProducts } from "./catalog-server";
import StoreShell from "./StoreShell";

export const metadata: Metadata = {
  title: "RD Handicrafts | Bagru Hand Block Prints, Jaipur",
  description: "Explore RD Handicrafts, rooted in Bagru, Jaipur, Rajasthan. Discover hand-printed cotton and Maheswari silk sarees, short jackets and linen suit sets.",
};

export const dynamic = "force-dynamic";
export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><StoreShell products={await getProducts()}>{children}</StoreShell></body></html>;
}

