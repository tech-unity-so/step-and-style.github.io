import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { COLOR_OPTIONS } from "../data/products";
import { BagIcon, EyeIcon, HeartIcon, StarIcon } from "./Icons";

function getColorHex(name) {
  return COLOR_OPTIONS.find((c) => c.name === name)?.hex || "#D8CBB8";
}

function getQualityBadgeClass(quality) {
  if (quality === "Luxury") return "badge badge-luxury";
  if (quality === "Premium") return "badge badge-premium";
  return "badge badge-standard";
}

export default function ProductCard({ product, onQuickView }) {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const navigate = useNavigate();
  const saved = isWishlisted(product.id);
  const hasDiscount =
    product.compareAtPrice && product.compareAtPrice > product.price;
  const discountPct = hasDiscount
    ? Math.round(
        ((product.compareAtPrice - product.price) / product.compareAtPrice) *
          100
      )
    : 0;

  const openDetails = () => {
    navigate(`/products/${product.id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <article className="product-card">
      <div className="product-media" onClick={openDetails}>
        <img
          src={product.images[0]}
          alt={product.name}
          className="img-primary"
          loading="lazy"
        />
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} alternate view`}
            className="img-secondary"
            loading="lazy"
          />
        )}

        <div className="product-badges">
          <span className={getQualityBadgeClass(product.quality)}>
            {product.quality}
          </span>
          {hasDiscount && (
            <span className="badge badge-sale">-{discountPct}%</span>
          )}
          {product.badge && !hasDiscount && (
            <span className="badge badge-dark">{product.badge}</span>
          )}
        </div>

        <div
          className="product-float-actions"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className={`card-circle-btn ${saved ? "wishlisted" : ""}`}
            onClick={() => toggleWishlist(product.id, product.name)}
            aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
            title={saved ? "Saved" : "Save to wishlist"}
          >
            <HeartIcon size={16} filled={saved} />
          </button>
          {onQuickView && (
            <button
              className="card-circle-btn"
              onClick={() => onQuickView(product)}
              aria-label="Quick view"
              title="Quick view"
            >
              <EyeIcon size={16} />
            </button>
          )}
        </div>

        <div
          className="product-quick-bar"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="btn btn-dark btn-sm"
            style={{ width: "100%", borderRadius: 10 }}
            onClick={() => addToCart(product)}
          >
            <BagIcon size={15} />
            Quick Add — ${product.price.toFixed(2)}
          </button>
        </div>
      </div>

      <div className="product-info">
        <div className="product-meta-top">
          <span className="product-cat">{product.category}</span>
          <span className="rating-inline">
            <StarIcon size={13} className="star-gold" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="reviews-count">({product.reviews})</span>
          </span>
        </div>

        <h3 className="product-name" onClick={openDetails}>
          {product.name}
        </h3>
        <p className="product-desc-short">{product.shortDescription}</p>

        <div className="product-bottom">
          <div className="price-wrap">
            <span className="price-current">${product.price.toFixed(2)}</span>
            {hasDiscount && (
              <span className="price-compare">
                ${product.compareAtPrice.toFixed(2)}
              </span>
            )}
          </div>
          <div className="swatch-dots" title={product.colors.join(", ")}>
            {product.colors.map((colorName) => (
              <span
                key={colorName}
                className="swatch-dot"
                style={{ background: getColorHex(colorName) }}
                title={colorName}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="product-card-actions">
        <button className="btn btn-light btn-sm" onClick={openDetails}>
          Details
        </button>
        <button
          className="btn btn-dark btn-sm"
          onClick={() => addToCart(product)}
        >
          Add to Bag
        </button>
      </div>
    </article>
  );
}
