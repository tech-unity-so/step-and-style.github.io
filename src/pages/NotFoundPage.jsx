import { useNavigate } from "react-router-dom";
import { ArrowRightIcon } from "../components/Icons";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="container" style={{ paddingTop: 72, paddingBottom: 72 }}>
      <div className="empty-state" style={{ maxWidth: 560, margin: "0 auto" }}>
        <span className="eyebrow" style={{ justifyContent: "center" }}>
          Error 404
        </span>
        <h1
          className="font-display"
          style={{ fontSize: 52, margin: "12px 0 8px", lineHeight: 1 }}
        >
          Page Not Found
        </h1>
        <p style={{ color: "var(--muted)", margin: "0 0 26px" }}>
          Bogga aad raadinayso lama helin. Waxaad ku laaban kartaa bogga hore
          ama dukaanka.
        </p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn btn-dark" onClick={() => navigate("/")}>
            Back to Home
          </button>
          <button
            className="btn btn-light"
            onClick={() => navigate("/products")}
          >
            Shop Products <ArrowRightIcon size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
