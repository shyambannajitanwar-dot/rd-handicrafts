import type { Metadata } from "next";
import "./globals.css";
import StoreShell from "./StoreShell";

export const metadata: Metadata = {
  title: "RD Handicrafts | Bagru Hand Block Prints, Jaipur",
  description: "Explore RD Handicrafts, rooted in Bagru, Jaipur, Rajasthan. Discover hand-printed cotton and Maheswari silk sarees, short jackets and linen suit sets.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><StoreShell>{children}</StoreShell></body></html>;
}
