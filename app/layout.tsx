import type { Metadata } from "next";
import "./globals.css";
import StoreShell from "./StoreShell";

export const metadata: Metadata = {
  title: "RD Handicrafts | Hand-Printed Cotton & Maheswari Silk Sarees, Kurtis & Suits",
  description: "Discover the beauty of Indian hand-printed cotton and Maheswari silk sarees, Bagru short jackets and linen suit sets at RD Handicrafts.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><StoreShell>{children}</StoreShell></body></html>;
}
