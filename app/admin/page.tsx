import type { Metadata } from "next";
import AdminPanel from "./AdminPanel";
import { catalogScope } from "../catalog-server";
import "./admin.css";
export const metadata: Metadata = {title:"Store administration | RD Handicrafts", robots:{index:false,follow:false}};
export default function AdminPage(){return <AdminPanel scope={catalogScope()}/>;}
