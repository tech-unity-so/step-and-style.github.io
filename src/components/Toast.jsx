import { useCart } from "../context/CartContext";
import { CheckCircleIcon, HeartIcon, InfoIcon } from "./Icons";

export default function ToastContainer() {
  const { toasts, dismissToast } = useCart();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-stack" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="toast-item"
          onClick={() => dismissToast(toast.id)}
          style={{ cursor: "pointer" }}
        >
          {toast.type === "heart" ? (
            <HeartIcon size={16} filled style={{ color: "#fb7185" }} />
          ) : toast.type === "info" ? (
            <InfoIcon size={16} style={{ color: "#d8cbb8" }} />
          ) : (
            <CheckCircleIcon size={16} style={{ color: "#4ade80" }} />
          )}
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
