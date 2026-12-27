
import { products } from "../../products";
import Link from "next/link";
import { notFound } from "next/navigation";
import KurtiDetails from "../../KurtiDetails";
import RelatedProducts, { DetailActions } from "../../RelatedProducts";
import { collectionOf } from "../../collections";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));

  if (!product) notFound();
  if (product.category === "Short Kurtis" && product.variants?.length) return <><KurtiDetails product={product} /><RelatedProducts id={product.id}/></>;

  const isSaree = product.category === "Sarees";
  const isSilkSaree = isSaree && product.sareeType === "Maheswari Silk";
  const isSuit = product.category === "Suits";
  const freeDelivery = isSaree || isSuit;
  const productUrl = `https://rd-handicrafts.vercel.app/products/${product.id}`;

  const message = encodeURIComponent(
    `Hello RD Handicrafts! I want to order ${product.name}.

Price: ₹${product.price}
Delivery: ${freeDelivery ? "FREE" : "Confirm at checkout"}

Product Link: ${productUrl}

Please share order details.`
  );

  return (
    <><main style={{
      maxWidth: 1100,
      margin: "auto",
      padding: "30px 20px",
      color: "#34271f"
    }}>
      <Link href={"/collections/"+collectionOf(product)} style={{
        color: "var(--green)",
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
            color: "var(--green)",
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
              color: "var(--green)"
            }}>
              ₹{product.price.toLocaleString("en-IN")}
            </span>

            {product.oldPrice > product.price && <>
              <del style={{ color: "#806e62", fontSize: 19 }}>₹{product.oldPrice.toLocaleString("en-IN")}</del>
              <span style={{ background: "#e8f5e9", color: "#28753a", fontWeight: 600, padding: "5px 9px", borderRadius: 5, fontSize: 12 }}>Save ₹{product.oldPrice - product.price}</span>
            </>}

            {freeDelivery && <span style={{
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

            {isSilkSaree ? <>
              <p style={{ color: "var(--green)", fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>NEW ARRIVAL</p>
              <p style={{ lineHeight: 1.8, margin: "8px 0" }}>Pure hand block printed Maheswari silk saree with blouse.</p>
              <dl className="silk-specs">
                <div><dt>Quality</dt><dd>Silk by silk</dd></div>
                <div><dt>Size</dt><dd>6.5 metres including blouse</dd></div>
                <div><dt>Approx. weight</dt><dd>470 grams</dd></div>
                <div><dt>Print</dt><dd>Pure hand block</dd></div>
              </dl>
              <p style={{ lineHeight: 1.8, margin: "12px 0 0", fontWeight: 600 }}>Fixed price ₹2,499 · Free delivery</p>
            </> : isSaree ? <>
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
            </> : isSuit ? <>
              <p style={{ lineHeight: 1.8, margin: "8px 0" }}>
                Hand block printed linen suit set with a linen-cotton dupatta.
              </p>
              <div className="suit-fabric-table">
                <div className="suit-fabric-heading"><span>Piece</span><span>Fabric</span><span>Length</span></div>
                <div><b>Top</b><span>Linen cotton</span><span>2.5 m</span></div>
                <div><b>Bottom</b><span>Cotton</span><span>2.5 m</span></div>
                <div><b>Dupatta</b><span>Linen cotton</span><span>2.5 m</span></div>
              </div>
            </> : <p style={{ lineHeight: 1.8, margin: "8px 0" }}>{product.description}</p>}
          </div>

          <h3 style={{ fontSize: 19, marginBottom: 12 }}>
            Why Shop With RD Handicrafts?
          </h3>

          <p style={{ lineHeight: 1.9 }}>
            {isSilkSaree && <>
              ✓ Hand block printed Maheswari silk collection
              <br />
              ✓ Blouse included
              <br />
            </>}
            {isSaree && !isSilkSaree && <>
            ✓ Beautiful cotton saree collection
            <br />
            ✓ Matching blouse piece included
            <br />
            </>}
            {isSuit && <>
              ✓ Three-piece suit set
              <br />
              ✓ Coordinated linen-cotton dupatta
              <br />
            </>}
            {freeDelivery && <>✓ Free delivery<br /></>}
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
              background: "var(--green)",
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
          <DetailActions product={product}/>
        </div>
      </div>
    </main><RelatedProducts id={product.id}/></>
  );
}
