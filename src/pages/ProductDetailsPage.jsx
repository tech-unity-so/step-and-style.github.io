import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { COLOR_OPTIONS, WHATSAPP_NUMBER, products } from "../data/products";
import {
  ArrowLeftIcon,
  BagIcon,
  ChevronDownIcon,
  CloseIcon,
  HeartIcon,
  MinusIcon,
  PlusIcon,
  RefreshIcon,
  RulerIcon,
  ShieldIcon,
  StarIcon,
  TruckIcon,
  WhatsAppIcon,
} from "../components/Icons";

function getColorHex(name) {
  return COLOR_OPTIONS.find((c) => c.name === name)?.hex || "#D8CBB8";
}

export default function ProductDetailsPage({ onOpenCart, onQuickView }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="container">
        <div className="empty-state">
          <h2 className="font-display" style={{ fontSize: 30 }}>
            Product Not Found
          </h2>
          <p style={{ color: "var(--muted)", margin: "10px 0 22px" }}>
            Alaabtan lama helin. Waxaad dib ugu laaban kartaa dukaanka.
          </p>
          <button
            className="btn btn-dark"
            onClick={() => navigate("/products")}
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <ProductDetailsView
      key={product.id}
      product={product}
      onOpenCart={onOpenCart}
      onQuickView={onQuickView}
    />
  );
}

