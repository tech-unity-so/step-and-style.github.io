
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";

import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { WhatsAppIcon } from "./components/Icons";
import QuickViewModal from "./components/QuickViewModal";
import ToastContainer from "./components/Toast";

import { CartProvider } from "./context/CartContext";
import { WHATSAPP_NUMBER } from "./data/products";

import ContactPage from "./pages/ContactPage";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import ProductsPage from "./pages/ProductsPage";
import WishlistPage from "./pages/WishlistPage";

import "./index.css";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Hubinta user-ka login sameeyay
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("stepStyleCurrentUser") || "null"
      );
    } catch {
      return null;
    }
  });

  // Login iyo Register
  const handleLogin = (nextUser) => {
    localStorage.setItem(
      "stepStyleCurrentUser",
      JSON.stringify(nextUser)
    );

    // Keep the current URL so a shared link opens its page after login
    setUser(nextUser);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("stepStyleCurrentUser");
    setUser(null);
    setCartOpen(false);
    setQuickViewProduct(null);
    navigate("/", { replace: true });
  };

  // Haddii user uusan login samayn, muuji Login Page
  if (!user) {
    return <AuthPage onLogin={handleLogin} />;
  }

  const waFloatUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Salaan Step & Style! Waxaan rabaa caawinaad ku saabsan kabaha iyo boorsooyinka."
  )}`;

  return (
    <>
      <ScrollToTop />

      <Header
        search={search}
        setSearch={setSearch}
        onOpenCart={() => setCartOpen(true)}
        activePath={location.pathname}
        user={user}
        onLogout={handleLogout}
      />

      <main style={{ minHeight: "74vh" }}>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                setSelectedCategory={setSelectedCategory}
                onQuickView={setQuickViewProduct}
              />
            }
          />

          <Route
            path="/products"
            element={
              <ProductsPage
                search={search}
                setSearch={setSearch}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                onQuickView={setQuickViewProduct}
              />
            }
          />

          <Route
            path="/products/:id"
            element={
              <ProductDetailsPage
                onOpenCart={() => setCartOpen(true)}
                onQuickView={setQuickViewProduct}
              />
            }
          />

          <Route
            path="/dashboard"
            element={<DashboardPage />}
          />

          <Route
            path="/wishlist"
            element={
              <WishlistPage
                onQuickView={setQuickViewProduct}
              />
            }
          />

          <Route
            path="/contact"
            element={<ContactPage />}
          />

          <Route
            path="*"
            element={<NotFoundPage />}
          />
        </Routes>
      </main>

      <Footer
        setSelectedCategory={setSelectedCategory}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      <ToastContainer />

      <a
        className="wa-float"
        href={waFloatUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <WhatsAppIcon size={28} />
      </a>
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AppShell />
      </BrowserRouter>
    </CartProvider>
  );
}
