import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { COLOR_OPTIONS } from "../data/products";
import {
  ArrowRightIcon,
  BagIcon,
  CloseIcon,
  HeartIcon,
  MinusIcon,
  PlusIcon,
  StarIcon,
} from "./Icons";

function getColorHex(name) {
  return COLOR_OPTIONS.find((c) => c.name === name)?.hex || "#D8CBB8";
}

function QuickViewContent({ product, onClose }) {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const navigate = useNavigate();
  const [size, setSize] = useState(
    product.sizes[Math.min(1, product.sizes.length - 1)] || "One Size"
  );
  const [color, setColor] = useState(product.colors[0] || "Black");
  const [qty, setQty] = useState(1);

  const saved = isWishlisted(product.id);

  const handleAdd = () => {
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
    onClose();
  };

  return (
    <div className="modal-card" onClick={(e) => e.stopPropagation()}>
      <button
        className="card-circle-btn modal-close"
        onClick={onClose}
        aria-label="Close quick view"
      >
        <CloseIcon size={18} />
      </button>

      <div className="quick-view-grid">
        <div
          style={{
            background: "var(--beige)",
            minHeight: 360,
            position: "relative",
          }}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <span
            className={`badge ${
              product.quality === "Luxury"
                ? "badge-luxury"
                : product.quality === "Premium"
                ? "badge-premium"
                : "badge-standard"
            }`}
            style={{ position: "absolute", top: 16, left: 16 }}
          >
            {product.quality}
          </span>
        </div>

        <div
          style={{
            padding: 28,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div>
            <div className="product-cat">{product.category}</div>
            <h2
              className="font-display"
              style={{ fontSize: 26, marginTop: 6, lineHeight: 1.2 }}
            >
              {product.name}
            </h2>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginTop: 8,
              }}
            >
              <span className="rating-inline">
                <StarIcon size={14} className="star-gold" />
                <strong>{product.rating.toFixed(1)}</strong>
                <span className="reviews-count">
                  ({product.reviews} reviews)
                </span>
              </span>
              <span style={{ color: "var(--beige-deep)" }}>|</span>
              <span
                style={{
                  fontSize: 12.5,
                  color: "var(--success)",
                  fontWeight: 600,
                }}
              >
                In Stock ({product.stockCount})
              </span>
            </div>
          </div>

          <div className="price-wrap">
            <span style={{ fontSize: 26, fontWeight: 800 }}>
              ${product.price.toFixed(2)}
            </span>
            {product.compareAtPrice && (
              <span className="price-compare" style={{ fontSize: 16 }}>
                ${product.compareAtPrice.toFixed(2)}
              </span>
            )}
          </div>

          <p
            style={{
              margin: 0,
              fontSize: 13.5,
              color: "var(--muted)",
              lineHeight: 1.6,
            }}
          >
            {product.shortDescription}
          </p>

          <div>
            <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>
              Size: {size}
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

          <div>
            <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>
              Color: {color}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {product.colors.map((c) => (
                <button
                  key={c}
                  className={`color-swatch-lg ${color === c ? "active" : ""}`}
                  onClick={() => setColor(c)}
                  title={c}
                >
                  <span style={{ background: getColorHex(c) }} />
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: 10,
              alignItems: "center",
              marginTop: 6,
            }}
          >
            <div className="qty-stepper">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <MinusIcon size={14} />
              </button>
              <span>{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <PlusIcon size={14} />
              </button>
            </div>
            <button
              className="btn btn-dark"
              style={{ flex: 1 }}
              onClick={handleAdd}
            >
              <BagIcon size={16} />
              Add — ${(product.price * qty).toFixed(2)}
            </button>
            <button
              className={`card-circle-btn ${saved ? "wishlisted" : ""}`}
              style={{ width: 42, height: 42 }}
              onClick={() => toggleWishlist(product.id, product.name)}
              aria-label="Toggle wishlist"
            >
              <HeartIcon size={17} filled={saved} />
            </button>
          </div>

          <button
            className="link-arrow"
            style={{ marginTop: 4, alignSelf: "flex-start" }}
            onClick={() => {
              onClose();
              navigate(`/products/${product.id}`);
            }}
          >
            View Full Product Details <ArrowRightIcon size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function QuickViewModal({ product, onClose }) {
  if (!product) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <QuickViewContent key={product.id} product={product} onClose={onClose} />
    </div>
  );
}
