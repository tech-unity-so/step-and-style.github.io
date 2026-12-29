import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import heroBagsImg from "../assets/hero-bags.jpg";
import heroCampaignImg from "../assets/hero-campaign.jpg";
import heroMensImg from "../assets/hero-mens.jpg";
import spotlightTravelImg from "../assets/spotlight-travel.jpg";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import {
  CATEGORIES,
  CATEGORY_META,
  LOOKBOOK_GALLERY,
  STYLE_COMMUNITY,
  TESTIMONIALS,
  products,
} from "../data/products";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  HeadphonesIcon,
  InstagramIcon,
  RefreshIcon,
  SparklesIcon,
  StarIcon,
  TruckIcon,
  WalletIcon,
} from "../components/Icons";

const HOME_TABS = ["All", "Men", "Women", "Bags", "Luxury"];

const HERO_SLIDES = [
  {
    id: "campaign",
    kicker: "2026 Flagship Campaign",
    headline: (
      <>
        Step &amp; Style.
        <br />
        Walk with <em>Confidence</em>
      </>
    ),
    subcopy:
      "Hand-curated luxury footwear & structured leather bags in Velvet Obsidian, Champagne Beige, and Burnished Cognac — tailored for timeless Somali elegance.",
    ctaLabel: "Shop Collection",
    ctaCategory: "All",
    secondaryLabel: "Explore Bags",
    secondaryCategory: "Women's Bags",
    image: heroCampaignImg,
    spotlightProductId: "ss-01",
  },
  {
    id: "bags",
    kicker: "The Handbag Atelier",
    headline: (
      <>
        Sculpted in <em>Warm</em>
        <br />
        Cashmere &amp; Cognac
      </>
    ),
    subcopy:
      "From architectural totes to quilted evening shoulder bags — every silhouette pairs bold structure with effortless sophistication.",
    ctaLabel: "Shop Women's Bags",
    ctaCategory: "Women's Bags",
    secondaryLabel: "Shop Heels",
    secondaryCategory: "Women's Shoes",
    image: heroBagsImg,
    spotlightProductId: "ss-10",
  },
  {
    id: "mens",
    kicker: "Gentlemen's Heritage Edit",
    headline: (
      <>
        Crafted for <em>Command</em>
        <br />
        &amp; Distinction
      </>
    ),
    subcopy:
      "Burnished Italian-style derby shoes, obsidian Chelsea boots, and executive leather briefcases built to elevate every step.",
    ctaLabel: "Shop Men's Shoes",
    ctaCategory: "Men's Shoes",
    secondaryLabel: "Shop Briefcases",
    secondaryCategory: "Men's Bags",
    image: heroMensImg,
    spotlightProductId: "ss-16",
  },
];

const MARQUEE_ITEMS = [
  "Free Delivery Over $100",
  "ZAAD & eDahab Accepted",
  "10% Off First Order • STEP10",
  "7-Day Easy Size Exchange",
  "18+ Curated Luxury Styles",
  "Same-Day Mogadishu Delivery",
];