function ProductDetailsView({ product, onOpenCart, onQuickView }) {
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted } = useCart();

  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState(
    product.sizes[Math.min(1, product.sizes.length - 1)] || "One Size"
  );
  const [color, setColor] = useState(product.colors[0] || "Black");
  const [qty, setQty] = useState(1);
  const [openAcc, setOpenAcc] = useState("material");
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const saved = isWishlisted(product.id);
  const isShoe = product.category.includes("Shoes");
  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(
      products.filter(
        (p) => p.id !== product.id && p.category !== product.category
      )
    )
    .slice(0, 4);

  const handleAdd = (openAfter = false) => {
    addToCart(
      {
        ...product,
        id: `${product.id}-${size}-${color}`,
        baseId: product.id,
        name: `${product.name} (${size}, ${color})`,
        selectedSize: size,
        selectedColor: color,
      },
      qty
    );
    if (openAfter) onOpenCart();
  };

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Salaan Step & Style! Waxaan rabaa inaan dalbado:\n- ${product.name}\n- Size: ${size}\n- Color: ${color}\n- Qty: ${qty}\n- Qiimaha: $${(
      product.price * qty
    ).toFixed(2)}`
  )}`;

  const accordions = [
    {
      id: "material",
      title: "Material & Craftsmanship",
      body: `${product.material}. SKU: ${product.sku}. Every piece is inspected carefully before dispatch to guarantee premium durability and finish.`,
    },
    {
      id: "shipping",
      title: "Delivery Across Somalia",
      body: "Same-day delivery inside Mogadishu (2–6 hours). Regional shipping to Hargeisa, Garowe, Bosaso, Kismayo, and Baidoa takes 1–3 business days. FREE delivery on all orders over $100.",
    },
    {
      id: "returns",
      title: "7-Day Easy Exchange & Returns",
      body: "Haddii cabbirka ama midabku kugu habboonaan waayo, waxaad leedahay 7 maalmood oo aad si fudud ugu beddelan karto. Paid securely via ZAAD, eDahab, or Cash on Delivery.",
    },
  ];

  return (
    <div className="container">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 24,
        }}
      >
        <div className="breadcrumbs" style={{ margin: 0 }}>
          <button onClick={() => navigate("/")}>Home</button>
          <span>/</span>
          <button onClick={() => navigate("/products")}>Products</button>
          <span>/</span>
          <span style={{ color: "var(--obsidian)", fontWeight: 600 }}>
            {product.name}
          </span>
        </div>
        <button
          className="btn btn-light btn-sm"
          onClick={() => navigate("/products")}
        >
          <ArrowLeftIcon size={15} /> Back to Collection
        </button>
      </div>

      <div className="pdp-grid">
        {/* GALLERY */}
        <div>
          <div className="pdp-main-img-wrap">
            <img src={product.images[imgIdx]} alt={product.name} />
            <div className="product-badges">
              <span
                className={`badge ${
                  product.quality === "Luxury"
                    ? "badge-luxury"
                    : product.quality === "Premium"
                    ? "badge-premium"
                    : "badge-standard"
                }`}
              >
                {product.quality}
              </span>
              {product.badge && (
                <span className="badge badge-dark">{product.badge}</span>
              )}
            </div>
          </div>

          <div className="pdp-thumbs">
            {product.images.map((src, i) => (
              <button
                key={i}
                className={`pdp-thumb ${imgIdx === i ? "active" : ""}`}
                onClick={() => setImgIdx(i)}
                aria-label={`View image ${i + 1}`}
              >
                <img src={src} alt={`${product.name} view ${i + 1}`} />
              </button>
            ))}
          </div>
        </div>

        {/* DETAILS */}
        <div>
          <div className="product-cat">{product.category}</div>
          <h1
            className="font-display"
            style={{
              fontSize: "clamp(30px, 3.6vw, 42px)",
              lineHeight: 1.12,
              marginTop: 8,
            }}
          >
            {product.name}
          </h1>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginTop: 12,
              flexWrap: "wrap",
            }}
          >
            <span className="rating-inline" style={{ fontSize: 13.5 }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} size={15} className="star-gold" />
              ))}
              <strong style={{ marginLeft: 4 }}>
                {product.rating.toFixed(1)}
              </strong>
              <span className="reviews-count">
                ({product.reviews} reviews)
              </span>
            </span>
            <span style={{ color: "var(--beige-deep)" }}>•</span>
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: "var(--success)",
              }}
            >
              In Stock ({product.stockCount} available)
            </span>
          </div>

          <div className="pdp-price-row">
            <span className="pdp-price">${product.price.toFixed(2)}</span>
            {product.compareAtPrice && (
              <>
                <span className="pdp-compare">
                  ${product.compareAtPrice.toFixed(2)}
                </span>
                <span className="badge badge-sale">
                  Save ${(product.compareAtPrice - product.price).toFixed(0)}
                </span>
              </>
            )}
          </div>

          <p
            style={{
              margin: "0 0 8px",
              fontSize: 15,
              color: "var(--ink)",
              lineHeight: 1.65,
              fontWeight: 500,
            }}
          >
            {product.shortDescription}
          </p>
          <p
            style={{
              margin: 0,
              fontSize: 14,
              color: "var(--muted)",
              lineHeight: 1.65,
            }}
          >
            {product.englishDescription}
          </p>

          {/* SIZE */}
          <div style={{ marginTop: 22 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 10,
              }}
            >
              <strong style={{ fontSize: 13.5 }}>
                Size: <span style={{ color: "var(--gold)" }}>{size}</span>
              </strong>
              {isShoe && (
                <button
                  onClick={() => setSizeGuideOpen(true)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "var(--ink)",
                    fontSize: 12.5,
                    fontWeight: 600,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    textDecoration: "underline",
                  }}
                >
                  <RulerIcon size={14} /> Size Guide
                </button>
              )}
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {product.sizes.map((s) => (
                <button
                  key={s}
                  className={`size-btn ${size === s ? "active" : ""}`}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* COLOR */}
          <div style={{ marginTop: 20 }}>
            <strong style={{ fontSize: 13.5, display: "block", marginBottom: 10 }}>
              Color: <span style={{ color: "var(--gold)" }}>{color}</span>
            </strong>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              {product.colors.map((c) => (
                <button
                  key={c}
                  className={`color-swatch-lg ${color === c ? "active" : ""}`}
                  onClick={() => setColor(c)}
                  title={c}
                  aria-label={c}
                >
                  <span style={{ background: getColorHex(c) }} />
                </button>
              ))}
            </div>
          </div>

          {/* QTY + BUTTONS */}
          <div
            style={{
              display: "flex",
              gap: 12,
              alignItems: "center",
              marginTop: 24,
              flexWrap: "wrap",
            }}
          >
            <div className="qty-stepper" style={{ height: 48 }}>
              <button
                style={{ height: 48, width: 42 }}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <MinusIcon size={15} />
              </button>
              <span style={{ minWidth: 38 }}>{qty}</span>
              <button
                style={{ height: 48, width: 42 }}
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <PlusIcon size={15} />
              </button>
            </div>

            <button
              className="btn btn-dark btn-lg"
              style={{ flex: 1, minWidth: 180 }}
              onClick={() => handleAdd(false)}
            >
              <BagIcon size={17} />
              Add to Bag — ${(product.price * qty).toFixed(2)}
            </button>

            <button
              className={`card-circle-btn ${saved ? "wishlisted" : ""}`}
              style={{ width: 50, height: 50 }}
              onClick={() => toggleWishlist(product.id, product.name)}
              aria-label="Save to wishlist"
            >
              <HeartIcon size={19} filled={saved} />
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: 10,
              marginTop: 12,
            }}
          >
            <button
              className="btn btn-beige"
              onClick={() => handleAdd(true)}
            >
              Buy Now →
            </button>
            <a
              className="btn btn-wa"
              href={waUrl}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon size={18} />
              Order on WhatsApp
            </a>
          </div>

          {/* MINI ASSURANCE */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 10,
              marginTop: 22,
              padding: 14,
              background: "var(--beige)",
              borderRadius: 12,
              border: "1px solid var(--beige-border)",
              fontSize: 12,
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <TruckIcon size={18} />
              <span>Free Over $100</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <ShieldIcon size={18} />
              <span>Authentic Quality</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <RefreshIcon size={18} />
              <span>7-Day Swap</span>
            </div>
          </div>

          {/* ACCORDION */}
          <div className="accordion">
            {accordions.map((item) => {
              const isOpen = openAcc === item.id;
              return (
                <div key={item.id} className="accordion-item">
                  <button
                    className={`accordion-trigger ${isOpen ? "open" : ""}`}
                    onClick={() => setOpenAcc(isOpen ? "" : item.id)}
                  >
                    <span>{item.title}</span>
                    <ChevronDownIcon size={17} />
                  </button>
                  {isOpen && <div className="accordion-body">{item.body}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      <section style={{ marginTop: 68 }}>
        <div className="section-header">
          <div>
            <span className="eyebrow">Complete The Look</span>
            <h2 className="section-title">You May Also Like</h2>
          </div>
        </div>
        <div className="grid-cards">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} onQuickView={onQuickView} />
          ))}
        </div>
      </section>

      {/* SIZE GUIDE MODAL */}
      {sizeGuideOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="modal-card"
            style={{ maxWidth: 520, padding: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="card-circle-btn modal-close"
              onClick={() => setSizeGuideOpen(false)}
              aria-label="Close size guide"
            >
              <CloseIcon size={17} />
            </button>
            <h3 className="font-display" style={{ fontSize: 24, marginBottom: 6 }}>
              Footwear Size Guide
            </h3>
            <p style={{ color: "var(--muted)", fontSize: 13.5, margin: "0 0 18px" }}>
              Cabbirka kabaha (EU / US / Foot length in cm)
            </p>
            <table className="data-table">
              <thead>
                <tr>
                  <th>EU</th>
                  <th>UK</th>
                  <th>US</th>
                  <th>Foot Length (cm)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["36", "3.5", "5.5", "23.0 cm"],
                  ["37", "4.5", "6.5", "23.7 cm"],
                  ["38", "5", "7.5", "24.3 cm"],
                  ["39", "6", "8", "25.0 cm"],
                  ["40", "6.5", "7.5 (M)", "25.7 cm"],
                  ["41", "7.5", "8.5 (M)", "26.3 cm"],
                  ["42", "8", "9 (M)", "27.0 cm"],
                  ["43", "9", "10 (M)", "27.7 cm"],
                  ["44", "9.5", "10.5 (M)", "28.3 cm"],
                ].map((row) => (
                  <tr key={row[0]}>
                    <td><strong>{row[0]}</strong></td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                    <td>{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
