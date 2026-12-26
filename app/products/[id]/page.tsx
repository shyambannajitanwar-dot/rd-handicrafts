import { products } from "../../products";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));

  if (!product) notFound();

  const message = encodeURIComponent(
    `Hello RD Handicrafts! I want to order ${product.name}. Price: ₹${product.price}`
  );

  return (
    <main style={{ maxWidth: 1100, margin: "auto", padding: 24 }}>
      <Link href="/">← Back to all sarees</Link>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: 32,
        marginTop: 24
      }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: "100%", borderRadius: 12 }}
        />

        <div>
          <p>RD HANDICRAFTS</p>
          <h1>{product.name}</h1>
          <h2 style={{ color: "#9b684b" }}>₹599</h2>
          <p>{product.description}</p>

          <a
            href={`https://wa.me/919950448001?text=${message}`}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-block",
              padding: "14px 24px",
              background: "#79513e",
              color: "white",
              borderRadius: 6,
              textDecoration: "none"
            }}
          >
            Order on WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
