import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";
import { ArrowRightIcon, HeartIcon } from "../components/Icons";

export default function WishlistPage({ onQuickView }) {
  const { wishlist } = useCart();
  const navigate = useNavigate();
  const savedItems = products.filter((p) => wishlist.includes(p.id));

  return (
    <div>
      <div className="page-banner">
        <div className="page-banner-inner">
          <div>
            <span className="eyebrow">Saved Favorites</span>
            <h1 className="section-title" style={{ marginTop: 6 }}>
              Your Wishlist ({savedItems.length})
            </h1>
            <p className="section-sub">
              Alaabta aad jeclaatay ee aad dib ugu soo laaban karto mar kasta.
            </p>
          </div>
          <button
            className="btn btn-light"
            onClick={() => navigate("/products")}
          >
            Continue Shopping
          </button>
        </div>
      </div>

      <div className="container">
        {savedItems.length === 0 ? (
          <div className="empty-state">
            <HeartIcon
              size={42}
              style={{ margin: "0 auto 14px", color: "var(--gold)" }}
            />
            <h2 className="font-display" style={{ fontSize: 28 }}>
              No saved items yet
            </h2>
            <p style={{ color: "var(--muted)", margin: "10px 0 24px" }}>
              Taabo calaamadda wadnaha (♥) si aad u kaydiso kabaha iyo
              boorsooyinka aad ka heshay.
            </p>
            <button
              className="btn btn-dark btn-lg"
              onClick={() => navigate("/products")}
            >
              Discover Collection <ArrowRightIcon size={17} />
            </button>
          </div>
        ) : (
          <div className="grid-cards">
            {savedItems.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
