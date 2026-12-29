
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

import {
  BagIcon,
  BrandMark,
  CloseIcon,
  HeartIcon,
  MenuIcon,
  SearchIcon,
} from "./Icons";

const NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "Products", path: "/products" },
  { label: "Dashboard", path: "/dashboard" },
  { label: "Contact", path: "/contact" },
];

export default function Header({
  search,
  setSearch,
  onOpenCart,
  activePath,
  user,
  onLogout,
}) {
  const { totalItems, wishlist } = useCart();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (path) => {
    navigate(path);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isActive = (path) =>
    path === "/"
      ? activePath === "/"
      : activePath.startsWith(path);

  const handleLogout = () => {
    setMobileOpen(false);
    onLogout();
  };

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          {/* Brand */}
          <button
            className="brand-btn"
            onClick={() => go("/")}
            aria-label="Step & Style Home"
          >
            <BrandMark size={38} />

            <div>
              <div className="brand-title">
                Step &amp; Style
              </div>

              <div className="brand-sub">
                Walk with Confidence
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="nav-links" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.path}
                className={`nav-btn ${
                  isActive(item.path) ? "active" : ""
                }`}
                onClick={() => go(item.path)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="topbar-actions">
            {/* Search */}
            <div className="search-wrap">
              <SearchIcon
                size={15}
                className="search-icon"
              />

              <input
                className="search-input-dark"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);

                  if (activePath !== "/products") {
                    navigate("/products");
                  }
                }}
                placeholder="Search shoes & bags..."
                aria-label="Search products"
              />
            </div>

            {/* Wishlist */}
            <button
              className="icon-btn-dark"
              onClick={() => go("/wishlist")}
              aria-label={`Wishlist (${wishlist.length} items)`}
              title="Saved Wishlist"
            >
              <HeartIcon
                size={18}
                filled={wishlist.length > 0}
              />

              {wishlist.length > 0 && (
                <span className="count-badge">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Bag */}
            <button
              className="pill-bag-btn"
              onClick={onOpenCart}
              aria-label={`Shopping bag (${totalItems} items)`}
            >
              <BagIcon size={17} />

              <span className="pill-bag-label">
                Bag
              </span>

              <span>({totalItems})</span>
            </button>

            {/* Account / Logout */}
            <button
              className="account-btn"
              onClick={handleLogout}
              title="Sign out"
            >
              {user?.name?.split(" ")[0] || "Account"}
              {" · Sign out"}
            </button>

            {/* Mobile Menu Button */}
            <button
              className="icon-btn-dark mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <MenuIcon size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div
          className="mobile-nav-overlay"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="mobile-nav-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <BrandMark size={34} />

                <span
                  className="brand-title"
                  style={{ fontSize: 19 }}
                >
                  Step &amp; Style
                </span>
              </div>

              <button
                className="icon-btn-dark"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            {/* Mobile Search */}
            <div style={{ position: "relative" }}>
              <SearchIcon
                size={15}
                style={{
                  position: "absolute",
                  left: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "rgba(245,240,230,0.6)",
                }}
              />

              <input
                className="search-input-dark"
                style={{ width: "100%" }}
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);

                  if (activePath !== "/products") {
                    go("/products");
                  }
                }}
                placeholder="Search products..."
              />
            </div>

            {/* Mobile Links */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              {[
                ...NAV_ITEMS,
                {
                  label: `Wishlist (${wishlist.length})`,
                  path: "/wishlist",
                },
              ].map((item) => (
                <button
                  key={item.path}
                  className={`nav-btn ${
                    isActive(item.path) ? "active" : ""
                  }`}
                  style={{
                    textAlign: "left",
                    padding: "12px 16px",
                    fontSize: 15,
                  }}
                  onClick={() => go(item.path)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Logout */}
            <button
              className="mobile-signout"
              onClick={handleLogout}
            >
              Sign out
            </button>

            {/* Footer */}
            <div
              style={{
                marginTop: "auto",
                paddingTop: 20,
                borderTop: "1px solid rgba(216,203,184,0.2)",
                fontSize: 12.5,
                color: "rgba(243,236,224,0.7)",
              }}
            >
              <div>
                Ku Soco Kalsooni • Mogadishu, Somalia
              </div>

              <div style={{ marginTop: 6 }}>
                support@stepandstyle.so
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
