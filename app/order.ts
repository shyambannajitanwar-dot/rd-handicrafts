import type { Product } from "./products";
export function buyNowUrl(product: Product, options?: { design?: string; size?: string; bust?: number }) {
  const lines = [
    "Hello RD Handicrafts! I would like to order " + product.name + ".",
    options?.design ? "Design: " + options.design : "",
    options?.size ? "Size: " + options.size + (options.bust ? " (Bust " + options.bust + " inches)" : "") : "",
    "Price: ₹" + product.price.toLocaleString("en-IN"),
    "Delivery: FREE",
    "Product Link: https://rd-handicrafts.vercel.app/products/" + product.id,
    "Please confirm availability and share order details."
  ].filter(Boolean);
  return "https://wa.me/918932071373?text=" + encodeURIComponent(lines.join("\n"));
}
