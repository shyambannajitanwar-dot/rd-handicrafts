import type { Metadata } from "next";
import AccountPanel from "./AccountPanel";
import "./account.css";
export const metadata: Metadata = { title: "My Account | RD Handicrafts", robots: { index: false, follow: false } };
export default function AccountPage() { return <AccountPanel/>; }
