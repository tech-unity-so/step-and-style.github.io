import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import {
  CATEGORIES,
  COLOR_OPTIONS,
  QUALITIES,
  products,
} from "../data/products";
import { CloseIcon, SearchIcon, SlidersIcon } from "../components/Icons";

export default function ProductsPage({
  search,
  setSearch,
  selectedCategory,
  setSelectedCategory,
  onQuickView,
}) {
  const navigate = useNavigate();
  const [quality, setQuality] = useState("All");
  const [priceRange, setPriceRange] = useState("All");
  const [colorFilter, setColorFilter] = useState("All");
  const [sort, setSort] = useState("default");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = products.filter((p) => {
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q);
      const matchCat =
        selectedCategory === "All" || p.category === selectedCategory;
      const matchQual = quality === "All" || p.quality === quality;
      const matchColor =
        colorFilter === "All" || p.colors.includes(colorFilter);
      const matchPrice =
        priceRange === "All" ||
        (priceRange === "low" && p.price <= 50) ||
        (priceRange === "mid" && p.price > 50 && p.price <= 100) ||
        (priceRange === "high" && p.price > 100);
      return matchSearch && matchCat && matchQual && matchPrice && matchColor;
    });

    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating")
      list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === "reviews")
      list = [...list].sort((a, b) => b.reviews - a.reviews);
    return list;
  }, [search, selectedCategory, quality, priceRange, colorFilter, sort]);

  const hasActiveFilters =
    selectedCategory !== "All" ||
    quality !== "All" ||
    priceRange !== "All" ||
    colorFilter !== "All" ||
    search.trim() !== "";

  const resetFilters = () => {
    setSelectedCategory("All");
    setQuality("All");
    setPriceRange("All");
    setColorFilter("All");
    setSearch("");
    setSort("default");
  };

  return (
    <div>
      <div className="page-banner">
        <div className="page-banner-inner">
          <div>
            <div className="breadcrumbs">
              <button onClick={() => navigate("/")}>Home</button>
              <span>/</span>
              <span style={{ color: "var(--obsidian)", fontWeight: 600 }}>
                Products
              </span>
            </div>
            <h1 className="section-title" style={{ marginTop: 4 }}>
              {selectedCategory === "All" ? "Our Collection" : selectedCategory}
            </h1>
            <p className="section-sub">
              Showing <strong>{filtered.length}</strong> of {products.length}{" "}
              curated shoes, bags &amp; travel essentials.
            </p>
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <button
              className="btn btn-light btn-sm mobile-filter-toggle"
              onClick={() => setMobileFiltersOpen((v) => !v)}
            >
              <SlidersIcon size={15} />
              Filters
            </button>
            <div style={{ position: "relative" }}>
              <SearchIcon
                size={15}
                style={{
                  position: "absolute",
                  left: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--muted)",
                }}
              />
              <input
                className="input"
                style={{ paddingLeft: 36, minWidth: 210 }}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
              />
            </div>
            <select
              className="select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort products"
            >
              <option value="default">Sort: Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="reviews">Most Reviewed</option>
            </select>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="shop-layout">
          <aside className={`sidebar ${mobileFiltersOpen ? "mobile-open" : ""}`}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingBottom: 12,
                borderBottom: "1px solid var(--beige-border)",
              }}
            >
              <h3 className="font-display" style={{ fontSize: 19 }}>
                Filter Products
              </h3>
              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "var(--gold)",
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Clear All
                </button>
              )}
            </div>

            <div className="filter-group">
              <span className="filter-group-title">Category</span>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <label
                  className={`filter-option ${
                    selectedCategory === "All" ? "active" : ""
                  }`}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <input
                      type="radio"
                      name="cat"
                      checked={selectedCategory === "All"}
                      onChange={() => setSelectedCategory("All")}
                    />
                    All Products
                  </span>
                  <span>{products.length}</span>
                </label>
                {CATEGORIES.map((c) => {
                  const count = products.filter((p) => p.category === c).length;
                  return (
                    <label
                      key={c}
                      className={`filter-option ${
                        selectedCategory === c ? "active" : ""
                      }`}
                    >
                      <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <input
                          type="radio"
                          name="cat"
                          checked={selectedCategory === c}
                          onChange={() => setSelectedCategory(c)}
                        />
                        {c}
                      </span>
                      <span>{count}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="filter-group">
              <span className="filter-group-title">Price Range</span>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {[
                  ["All", "All Prices"],
                  ["low", "$0 – $50"],
                  ["mid", "$50 – $100"],
                  ["high", "$100+"],
                ].map(([val, label]) => (
                  <label
                    key={val}
                    className={`filter-option ${
                      priceRange === val ? "active" : ""
                    }`}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <input
                        type="radio"
                        name="price"
                        checked={priceRange === val}
                        onChange={() => setPriceRange(val)}
                      />
                      {label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <span className="filter-group-title">Quality Tier</span>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {["All", ...QUALITIES].map((q) => (
                  <label
                    key={q}
                    className={`filter-option ${quality === q ? "active" : ""}`}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <input
                        type="radio"
                        name="quality"
                        checked={quality === q}
                        onChange={() => setQuality(q)}
                      />
                      {q === "All" ? "All Qualities" : q}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <span className="filter-group-title">Color</span>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <button
                  className={`btn btn-sm ${
                    colorFilter === "All" ? "btn-dark" : "btn-light"
                  }`}
                  style={{ padding: "5px 12px", fontSize: 12 }}
                  onClick={() => setColorFilter("All")}
                >
                  All
                </button>
                {COLOR_OPTIONS.map((c) => (
                  <button
                    key={c.name}
                    className={`color-swatch-lg ${
                      colorFilter === c.name ? "active" : ""
                    }`}
                    onClick={() => setColorFilter(c.name)}
                    title={c.name}
                    aria-label={c.name}
                  >
                    <span style={{ background: c.hex }} />
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div>
            {hasActiveFilters && (
              <div className="filter-chips">
                {selectedCategory !== "All" && (
                  <button
                    className="filter-chip"
                    onClick={() => setSelectedCategory("All")}
                  >
                    {selectedCategory} <CloseIcon size={12} />
                  </button>
                )}
                {priceRange !== "All" && (
                  <button
                    className="filter-chip"
                    onClick={() => setPriceRange("All")}
                  >
                    Price: {priceRange} <CloseIcon size={12} />
                  </button>
                )}
                {quality !== "All" && (
                  <button
                    className="filter-chip"
                    onClick={() => setQuality("All")}
                  >
                    {quality} <CloseIcon size={12} />
                  </button>
                )}
                {colorFilter !== "All" && (
                  <button
                    className="filter-chip"
                    onClick={() => setColorFilter("All")}
                  >
                    {colorFilter} <CloseIcon size={12} />
                  </button>
                )}
                {search.trim() && (
                  <button
                    className="filter-chip"
                    onClick={() => setSearch("")}
                  >
                    &ldquo;{search}&rdquo; <CloseIcon size={12} />
                  </button>
                )}
              </div>
            )}

            {filtered.length === 0 ? (
              <div className="empty-state">
                <SearchIcon
                  size={36}
                  style={{ margin: "0 auto 12px", color: "var(--gold)" }}
                />
                <h3 className="font-display" style={{ fontSize: 24 }}>
                  No matching items found
                </h3>
                <p style={{ color: "var(--muted)", margin: "8px 0 20px" }}>
                  Ma jiraan alaabo la jaanqaadaya raadintaada. Isku day inaad
                  beddesho filters-ka.
                </p>
                <button className="btn btn-dark" onClick={resetFilters}>
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid-cards">
                {filtered.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onQuickView={onQuickView}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
