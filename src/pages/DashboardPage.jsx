
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { CATEGORIES, QUALITIES, products } from "../data/products";

import {
  ArrowRightIcon,
  BagIcon,
  BoxIcon,
  BrandMark,
  ChartIcon,
  HeartIcon,
  SearchIcon,
  SparklesIcon,
  StarIcon,
  WalletIcon,
} from "../components/Icons";

const TABS = [
  { id: "overview", label: "Overview", icon: ChartIcon },
  { id: "orders", label: "Orders", icon: BoxIcon },
  { id: "inventory", label: "Inventory", icon: SparklesIcon },
  { id: "cart", label: "Saved Cart", icon: BagIcon },
  { id: "wishlist", label: "Wishlist", icon: HeartIcon },
];

const MONTHLY_GOAL = 1200;

const QUALITY_COLORS = {
  Luxury: "#1B130D",
  Premium: "#B88948",
  Standard: "#DFD1BC",
};

const TODAY_LABEL = new Date().toLocaleDateString("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
});

// REVENUE CHART
function RevenueAreaChart({ totalRevenue }) {
  const base = Math.max(totalRevenue, 320);

  const points = [
    { day: "Mon", val: Math.round(base * 0.24) },
    { day: "Tue", val: Math.round(base * 0.42) },
    { day: "Wed", val: Math.round(base * 0.36) },
    { day: "Thu", val: Math.round(base * 0.58) },
    { day: "Fri", val: Math.round(base * 0.72) },
    { day: "Sat", val: Math.round(base * 0.84) },
    { day: "Today", val: Math.round(totalRevenue) },
  ];

  const width = 560;
  const height = 210;
  const padX = 36;
  const padTop = 20;
  const padBottom = 34;

  const chartW = width - padX * 2;
  const chartH = height - padTop - padBottom;

  const maxV = Math.max(...points.map((p) => p.val), 100) * 1.15;

  const coords = points.map((p, i) => ({
    ...p,
    x: padX + (i / (points.length - 1)) * chartW,
    y: padTop + chartH - (p.val / maxV) * chartH,
  }));

  const linePath = coords
    .map((c, i) => {
      if (i === 0) return `M ${c.x} ${c.y}`;

      const prev = coords[i - 1];
      const cx = (prev.x + c.x) / 2;

      return `C ${cx} ${prev.y}, ${cx} ${c.y}, ${c.x} ${c.y}`;
    })
    .join(" ");

  const areaPath = `${linePath} L ${
    coords[coords.length - 1].x
  } ${padTop + chartH} L ${coords[0].x} ${
    padTop + chartH
  } Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      style={{ width: "100%", height: "auto", display: "block" }}
      role="img"
      aria-label="Revenue trend chart"
    >
      <defs>
        <linearGradient id="revAreaFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C89652" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#C89652" stopOpacity="0.02" />
        </linearGradient>

        <linearGradient id="revLineStroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8A5A2B" />
          <stop offset="55%" stopColor="#C89652" />
          <stop offset="100%" stopColor="#1B130D" />
        </linearGradient>
      </defs>

      {[0.25, 0.5, 0.75, 1].map((t) => {
        const y = padTop + chartH - t * chartH;

        return (
          <g key={t}>
            <line
              x1={padX}
              y1={y}
              x2={width - padX}
              y2={y}
              stroke="#E5D7C3"
              strokeDasharray="4 4"
            />

            <text
              x={padX - 6}
              y={y + 4}
              textAnchor="end"
              fontSize="10"
              fill="#938474"
            >
              ${Math.round(maxV * t)}
            </text>
          </g>
        );
      })}

      <path d={areaPath} fill="url(#revAreaFill)" />

      <path
        d={linePath}
        fill="none"
        stroke="url(#revLineStroke)"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {coords.map((c, idx) => {
        const isLast = idx === coords.length - 1;

        return (
          <g key={c.day}>
            <circle
              cx={c.x}
              cy={c.y}
              r={isLast ? 6 : 4}
              fill={isLast ? "#1B130D" : "#FFFFFF"}
              stroke="#B88948"
              strokeWidth={isLast ? 3 : 2}
            />

            {isLast && (
              <text
                x={c.x}
                y={c.y - 12}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#1B130D"
              >
                ${c.val}
              </text>
            )}

            <text
              x={c.x}
              y={height - 10}
              textAnchor="middle"
              fontSize="11"
              fontWeight={isLast ? "700" : "500"}
              fill={isLast ? "#1B130D" : "#7D6F61"}
            >
              {c.day}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// QUALITY DONUT CHART
function QualityDonutChart({ qualityData }) {
  const size = 152;
  const stroke = 20;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;

  const total =
    qualityData.reduce((s, d) => s + d.count, 0) || 1;

  const segments = qualityData.reduce((acc, item) => {
    const startOffset =
      acc.length > 0 ? acc[acc.length - 1].endOffset : 0;

    const dash = (item.count / total) * circ;

    acc.push({
      ...item,
      dash,
      offset: startOffset,
      endOffset: startOffset + dash,
    });

    return acc;
  }, []);

  return (
    <div className="donut-wrap">
      <div
        style={{
          position: "relative",
          width: size,
          height: size,
          flexShrink: 0,
        }}
      >
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="#F1E7D8"
            strokeWidth={stroke}
          />

          {segments.map((item) => (
            <circle
              key={item.name}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={QUALITY_COLORS[item.name] || "#B88948"}
              strokeWidth={stroke}
              strokeDasharray={`${item.dash} ${circ - item.dash}`}
              strokeDashoffset={-item.offset}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
            />
          ))}
        </svg>

        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <strong style={{ fontSize: 26, fontWeight: 800 }}>
            {total}
          </strong>

          <span style={{ fontSize: 11, color: "var(--muted)" }}>
            Styles
          </span>
        </div>
      </div>

      <div className="donut-legend">
        {qualityData.map((q) => (
          <div key={q.name} className="donut-legend-row">
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                fontWeight: 600,
              }}
            >
              <span
                className="donut-dot"
                style={{
                  background: QUALITY_COLORS[q.name] || "#B88948",
                }}
              />

              {q.name}
            </span>

            <span>
              <strong>{q.count}</strong>{" "}
              <small style={{ color: "var(--muted)" }}>
                ({q.pct}%)
              </small>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// MAIN DASHBOARD
export default function DashboardPage() {
  const {
    cart,
    totalPrice,
    wishlist,
    orders,
    updateOrderStatus,
    showToast,
  } = useCart();

  const navigate = useNavigate();

  const [tab, setTab] = useState("overview");
  const [invSearch, setInvSearch] = useState("");
  const [orderSearch, setOrderSearch] = useState("");
  const [orderFilter, setOrderFilter] = useState("All");

  // DASHBOARD STATISTICS
  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((s, o) => s + o.total, 0);

    const avgOrderValue = orders.length
      ? totalRevenue / orders.length
      : 0;

    const totalStock = products.reduce(
      (s, p) => s + p.stockCount,
      0
    );

    const lowStock = products.filter(
      (p) => p.stockCount <= 10
    ).length;

    const inventoryValue = products.reduce(
      (s, p) => s + p.price * p.stockCount,
      0
    );

    const goalPct = Math.min(
      100,
      Math.round((totalRevenue / MONTHLY_GOAL) * 100)
    );

    const pendingCount = orders.filter(
      (o) => o.status === "Pending"
    ).length;

    return {
      totalRevenue,
      avgOrderValue,
      totalStock,
      lowStock,
      inventoryValue,
      goalPct,
      pendingCount,
    };
  }, [orders]);

  // CATEGORY DATA
  const categoryData = useMemo(
    () =>
      CATEGORIES.map((cat) => {
        const items = products.filter(
          (p) => p.category === cat
        );

        const value = items.reduce(
          (s, p) => s + p.price * p.stockCount,
          0
        );

        return {
          name: cat,
          count: items.length,
          value,
          thumb: items[0]?.images[0],
        };
      }).sort((a, b) => b.value - a.value),
    []
  );

  const maxCatValue = Math.max(
    ...categoryData.map((c) => c.value),
    1
  );

  // QUALITY DATA
  const qualityData = useMemo(
    () =>
      QUALITIES.map((q) => {
        const count = products.filter(
          (p) => p.quality === q
        ).length;

        return {
          name: q,
          count,
          pct: products.length
            ? Math.round((count / products.length) * 100)
            : 0,
        };
      }),
    []
  );

  // TOP PRODUCTS
  const topProducts = useMemo(
    () =>
      [...products]
        .sort(
          (a, b) =>
            b.reviews * b.rating - a.reviews * a.rating
        )
        .slice(0, 4),
    []
  );

  // FILTER ORDERS
  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();

    return orders.filter((o) => {
      const matchStatus =
        orderFilter === "All" || o.status === orderFilter;

      const matchSearch =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.city.toLowerCase().includes(q);

      return matchStatus && matchSearch;
    });
  }, [orders, orderFilter, orderSearch]);

  // FILTER INVENTORY
  const filteredInventory = useMemo(() => {
    const q = invSearch.trim().toLowerCase();

    if (!q) return products;

    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
    );
  }, [invSearch]);

  const savedWishlistItems = products.filter(
    (p) => wishlist.includes(p.id)
  );

  // STATUS COLORS
  const statusClass = (status) => {
    if (status === "Delivered")
      return "status-pill status-delivered";

    if (status === "Processing")
      return "status-pill status-processing";

    return "status-pill status-pending";
  };

  const payTagClass = (method) => {
    if (method === "ZAAD") return "pay-tag zaad";

    if (method === "eDahab") return "pay-tag edahab";

    return "pay-tag";
  };

  // EXPORT ORDERS
  const exportCsv = () => {
    const header =
      "Order ID,Customer,Phone,City,Payment,Status,Total\n";

    const rows = orders
      .map(
        (o) =>
          `"${o.id}","${o.customerName}","${o.phone}","${o.city}","${o.paymentMethod}","${o.status}",${o.total.toFixed(2)}`
      )
      .join("\n");

    const blob = new Blob([header + rows], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = "step-and-style-orders.csv";
    a.click();

    URL.revokeObjectURL(url);

    showToast("Orders exported to CSV", "success");
  };

  return (
    <>
      <style>{`
        /* MAIN LAYOUT */

        .dash-shell {
          display: grid;
          grid-template-columns: 255px minmax(0, 1fr);
          min-height: 100vh;
          background: #f7f4ef;
        }

        /* SIDEBAR */

        .dash-sidebar {
          position: sticky;
          top: 0;
          height: 100vh;
          min-height: 680px;
          padding: 22px 16px 18px;
          display: flex;
          flex-direction: column;
          gap: 22px;
          background:
            radial-gradient(circle at 15% 0%, rgba(184,137,72,.18), transparent 32%),
            linear-gradient(180deg,#211a15 0%,#15110e 100%);
          border-right: 1px solid rgba(255,255,255,.07);
          box-shadow: 12px 0 35px rgba(31,22,14,.08);
          z-index: 10;
        }

        .dash-brand-box {
          padding: 15px 13px 18px;
          border: 1px solid rgba(223,190,130,.17);
          border-radius: 17px;
          background: rgba(255,255,255,.045);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.05);
        }

        .dash-live-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 15px;
          padding: 5px 9px;
          border-radius: 999px;
          background: rgba(91,180,123,.12);
          color: #a8e0b8;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .dash-live-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #72d494;
          box-shadow: 0 0 0 4px rgba(114,212,148,.12);
        }

        .dash-nav-list {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .dash-nav-item {
          width: 100%;
          min-height: 46px;
          padding: 0 13px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border: 1px solid transparent;
          border-radius: 12px;
          background: transparent;
          color: rgba(247,239,226,.72);
          font-size: 13px;
          font-weight: 600;
          text-align: left;
          cursor: pointer;
          transition: .2s ease;
        }

        .dash-nav-item:hover {
          color: #fffaf2;
          background: rgba(255,255,255,.07);
          transform: translateX(2px);
        }

        .dash-nav-item.active {
          color: #fffaf2;
          border-color: rgba(200,150,82,.3);
          background: linear-gradient(
            100deg,
            rgba(200,150,82,.22),
            rgba(200,150,82,.07)
          );
          box-shadow:
            inset 3px 0 #c89652,
            0 7px 18px rgba(0,0,0,.12);
        }

        /* MONTHLY GOAL */

        .dash-goal-card {
          margin-top: auto;
          padding: 15px;
          border: 1px solid rgba(200,150,82,.22);
          border-radius: 15px;
          background: linear-gradient(
            145deg,
            rgba(200,150,82,.16),
            rgba(255,255,255,.035)
          );
        }

        .dash-goal-track {
          height: 7px;
          margin: 12px 0 9px;
          overflow: hidden;
          border-radius: 99px;
          background: rgba(255,255,255,.12);
        }

        .dash-goal-fill {
          height: 100%;
          border-radius: inherit;
          background: linear-gradient(90deg,#9b6936,#e3bd7d);
          transition: width .35s ease;
        }

        /* ADMIN PROFILE */

        .dash-sidebar-foot {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 13px 10px 2px;
          border-top: 1px solid rgba(255,255,255,.1);
        }

        .dash-admin-avatar {
          width: 36px;
          height: 36px;
          display: grid;
          place-items: center;
          border-radius: 11px;
          background: linear-gradient(135deg,#d7b27a,#8a5a2b);
          color: #21170f;
          font-weight: 900;
          font-size: 12px;
          flex-shrink: 0;
        }

        /* MAIN CONTENT */

        .dash-main {
          min-width: 0;
          padding: 28px 32px;
        }

        .dash-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding-bottom: 20px;
          margin-bottom: 24px;
          border-bottom: 1px solid #e9e0d4;
        }

        /* CARDS */

        .dash-kpi,
        .dash-card {
          transition: transform .2s ease, box-shadow .2s ease;
        }

        .dash-kpi:hover,
        .dash-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 35px rgba(48,35,20,.07);
        }

        .dash-card {
          border: 1px solid #eee5d9;
          box-shadow: 0 5px 20px rgba(48,35,20,.035);
          border-radius: 16px;
        }

        .dash-kpi {
          border-radius: 16px;
          border: 1px solid #eee5d9;
        }

        /* RESPONSIVE */

        @media (max-width: 1100px) {
          .dash-main {
            padding: 24px 20px;
          }
        }

        @media (max-width: 900px) {
          .dash-shell {
            grid-template-columns: 1fr;
          }

          .dash-sidebar {
            position: relative;
            height: auto;
            min-height: 0;
            padding: 16px;
            gap: 15px;
          }

          .dash-goal-card {
            margin-top: 0;
          }

          .dash-sidebar-foot {
            margin-top: 0;
          }
        }

        @media (max-width: 560px) {
          .dash-main {
            padding: 16px 12px;
          }

          .dash-sidebar {
            padding: 14px 12px;
          }

          .dash-nav-list {
            display: grid;
            grid-template-columns: repeat(2,minmax(0,1fr));
          }

          .dash-nav-item {
            min-height: 42px;
            padding: 0 9px;
            font-size: 12px;
          }

          .dash-topbar {
            align-items: flex-start;
            flex-direction: column;
            gap: 14px;
          }

          .dash-topbar > div:last-child {
            width: 100%;
          }

          .dash-topbar button {
            flex: 1;
          }

          .dash-analytics-row,
          .dash-split-row {
            grid-template-columns: 1fr !important;
          }

          .dash-kpi-grid {
            grid-template-columns: repeat(2,minmax(0,1fr)) !important;
          }

          .table-wrap {
            overflow-x: auto;
          }

          .data-table {
            min-width: 650px;
          }
        }
      `}</style>

      <div className="dash-shell">

        {/* SIDEBAR */}

        <aside className="dash-sidebar">

          <div className="dash-brand-box">

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <BrandMark size={34} />

              <div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 13.5,
                    color: "#fffaf2",
                  }}
                >
                  Control Center
                </div>

                <div
                  style={{
                    fontSize: 10.5,
                    color: "var(--gold-light)",
                  }}
                >
                  Step &amp; Style Admin
                </div>
              </div>
            </div>

            <span className="dash-live-pill">
              <span className="dash-live-dot" />
              Live
            </span>

          </div>

          <div
            style={{
              padding: "0 10px",
              color: "rgba(243,236,224,.42)",
              fontSize: 9.5,
              fontWeight: 800,
              letterSpacing: ".16em",
              textTransform: "uppercase",
            }}
          >
            Workspace
          </div>

          <nav
            className="dash-nav-list"
            aria-label="Dashboard sections"
          >
            {TABS.map(({ id, label, icon: Icon }) => {
              const count =
                id === "orders"
                  ? orders.length
                  : id === "cart"
                  ? cart.length
                  : id === "wishlist"
                  ? wishlist.length
                  : null;

              return (
                <button
                  key={id}
                  className={`dash-nav-item ${
                    tab === id ? "active" : ""
                  }`}
                  onClick={() => setTab(id)}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <Icon size={17} />
                    {label}
                  </span>

                  {count !== null && (
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 800,
                        padding: "2px 8px",
                        borderRadius: 999,
                        background:
                          tab === id
                            ? "var(--obsidian)"
                            : "rgba(223,190,130,0.16)",
                        color:
                          tab === id
                            ? "var(--gold-light)"
                            : "var(--beige)",
                      }}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* MONTHLY GOAL */}

          <div className="dash-goal-card">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 11.5,
                fontWeight: 700,
                color: "var(--gold-light)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              <span>Monthly Goal</span>
              <span>{stats.goalPct}%</span>
            </div>

            <div className="dash-goal-track">
              <div
                className="dash-goal-fill"
                style={{
                  width: `${stats.goalPct}%`,
                }}
              />
            </div>

            <div
              style={{
                fontSize: 12,
                color: "rgba(243,236,224,0.75)",
              }}
            >
              <strong style={{ color: "#fffaf2" }}>
                ${stats.totalRevenue.toFixed(0)}
              </strong>{" "}
              of ${MONTHLY_GOAL.toLocaleString()} target
            </div>
          </div>

          {/* ADMIN PROFILE */}

          <div className="dash-sidebar-foot">
            <div className="dash-admin-avatar">SS</div>

            <div style={{ minWidth: 0, flex: 1 }}>
              <div
                style={{
                  color: "#fffaf2",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                Store Administrator
              </div>

              <div
                style={{
                  color: "rgba(243,236,224,.5)",
                  fontSize: 10.5,
                  marginTop: 2,
                }}
              >
                Step &amp; Style
              </div>
            </div>

            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#72d494",
              }}
            />
          </div>

        </aside>

        {/* MAIN WORKSPACE */}

        <main className="dash-main">

          {/* HEADER */}

          <div className="dash-topbar">

            <div>
              <div
                style={{
                  fontSize: 11.5,
                  fontWeight: 700,
                  color: "var(--cognac)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                {TODAY_LABEL}
              </div>

              <h1
                className="font-display"
                style={{
                  fontSize: "clamp(24px, 2.6vw, 32px)",
                  marginTop: 2,
                }}
              >
                Boutique Analytics Dashboard
              </h1>
            </div>

            <div
              style={{
                display: "flex",
                gap: 10,
                flexWrap: "wrap",
              }}
            >
              <button
                className="btn btn-light btn-sm"
                onClick={exportCsv}
              >
                Export Orders CSV
              </button>

              <button
                className="btn btn-dark btn-sm"
                onClick={() => navigate("/products")}
              >
                Open Storefront <ArrowRightIcon size={15} />
              </button>
            </div>

          </div>

          {/* KPI CARDS */}

          <div className="dash-kpi-grid">

            <div className="dash-kpi hero-kpi">
              <div className="kpi-icon-row">
                <span className="dash-kpi-label">
                  Total Revenue
                </span>

                <span
                  className="kpi-icon-box"
                  style={{
                    background: "rgba(223,190,130,.18)",
                    color: "var(--gold-light)",
                  }}
                >
                  <WalletIcon size={18} />
                </span>
              </div>

              <div className="dash-kpi-num">
                ${stats.totalRevenue.toFixed(2)}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  gap: 8,
                }}
              >
                <span className="dash-kpi-trend dash-trend-up">
                  ↑ {orders.length} Orders
                </span>

                <svg
                  width="86"
                  height="28"
                  viewBox="0 0 86 28"
                >
                  <path
                    d="M2 24 C16 20,22 22,34 14 C46 7,56 16,68 8 C74 4,80 5,84 2"
                    fill="none"
                    stroke="#E2C287"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            <div className="dash-kpi">
              <span className="dash-kpi-accent-bar" />

              <div className="kpi-icon-row">
                <span className="dash-kpi-label">
                  Catalog &amp; Stock
                </span>

                <span className="kpi-icon-box">
                  <SparklesIcon size={18} />
                </span>
              </div>

              <div className="dash-kpi-num">
                {products.length}
              </div>

              <div
                style={{
                  fontSize: 12.5,
                  color: "var(--muted)",
                }}
              >
                <strong>{stats.totalStock}</strong> units •{" "}
                <span
                  style={{
                    color: "var(--warning)",
                    fontWeight: 700,
                  }}
                >
                  {stats.lowStock} low
                </span>
              </div>
            </div>

            <div className="dash-kpi warm-kpi">
              <div className="kpi-icon-row">
                <span className="dash-kpi-label">
                  Avg. Order Value
                </span>

                <span
                  className="kpi-icon-box"
                  style={{ background: "#fff" }}
                >
                  <ChartIcon size={18} />
                </span>
              </div>

              <div className="dash-kpi-num">
                ${stats.avgOrderValue.toFixed(2)}
              </div>

              <div
                style={{
                  fontSize: 12.5,
                  color: "var(--muted)",
                }}
              >
                Inventory:{" "}
                <strong>
                  ${stats.inventoryValue.toLocaleString()}
                </strong>
              </div>
            </div>

            <div className="dash-kpi">
              <div className="kpi-icon-row">
                <span className="dash-kpi-label">
                  Bag &amp; Wishlist
                </span>

                <span className="kpi-icon-box">
                  <BagIcon size={18} />
                </span>
              </div>

              <div className="dash-kpi-num">
                ${totalPrice.toFixed(2)}
              </div>

              <div
                style={{
                  fontSize: 12.5,
                  color: "var(--muted)",
                }}
              >
                <strong>{wishlist.length}</strong> saved •{" "}
                <strong>{stats.pendingCount}</strong> pending
              </div>
            </div>

          </div>

          {/* OVERVIEW */}

          {tab === "overview" && (
            <>
              <div className="dash-analytics-row">

                <div className="dash-card">
                  <div className="dash-card-head">
                    <div>
                      <h3 className="dash-card-title">
                        Revenue Performance
                      </h3>

                      <div className="dash-card-sub">
                        Weekly sales performance
                      </div>
                    </div>

                    <span className="dash-kpi-trend dash-trend-up">
                      Sales Overview
                    </span>
                  </div>

                  <RevenueAreaChart
                    totalRevenue={stats.totalRevenue}
                  />
                </div>

                <div className="dash-card">
                  <div className="dash-card-head">
                    <div>
                      <h3 className="dash-card-title">
                        Quality Tier Mix
                      </h3>

                      <div className="dash-card-sub">
                        Collection breakdown by quality
                      </div>
                    </div>
                  </div>

                  <QualityDonutChart
                    qualityData={qualityData}
                  />
                </div>

              </div>

              {/* CATEGORY AND TOP PRODUCTS */}

              <div className="dash-split-row">

                <div className="dash-card">
                  <div className="dash-card-head">
                    <div>
                      <h3 className="dash-card-title">
                        Inventory Value by Category
                      </h3>

                      <div className="dash-card-sub">
                        Total stock value per category
                      </div>
                    </div>
                  </div>

                  {categoryData.map((cat) => (
                    <div
                      key={cat.name}
                      className="cat-metric-row"
                    >
                      <img
                        src={cat.thumb}
                        alt={cat.name}
                        className="cat-metric-thumb"
                      />

                      <div
                        style={{
                          flex: 1,
                          minWidth: 0,
                        }}
                      >
                        <div
                          className="bar-label-line"
                          style={{ marginBottom: 6 }}
                        >
                          <span>
                            {cat.name}{" "}
                            <small
                              style={{
                                color: "var(--muted)",
                                fontWeight: 500,
                              }}
                            >
                              ({cat.count})
                            </small>
                          </span>

                          <strong>
                            ${cat.value.toLocaleString()}
                          </strong>
                        </div>

                        <div
                          className="bar-track"
                          style={{ height: 8 }}
                        >
                          <div
                            className="bar-fill"
                            style={{
                              width: `${
                                Math.round(
                                  (cat.value / maxCatValue) * 100
                                )
                              }%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* TOP PRODUCTS */}

                <div className="dash-card">
                  <div className="dash-card-head">
                    <div>
                      <h3 className="dash-card-title">
                        Top Performing Styles
                      </h3>

                      <div className="dash-card-sub">
                        Highest-rated customer favorites
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                    }}
                  >
                    {topProducts.map((p) => (
                      <div
                        key={p.id}
                        className="top-product-item"
                        onClick={() =>
                          navigate(`/products/${p.id}`)
                        }
                      >
                        <img
                          src={p.images[0]}
                          alt={p.name}
                        />

                        <div
                          style={{
                            flex: 1,
                            minWidth: 0,
                          }}
                        >
                          <div
                            style={{
                              fontWeight: 700,
                              fontSize: 13.5,
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {p.name}
                          </div>

                          <div
                            style={{
                              fontSize: 12,
                              color: "var(--muted)",
                              display: "flex",
                              alignItems: "center",
                              gap: 5,
                              marginTop: 2,
                            }}
                          >
                            <StarIcon
                              size={12}
                              className="star-gold"
                            />

                            <span>
                              {p.rating.toFixed(1)} ({p.reviews} reviews)
                            </span>
                          </div>
                        </div>

                        <strong style={{ fontSize: 14.5 }}>
                          ${p.price.toFixed(0)}
                        </strong>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* RECENT ORDERS */}

              <div className="dash-card">
                <div className="dash-card-head">
                  <div>
                    <h3 className="dash-card-title">
                      Recent Orders
                    </h3>

                    <div className="dash-card-sub">
                      Latest customer orders placed on Step &amp; Style
                    </div>
                  </div>

                  <button
                    className="btn btn-light btn-sm"
                    onClick={() => setTab("orders")}
                  >
                    View All ({orders.length})
                  </button>
                </div>

                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>City</th>
                        <th>Payment</th>
                        <th>Total</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {orders.slice(0, 5).map((o) => (
                        <tr key={o.id}>
                          <td>
                            <strong>{o.id}</strong>
                          </td>

                          <td>{o.customerName}</td>

                          <td>{o.city}</td>

                          <td>
                            <span
                              className={payTagClass(o.paymentMethod)}
                            >
                              {o.paymentMethod}
                            </span>
                          </td>

                          <td>
                            <strong>
                              ${o.total.toFixed(2)}
                            </strong>
                          </td>

                          <td>
                            <span className={statusClass(o.status)}>
                              {o.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* ORDERS TAB */}

          {tab === "orders" && (
            <div className="dash-card">
              <div className="dash-card-head">
                <div>
                  <h3 className="dash-card-title">
                    Orders Management ({filteredOrders.length})
                  </h3>

                  <div className="dash-card-sub">
                    Search and manage customer orders
                  </div>
                </div>

                <div style={{ position: "relative" }}>
                  <SearchIcon
                    size={14}
                    style={{
                      position: "absolute",
                      left: 11,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "var(--muted)",
                    }}
                  />

                  <input
                    className="input"
                    style={{
                      paddingLeft: 32,
                      fontSize: 13,
                    }}
                    placeholder="Search order or customer..."
                    value={orderSearch}
                    onChange={(e) =>
                      setOrderSearch(e.target.value)
                    }
                  />
                </div>
              </div>

              <div
                className="order-filter-pills"
                style={{ marginBottom: 16 }}
              >
                {[
                  "All",
                  "Pending",
                  "Processing",
                  "Delivered",
                ].map((st) => (
                  <button
                    key={st}
                    className={`filter-tab ${
                      orderFilter === st ? "active" : ""
                    }`}
                    style={{
                      padding: "6px 14px",
                      fontSize: 12.5,
                    }}
                    onClick={() => setOrderFilter(st)}
                  >
                    {st}
                  </button>
                ))}
              </div>

              {filteredOrders.length === 0 ? (
                <p style={{ color: "var(--muted)" }}>
                  No matching orders found.
                </p>
              ) : (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Order</th>
                        <th>Customer</th>
                        <th>Items</th>
                        <th>City &amp; Method</th>
                        <th>Total</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredOrders.map((o) => (
                        <tr key={o.id}>
                          <td>
                            <strong>{o.id}</strong>

                            <div
                              style={{
                                fontSize: 11.5,
                                color: "var(--muted)",
                              }}
                            >
                              {new Date(
                                o.createdAt
                              ).toLocaleDateString()}
                            </div>
                          </td>

                          <td>
                            <div style={{ fontWeight: 600 }}>
                              {o.customerName}
                            </div>

                            <div
                              style={{
                                fontSize: 12,
                                color: "var(--muted)",
                              }}
                            >
                              {o.phone}
                            </div>
                          </td>

                          <td style={{ maxWidth: 230 }}>
                            {o.items.map((item, i) => (
                              <div
                                key={i}
                                style={{ fontSize: 12.5 }}
                              >
                                {item.name} ×{item.qty}
                              </div>
                            ))}
                          </td>

                          <td>
                            <div style={{ marginBottom: 4 }}>
                              {o.city}
                            </div>

                            <span
                              className={payTagClass(o.paymentMethod)}
                            >
                              {o.paymentMethod}
                            </span>
                          </td>

                          <td>
                            <strong>
                              ${o.total.toFixed(2)}
                            </strong>
                          </td>

                          <td>
                            <select
                              className="select"
                              style={{
                                padding: "6px 10px",
                                fontSize: 12.5,
                              }}
                              value={o.status}
                              onChange={(e) =>
                                updateOrderStatus(
                                  o.id,
                                  e.target.value
                                )
                              }
                            >
                              <option value="Pending">
                                Pending
                              </option>

                              <option value="Processing">
                                Processing
                              </option>

                              <option value="Delivered">
                                Delivered
                              </option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* INVENTORY TAB */}

          {tab === "inventory" && (
            <div className="dash-card">
              <div className="dash-card-head">
                <div>
                  <h3 className="dash-card-title">
                    Product Inventory ({filteredInventory.length})
                  </h3>

                  <div className="dash-card-sub">
                    Stock levels, SKUs, and quality tiers
                  </div>
                </div>

                <div style={{ position: "relative" }}>
                  <SearchIcon
                    size={14}
                    style={{
                      position: "absolute",
                      left: 11,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "var(--muted)",
                    }}
                  />

                  <input
                    className="input"
                    style={{
                      paddingLeft: 32,
                      fontSize: 13,
                    }}
                    placeholder="Filter SKU or name..."
                    value={invSearch}
                    onChange={(e) =>
                      setInvSearch(e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>SKU</th>
                      <th>Category</th>
                      <th>Quality</th>
                      <th>Stock</th>
                      <th>Price</th>
                      <th />
                    </tr>
                  </thead>

                  <tbody>
                    {filteredInventory.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 10,
                            }}
                          >
                            <img
                              src={p.images[0]}
                              alt={p.name}
                              style={{
                                width: 44,
                                height: 44,
                                borderRadius: 10,
                                objectFit: "cover",
                                border: "1px solid var(--beige-border)",
                              }}
                            />

                            <strong style={{ fontSize: 13.5 }}>
                              {p.name}
                            </strong>
                          </div>
                        </td>

                        <td
                          style={{
                            fontSize: 12.5,
                            color: "var(--muted)",
                          }}
                        >
                          {p.sku}
                        </td>

                        <td>{p.category}</td>

                        <td>
                          <span
                            className={`badge ${
                              p.quality === "Luxury"
                                ? "badge-luxury"
                                : p.quality === "Premium"
                                ? "badge-premium"
                                : "badge-standard"
                            }`}
                          >
                            {p.quality}
                          </span>
                        </td>

                        <td>
                          <span
                            className={
                              p.stockCount <= 10
                                ? "status-pill status-processing"
                                : "status-pill status-delivered"
                            }
                          >
                            {p.stockCount} pcs
                          </span>
                        </td>

                        <td>
                          <strong>
                            ${p.price.toFixed(2)}
                          </strong>
                        </td>

                        <td>
                          <button
                            className="btn btn-light btn-sm"
                            onClick={() =>
                              navigate(`/products/${p.id}`)
                            }
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SAVED CART TAB */}

          {tab === "cart" && (
            <div className="dash-card">
              <div className="dash-card-head">
                <div>
                  <h3 className="dash-card-title">
                    Persisted Shopping Cart ({cart.length})
                  </h3>

                  <div className="dash-card-sub">
                    Items currently saved in your shopping cart
                  </div>
                </div>
              </div>

              {cart.length === 0 ? (
                <p style={{ color: "var(--muted)" }}>
                  Your shopping cart is currently empty.
                </p>
              ) : (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Item</th>
                        <th>Unit Price</th>
                        <th>Quantity</th>
                        <th>Subtotal</th>
                      </tr>
                    </thead>

                    <tbody>
                      {cart.map((item) => (
                        <tr key={item.id}>
                          <td>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 10,
                              }}
                            >
                              <img
                                src={item.images[0]}
                                alt={item.name}
                                style={{
                                  width: 44,
                                  height: 44,
                                  borderRadius: 10,
                                  objectFit: "cover",
                                }}
                              />

                              <strong>{item.name}</strong>
                            </div>
                          </td>

                          <td>
                            ${item.price.toFixed(2)}
                          </td>

                          <td>× {item.qty}</td>

                          <td>
                            <strong>
                              ${(item.price * item.qty).toFixed(2)}
                            </strong>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* WISHLIST TAB */}

          {tab === "wishlist" && (
            <div className="dash-card">
              <div className="dash-card-head">
                <div>
                  <h3 className="dash-card-title">
                    Saved Wishlist Items ({savedWishlistItems.length})
                  </h3>

                  <div className="dash-card-sub">
                    Favorites bookmarked by shoppers
                  </div>
                </div>
              </div>

              {savedWishlistItems.length === 0 ? (
                <p style={{ color: "var(--muted)" }}>
                  No items saved yet. Click the heart icon on any
                  product to save it.
                </p>
              ) : (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fill,minmax(220px,1fr))",
                    gap: 14,
                  }}
                >
                  {savedWishlistItems.map((p) => (
                    <div
                      key={p.id}
                      style={{
                        border: "1px solid var(--beige-border)",
                        borderRadius: 14,
                        padding: 12,
                        cursor: "pointer",
                        transition: "all .2s ease",
                      }}
                      onClick={() =>
                        navigate(`/products/${p.id}`)
                      }
                    >
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        style={{
                          width: "100%",
                          height: 140,
                          objectFit: "cover",
                          borderRadius: 10,
                          marginBottom: 10,
                        }}
                      />

                      <div
                        style={{
                          fontWeight: 700,
                          fontSize: 13.5,
                        }}
                      >
                        {p.name}
                      </div>

                      <div
                        style={{
                          color: "var(--cognac)",
                          fontWeight: 800,
                          marginTop: 4,
                        }}
                      >
                        ${p.price.toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </main>
      </div>
    </>
  );
}
