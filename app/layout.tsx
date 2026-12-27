import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RD Handicrafts | Hand-Printed Sarees, Short Kurtis & Linen Suits",
  description: "Discover the beauty of Indian hand-printed sarees, Bagru short jackets and linen suit sets at RD Handicrafts.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
