
import { products } from "../../products";
import Link from "next/link";
import { notFound } from "next/navigation";
import KurtiDetails from "../../KurtiDetails";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));

  if (!product) notFound();
  if (product.category === "Short Kurtis" && product.variants?.length) return <KurtiDetails product={product} />;

  const isSaree = product.category === "Sarees";
  const productUrl = `https://rd-handicrafts.vercel.app/products/${product.id}`;

  const message = encodeURIComponent(
    `Hello RD Handicrafts! I want to order ${product.name}.

Price: ₹${product.price}
Delivery: ${isSaree ? "FREE" : "Confirm at checkout"}

Product Link: ${productUrl}

Please share order details.`
  );

  return (
    <main style={{
      maxWidth: 1100,
      margin: "auto",
      padding: "30px 20px",
      color: "#34271f"
    }}>
      <Link href="/" style={{
        color: "#79513e",
        textDecoration: "none",
        fontWeight: 600
      }}>
        ← Back to collection
      </Link>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: 40,
        marginTop: 28,
        alignItems: "start"
      }}>
        <div>
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: "100%",
              borderRadius: 12,
              display: "block"
            }}
          />
        </div>

        <div>
          <p style={{
            color: "#9b684b",
            letterSpacing: 2,
            fontSize: 13,
            fontWeight: 700
          }}>
            RD HANDICRAFTS
          </p>

          <h1 style={{ fontSize: 30, margin: "12px 0" }}>
            {product.name}
          </h1>

          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
            margin: "18px 0"
          }}>
            <span style={{
              fontSize: 30,
              fontWeight: 700,
              color: "#9b684b"
            }}>
              ₹{product.price}
            </span>

            {isSaree && <span style={{
              background: "#e8f5e9",
              color: "#28753a",
              padding: "7px 12px",
              borderRadius: 20,
              fontSize: 13,
              fontWeight: 700
            }}>
              FREE DELIVERY
            </span>}
          </div>

          <div style={{
            borderTop: "1px solid #eadfd6",
            borderBottom: "1px solid #eadfd6",
            padding: "20px 0",
            margin: "20px 0"
          }}>
            <h2 style={{ fontSize: 20, marginBottom: 16 }}>
              Product Description
            </h2>

            {isSaree ? <>
            <p style={{ lineHeight: 1.8, margin: "8px 0" }}>
              Cotton saree with blouse.
            </p>

            <p style={{ lineHeight: 1.8, margin: "8px 0" }}>
              Cotton saree with same blouse and same colour.
            </p>

            <p style={{ lineHeight: 1.8, margin: "8px 0" }}>
              <b>Saree Size:</b> 5.50 metres
            </p>

            <p style={{ lineHeight: 1.8, margin: "8px 0" }}>
              <b>Blouse:</b> 1 metre
            </p>
            </> : <p style={{ lineHeight: 1.8, margin: "8px 0" }}>{product.description}</p>}
          </div>

          <h3 style={{ fontSize: 19, marginBottom: 12 }}>
            Why Shop With RD Handicrafts?
          </h3>

          <p style={{ lineHeight: 1.9 }}>
            {isSaree && <>
            ✓ Beautiful cotton saree collection
            <br />
            ✓ Matching blouse piece included
            <br />
            ✓ Free delivery
            <br />
            </>}
            ✓ Easy ordering through WhatsApp
          </p>

          <a
            href={`https://wa.me/919950448001?text=${message}`}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "block",
              textAlign: "center",
              padding: "16px 20px",
              background: "#79513e",
              color: "white",
              borderRadius: 7,
              textDecoration: "none",
              fontWeight: 700,
              marginTop: 25
            }}
          >
            Order Now on WhatsApp
          </a>

          <p style={{
            textAlign: "center",
            fontSize: 13,
            color: "#806e62",
            marginTop: 12
          }}>
            Have questions? Contact us on WhatsApp.
          </p>
        </div>
      </div>
    </main>
  );
}
