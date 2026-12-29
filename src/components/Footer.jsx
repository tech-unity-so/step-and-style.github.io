import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { CATEGORIES, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "../data/products";
import {
  BrandMark,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./Icons";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ setSelectedCategory }) {
  const navigate = useNavigate();
  const { showToast } = useCart();
  const [email, setEmail] = useState("");

  const go = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goCategory = (cat) => {
    setSelectedCategory(cat);
    go("/products");
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast("Welcome to Step & Style VIP! Code: STEP10", "success");
    setEmail("");
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <BrandMark size={40} />
              <div>
                <div className="brand-title" style={{ fontSize: 22 }}>
                  Step &amp; Style
                </div>
                <div className="brand-sub">Walk with Confidence • Ku Soco Kalsooni</div>
              </div>
            </div>
            <p
              style={{
                marginTop: 16,
                fontSize: 14,
                lineHeight: 1.65,
                color: "rgba(243, 236, 224, 0.72)",
                maxWidth: 320,
              }}
            >
              Curated luxury footwear, structured leather bags, and travel
              essentials crafted in timeless black, ivory, and cashmere beige.
            </p>
            <div className="social-row">
              <a
                className="social-btn"
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon size={18} />
              </a>
              <a
                className="social-btn"
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  showToast("Follow @stepandstyle.so on Instagram", "info");
                }}
                aria-label="Instagram"
              >
                <InstagramIcon size={17} />
              </a>
              <a
                className="social-btn"
                href="#facebook"
                onClick={(e) => {
                  e.preventDefault();
                  showToast("Visit Step & Style Somalia on Facebook", "info");
                }}
                aria-label="Facebook"
              >
                <FacebookIcon size={17} />
              </a>
            </div>
          </div>

          <div>
            <div className="footer-heading">Collections</div>
            <ul className="footer-links">
              {CATEGORIES.map((cat) => (
                <li key={cat}>
                  <button onClick={() => goCategory(cat)}>{cat}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-heading">Quick Links</div>
            <ul className="footer-links">
              <li>
                <button onClick={() => go("/")}>Home</button>
              </li>
              <li>
                <button onClick={() => goCategory("All")}>All Products</button>
              </li>
              <li>
                <button onClick={() => go("/wishlist")}>Saved Wishlist</button>
              </li>
              <li>
                <button onClick={() => go("/dashboard")}>Store Dashboard</button>
              </li>
              <li>
                <button onClick={() => go("/contact")}>Contact &amp; FAQ</button>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Showroom &amp; VIP Updates</div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
                fontSize: 13.5,
                color: "rgba(243, 236, 224, 0.78)",
                marginBottom: 16,
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <MapPinIcon size={15} /> Maka Al-Mukarama Rd, Mogadishu
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <PhoneIcon size={15} /> {WHATSAPP_DISPLAY}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <MailIcon size={15} /> support@stepandstyle.so
              </span>
            </div>

            <form
              onSubmit={handleSubscribe}
              style={{ display: "flex", gap: 8 }}
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email for 10% off..."
                className="input"
                style={{
                  flex: 1,
                  minWidth: 0,
                  background: "rgba(255,255,255,0.08)",
                  borderColor: "rgba(216,203,184,0.28)",
                  color: "#fff",
                  padding: "10px 12px",
                  fontSize: 13,
                }}
              />
              <button className="btn btn-beige btn-sm" type="submit">
                Join
              </button>
            </form>

            <div className="payment-badges" style={{ marginTop: 18 }}>
              <span className="pay-pill">ZAAD</span>
              <span className="pay-pill">eDahab</span>
              <span className="pay-pill">Cash on Delivery</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© {CURRENT_YEAR} Step &amp; Style. All rights reserved.</div>
          <div>Designed with timeless minimalism • Mogadishu, Somalia</div>
        </div>
      </div>
    </footer>
  );
}