export default function HomePage({ setSelectedCategory, onQuickView }) {
  const navigate = useNavigate();
  const { showToast } = useCart();
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeTab, setActiveTab] = useState("All");
  const [newsletterEmail, setNewsletterEmail] = useState("");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const featuredProducts = useMemo(() => {
    if (activeTab === "Men") {
      return products.filter((p) => p.category.startsWith("Men's")).slice(0, 4);
    }
    if (activeTab === "Women") {
      return products
        .filter((p) => p.category.startsWith("Women's"))
        .slice(0, 4);
    }
    if (activeTab === "Bags") {
      return products.filter((p) => p.category.includes("Bags")).slice(0, 4);
    }
    if (activeTab === "Luxury") {
      return products.filter((p) => p.quality === "Luxury").slice(0, 4);
    }
    return products.filter((p) => p.isFeatured).slice(0, 8);
  }, [activeTab]);

  const goCategory = (cat) => {
    setSelectedCategory(cat);
    navigate("/products");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openProduct = (id) => {
    navigate(`/products/${id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    showToast("Mahadsanid! Use promo code STEP10 for 10% off.", "success");
    setNewsletterEmail("");
  };

  const prevSlide = () =>
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);

  const duffleProduct = products.find((p) => p.id === "ss-13");
  const pouchProduct = products.find((p) => p.id === "ss-15");

  return (
    <div>
      {/* FULL-BLEED INTERACTIVE HERO SLIDESHOW */}
      <section className="hero-showcase" aria-label="Featured Campaigns">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === slideIdx;
          const spotlight = products.find(
            (p) => p.id === slide.spotlightProductId
          );
          return (
            <div
              key={slide.id}
              className={`hero-slide ${isActive ? "active" : ""}`}
              aria-hidden={!isActive}
            >
              <img
                src={slide.image}
                alt={slide.kicker}
                className="hero-slide-img"
              />
              <div className="hero-slide-overlay" />

              <div className="hero-slide-inner">
                <span className="hero-kicker">
                  <SparklesIcon size={13} />
                  {slide.kicker}
                </span>
                <h1 className="hero-headline">{slide.headline}</h1>
                <p className="hero-subcopy">{slide.subcopy}</p>

                <div className="hero-cta-row">
                  <button
                    className="btn btn-gold btn-lg"
                    onClick={() => goCategory(slide.ctaCategory)}
                  >
                    {slide.ctaLabel} <ArrowRightIcon size={17} />
                  </button>
                  <button
                    className="btn btn-outline-light btn-lg"
                    onClick={() => goCategory(slide.secondaryCategory)}
                  >
                    {slide.secondaryLabel}
                  </button>
                </div>
              </div>

              {spotlight && (
                <div
                  className="hero-floating-glass"
                  onClick={() => openProduct(spotlight.id)}
                >
                  <img src={spotlight.images[0]} alt={spotlight.name} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 10.5,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: "var(--gold-light)",
                        fontWeight: 700,
                      }}
                    >
                      Featured Piece
                    </div>
                    <strong
                      style={{
                        display: "block",
                        fontSize: 14,
                        color: "#fffaf2",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {spotlight.name}
                    </strong>
                    <span
                      style={{
                        fontSize: 13.5,
                        color: "var(--gold-light)",
                        fontWeight: 800,
                      }}
                    >
                      ${spotlight.price.toFixed(2)} • Shop →
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        <div className="hero-controls">
          <div className="hero-dots">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                className={`hero-dot ${idx === slideIdx ? "active" : ""}`}
                onClick={() => setSlideIdx(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
          <div className="hero-arrow-group">
            <button
              className="hero-arrow-btn"
              onClick={prevSlide}
              aria-label="Previous slide"
            >
              <ArrowLeftIcon size={17} />
            </button>
            <button
              className="hero-arrow-btn"
              onClick={nextSlide}
              aria-label="Next slide"
            >
              <ArrowRightIcon size={17} />
            </button>
          </div>
        </div>
      </section>

      {/* ANIMATED LUXURY MARQUEE */}
      <div className="marquee-bar" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (text, idx) => (
              <span
                key={idx}
                style={{ display: "inline-flex", alignItems: "center", gap: 36 }}
              >
                <span>{text}</span>
                <span className="marquee-dot">✦</span>
              </span>
            )
          )}
        </div>
      </div>

      {/* TRUST PERKS */}
      <div className="container" style={{ paddingBottom: 12 }}>
        <div className="perks-grid">
          <div className="perk-card">
            <div className="perk-icon">
              <TruckIcon size={21} />
            </div>
            <div>
              <strong>Fast Delivery</strong>
              <span>Same-day Mogadishu • Free over $100</span>
            </div>
          </div>
          <div className="perk-card">
            <div className="perk-icon">
              <WalletIcon size={21} />
            </div>
            <div>
              <strong>Mobile Money</strong>
              <span>ZAAD, eDahab &amp; Cash on Delivery</span>
            </div>
          </div>
          <div className="perk-card">
            <div className="perk-icon">
              <RefreshIcon size={21} />
            </div>
            <div>
              <strong>7-Day Exchange</strong>
              <span>Easy size or color swaps</span>
            </div>
          </div>
          <div className="perk-card">
            <div className="perk-icon">
              <HeadphonesIcon size={21} />
            </div>
            <div>
              <strong>24/7 Support</strong>
              <span>Instant WhatsApp concierge</span>
            </div>
          </div>
        </div>
      </div>

      {/* SHOP BY CATEGORY */}
      <section className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">Curated Departments</span>
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-sub">
              Ka dooro qeybta aad rabto — Kabo iyo Boorsooyin tayo sare leh.
            </p>
          </div>
          <button className="link-arrow" onClick={() => goCategory("All")}>
            View All {products.length} Items <ArrowRightIcon size={15} />
          </button>
        </div>

        <div className="cat-grid">
          {CATEGORIES.map((cat) => {
            const sample = products.find((p) => p.category === cat);
            const count = products.filter((p) => p.category === cat).length;
            const meta = CATEGORY_META[cat];
            return (
              <button
                key={cat}
                className="cat-card"
                onClick={() => goCategory(cat)}
              >
                <div className="cat-img-wrap">
                  <img src={sample.images[0]} alt={cat} loading="lazy" />
                  <span className="cat-count-pill">{count} styles</span>
                </div>
                <div className="cat-body">
                  <div>
                    <div className="cat-title">{cat}</div>
                    <div className="cat-sub">{meta?.somali}</div>
                  </div>
                  <span className="cat-arrow">
                    <ArrowRightIcon size={14} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* FEATURED COLLECTION */}
      <section className="container" style={{ paddingTop: 18 }}>
        <div className="section-header">
          <div>
            <span className="eyebrow">Handpicked Favorites</span>
            <h2 className="section-title">Featured Collection</h2>
          </div>

          <div className="filter-tabs" role="tablist">
            {HOME_TABS.map((tab) => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === tab}
                className={`filter-tab ${activeTab === tab ? "active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid-cards">
          {featuredProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onQuickView={onQuickView}
            />
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 38 }}>
          <button
            className="btn btn-dark btn-lg"
            onClick={() => goCategory("All")}
          >
            Browse All {products.length} Products <ArrowRightIcon size={17} />
          </button>
        </div>
      </section>

      {/* TRAVEL & ACCESSORIES SPOTLIGHT */}
      <section className="container" style={{ paddingTop: 22 }}>
        <div className="spotlight-section">
          <div className="spotlight-media">
            <img
              src={spotlightTravelImg}
              alt="Luxury travel weekender duffle and leather accessories flat lay"
            />
          </div>
          <div className="spotlight-content">
            <span className="eyebrow eyebrow-light">Editor&apos;s Spotlight</span>
            <h2>The Art of Elevated Travel</h2>
            <p>
              Safarkaaga u beddel waayo-aragnimo xarrago leh. Pair our
              cabin-ready canvas &amp; cognac leather duffle with RFID passport
              protection and artisan shoe care essentials.
            </p>

            <div className="spotlight-mini-cards">
              {duffleProduct && (
                <div
                  className="spotlight-mini-card"
                  onClick={() => openProduct(duffleProduct.id)}
                >
                  <img
                    src={duffleProduct.images[0]}
                    alt={duffleProduct.name}
                  />
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: "#fffaf2" }}>
                      Weekender Duffle
                    </div>
                    <div style={{ fontSize: 12, color: "var(--gold-light)", fontWeight: 700 }}>
                      ${duffleProduct.price}
                    </div>
                  </div>
                </div>
              )}
              {pouchProduct && (
                <div
                  className="spotlight-mini-card"
                  onClick={() => openProduct(pouchProduct.id)}
                >
                  <img src={pouchProduct.images[0]} alt={pouchProduct.name} />
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: "#fffaf2" }}>
                      Passport Pouch
                    </div>
                    <div style={{ fontSize: 12, color: "var(--gold-light)", fontWeight: 700 }}>
                      ${pouchProduct.price}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div style={{ marginTop: 8 }}>
              <button
                className="btn btn-gold"
                onClick={() => goCategory("Travel & Accessories")}
              >
                Shop Travel Edit <ArrowRightIcon size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* DUAL EDITORIAL LOOKBOOK */}
      <section className="container" style={{ paddingTop: 22 }}>
        <div className="editorial-grid">
          <div
            className="editorial-card"
            onClick={() => goCategory("Men's Shoes")}
          >
            <img src={heroMensImg} alt="Men's Footwear Collection" loading="lazy" />
            <div className="editorial-overlay">
              <span className="eyebrow eyebrow-light">Men&apos;s Edit</span>
              <h3>Command Every Step</h3>
              <p>
                Structured Chelsea boots, cognac Italian derbies, and executive
                briefcases crafted for distinguished presence.
              </p>
              <button
                className="btn btn-gold btn-sm"
                style={{ width: "fit-content" }}
              >
                Shop Men&apos;s <ArrowRightIcon size={14} />
              </button>
            </div>
          </div>

          <div
            className="editorial-card"
            onClick={() => goCategory("Women's Bags")}
          >
            <img src={heroBagsImg} alt="Women's Bags Collection" loading="lazy" />
            <div className="editorial-overlay">
              <span className="eyebrow eyebrow-light">Women&apos;s Edit</span>
              <h3>Effortless Elegance</h3>
              <p>
                Sienna saddle bags, cashmere beige totes, and quilted classics
                that transform every outfit from day to evening.
              </p>
              <button
                className="btn btn-gold btn-sm"
                style={{ width: "fit-content" }}
              >
                Shop Women&apos;s <ArrowRightIcon size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* LOOKBOOK MASONRY GALLERY */}
      <section className="container" style={{ paddingTop: 28 }}>
        <div className="section-header">
          <div>
            <span className="eyebrow">Visual Story</span>
            <h2 className="section-title">The 2026 Lookbook</h2>
            <p className="section-sub">
              Sawirro xul ah oo muujinaya bilicda iyo midabbada Step &amp; Style.
            </p>
          </div>
          <button className="link-arrow" onClick={() => goCategory("All")}>
            Shop Every Look <ArrowRightIcon size={15} />
          </button>
        </div>

        <div className="lookbook-grid">
          {LOOKBOOK_GALLERY.map((item) => (
            <div
              key={item.id}
              className={`lookbook-tile ${item.tall ? "tall" : ""} ${
                item.wide ? "wide" : ""
              }`}
              onClick={() => goCategory(item.category)}
            >
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="lookbook-caption">
                <strong>{item.title}</strong>
                <span>{item.subtitle} →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* QUALITY TIERS */}
      <section className="tiers-section">
        <div className="tiers-inner">
          <div style={{ maxWidth: 620 }}>
            <span className="eyebrow eyebrow-light">Our Craftsmanship</span>
            <h2
              className="section-title"
              style={{ color: "#fffaf2", marginTop: 10 }}
            >
              Three Standards of Excellence
            </h2>
            <p
              style={{
                color: "rgba(243, 236, 224, 0.8)",
                fontSize: 15,
                margin: "10px 0 0",
              }}
            >
              Every piece in Step &amp; Style is categorized clearly so you
              always know the exact finish, material, and value you receive.
            </p>
          </div>

          <div className="tiers-grid">
            <div className="tier-card" onClick={() => goCategory("All")}>
              <span className="badge badge-standard">Standard</span>
              <h3>Everyday Essential</h3>
              <p>
                Clean silhouettes and lightweight materials built for daily
                comfort and reliable city wear.
              </p>
              <ul className="tier-list">
                <li><CheckIcon size={15} /> Breathable modern materials</li>
                <li><CheckIcon size={15} /> Cushioned everyday comfort</li>
                <li><CheckIcon size={15} /> Smart accessible pricing</li>
              </ul>
            </div>

            <div className="tier-card featured" onClick={() => goCategory("All")}>
              <span
                className="badge"
                style={{
                  background: "var(--gold-gradient)",
                  color: "var(--obsidian)",
                  display: "inline-flex",
                  gap: 5,
                }}
              >
                <SparklesIcon size={12} /> Premium • Most Popular
              </span>
              <h3>Refined Heritage</h3>
              <p>
                Our signature balance of full-grain leather, reinforced
                stitching, and timeless executive design.
              </p>
              <ul className="tier-list">
                <li><CheckIcon size={15} /> Full-grain &amp; Saffiano finishes</li>
                <li><CheckIcon size={15} /> Elevated anti-slip soles</li>
                <li><CheckIcon size={15} /> Gift-ready dust bag packaging</li>
              </ul>
            </div>

            <div className="tier-card" onClick={() => goCategory("All")}>
              <span className="badge badge-luxury">Luxury</span>
              <h3>Collector&apos;s Edition</h3>
              <p>
                Small-batch Italian-inspired leather goods with bespoke brass
                hardware and superior durability.
              </p>
              <ul className="tier-list">
                <li><CheckIcon size={15} /> Hand-finished lambskin &amp; calfskin</li>
                <li><CheckIcon size={15} /> Limited seasonal quantities</li>
                <li><CheckIcon size={15} /> Priority concierge &amp; care guide</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container" style={{ paddingTop: 48 }}>
        <div className="section-header">
          <div>
            <span className="eyebrow">Trusted Across Somalia</span>
            <h2 className="section-title">What Our Customers Say</h2>
          </div>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item) => (
            <div key={item.id} className="testimonial-card">
              <div>
                <div className="testimonial-stars" style={{ marginBottom: 14 }}>
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <StarIcon key={i} size={16} />
                  ))}
                </div>
                <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">{item.name[0]}</div>
                <div>
                  <strong style={{ display: "block", fontSize: 14 }}>
                    {item.name}
                  </strong>
                  <span style={{ fontSize: 12.5, color: "var(--muted)" }}>
                    {item.city} • Verified Buyer ({item.product})
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COMMUNITY STYLE GALLERY */}
      <section className="container" style={{ paddingTop: 28 }}>
        <div
          style={{
            textAlign: "center",
            maxWidth: 560,
            margin: "0 auto 28px",
          }}
        >
          <span className="eyebrow" style={{ justifyContent: "center" }}>
            #StepAndStyle
          </span>
          <h2 className="section-title">Style It Your Way</h2>
          <p className="section-sub" style={{ margin: "8px auto 0" }}>
            Ku tag @stepandstyle.so si aad uga soo muuqato galeriigayaga rasmiga ah.
          </p>
        </div>

        <div className="community-grid">
          {STYLE_COMMUNITY.map((post) => (
            <div
              key={post.id}
              className="community-card"
              onClick={() => openProduct(post.productId)}
            >
              <img src={post.image} alt={post.handle} loading="lazy" />
              <div className="community-overlay">
                <InstagramIcon size={20} />
                <span>{post.handle}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="container" style={{ paddingTop: 32 }}>
        <div className="newsletter-box">
          <div>
            <span className="eyebrow">Step &amp; Style Private Club</span>
            <h2 className="section-title" style={{ marginTop: 10 }}>
              Unlock 10% Off Your First Order
            </h2>
            <p className="section-sub">
              Isku qor si aad u hesho dalabyada gaarka ah, kabaha cusub, iyo
              koodhka qiimo dhimista{" "}
              <strong style={{ color: "var(--obsidian)" }}>STEP10</strong>.
            </p>
          </div>
          <form className="newsletter-form" onSubmit={handleNewsletter}>
            <input
              className="input"
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address..."
            />
            <button className="btn btn-dark" type="submit">
              Claim 10% Off
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
