import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  FREE_DELIVERY_THRESHOLD,
  PROMO_CODES,
  SOMALI_CITIES,
  STANDARD_DELIVERY_FEE,
  WHATSAPP_NUMBER,
} from "../data/products";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BagIcon,
  CheckCircleIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TagIcon,
  TrashIcon,
  TruckIcon,
  WhatsAppIcon,
} from "./Icons";

const PAYMENT_METHODS = ["ZAAD", "eDahab", "Cash on Delivery"];

export default function CartDrawer({ open, onClose }) {
  const {
    cart,
    updateQty,
    removeFromCart,
    totalItems,
    totalPrice,
    placeOrder,
    showToast,
  } = useCart();
  const navigate = useNavigate();

  const [step, setStep] = useState("cart"); // cart | checkout | confirmed
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    city: "Mogadishu",
    address: "",
    paymentMethod: "ZAAD",
    notes: "",
  });

  if (!open) return null;

  const discount = appliedPromo
    ? totalPrice * PROMO_CODES[appliedPromo].discount
    : 0;
  const delivery =
    cart.length === 0 || totalPrice >= FREE_DELIVERY_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_FEE;
  const grandTotal = Math.max(0, totalPrice - discount + delivery);
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - totalPrice);
  const progressPct = Math.min(
    100,
    (totalPrice / FREE_DELIVERY_THRESHOLD) * 100
  );

  const handleClose = () => {
    setStep("cart");
    onClose();
  };

  const applyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      showToast(`Promo ${code} applied (${PROMO_CODES[code].label})`, "success");
    } else {
      showToast("Invalid promo code. Try STEP10", "info");
    }
  };

  const submitOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const order = placeOrder({
      customerName: form.customerName.trim(),
      phone: form.phone.trim(),
      city: form.city,
      address: form.address.trim(),
      paymentMethod: form.paymentMethod,
      notes: form.notes.trim(),
      subtotal: totalPrice,
      discount,
      delivery,
      total: grandTotal,
      promoCode: appliedPromo,
      items: cart.map((item) => ({
        name: item.name,
        qty: item.qty,
        price: item.price,
      })),
    });

    setConfirmedOrder(order);
    setAppliedPromo(null);
    setPromoInput("");
    setStep("confirmed");
  };

  const waConfirmUrl = confirmedOrder
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Salaan Step & Style!\nOrder ID: ${confirmedOrder.id}\nMagac: ${confirmedOrder.customerName}\nTelefoon: ${confirmedOrder.phone}\nMagaalo: ${confirmedOrder.city}\nCinwaan: ${confirmedOrder.address}\nLacag bixin: ${confirmedOrder.paymentMethod}\nAlaabta:\n${confirmedOrder.items
          .map((i) => `- ${i.name} x${i.qty} ($${(i.price * i.qty).toFixed(2)})`)
          .join("\n")}\nTotal: $${confirmedOrder.total.toFixed(2)}`
      )}`
    : "#";

  return (
    <div className="drawer-backdrop" onClick={handleClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {step === "checkout" && (
              <button
                className="icon-btn-dark"
                style={{ width: 32, height: 32 }}
                onClick={() => setStep("cart")}
                aria-label="Back to cart"
              >
                <ArrowLeftIcon size={16} />
              </button>
            )}
            <div>
              <h2 className="font-display" style={{ fontSize: 21, color: "#fff" }}>
                {step === "cart"
                  ? `Shopping Bag (${totalItems})`
                  : step === "checkout"
                  ? "Express Checkout"
                  : "Order Confirmed"}
              </h2>
            </div>
          </div>
          <button
            className="icon-btn-dark"
            style={{ width: 34, height: 34 }}
            onClick={handleClose}
            aria-label="Close bag"
          >
            <CloseIcon size={17} />
          </button>
        </div>

        {/* STEP 1: CART */}
        {step === "cart" && (
          <>
            <div className="drawer-body">
              {cart.length === 0 ? (
                <div
                  className="empty-state"
                  style={{ marginTop: 28, background: "var(--bg)" }}
                >
                  <BagIcon
                    size={38}
                    style={{ margin: "0 auto 12px", color: "var(--gold)" }}
                  />
                  <h3 className="font-display" style={{ fontSize: 22 }}>
                    Your bag is empty
                  </h3>
                  <p style={{ color: "var(--muted)", fontSize: 13.5, margin: "8px 0 20px" }}>
                    Cart-kaagu waa maran yahay. Soo fiiri kabaha iyo boorsooyinka cusub.
                  </p>
                  <button
                    className="btn btn-dark"
                    onClick={() => {
                      handleClose();
                      navigate("/products");
                    }}
                  >
                    Explore Collection <ArrowRightIcon size={15} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="shipping-progress">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        fontSize: 12.5,
                        fontWeight: 600,
                      }}
                    >
                      <TruckIcon size={16} />
                      {remainingForFree === 0 ? (
                        <span style={{ color: "var(--success)" }}>
                          Congratulations! You unlocked FREE Delivery.
                        </span>
                      ) : (
                        <span>
                          Add <strong>${remainingForFree.toFixed(2)}</strong> more
                          for <strong>FREE Delivery</strong>
                        </span>
                      )}
                    </div>
                    <div className="progress-track">
                      <div
                        className={`progress-fill ${
                          remainingForFree === 0 ? "done" : ""
                        }`}
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>

                  {cart.map((item) => (
                    <div key={item.id} className="cart-item">
                      <img src={item.images[0]} alt={item.name} />
                      <div
                        style={{
                          flex: 1,
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                        }}
                      >
                        <div>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              gap: 8,
                            }}
                          >
                            <div style={{ fontWeight: 700, fontSize: 13.5 }}>
                              {item.name}
                            </div>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              aria-label="Remove item"
                              style={{
                                background: "transparent",
                                border: "none",
                                color: "var(--muted-light)",
                                cursor: "pointer",
                                padding: 2,
                              }}
                            >
                              <TrashIcon size={15} />
                            </button>
                          </div>
                          <div
                            style={{
                              fontSize: 12,
                              color: "var(--muted)",
                              marginTop: 2,
                            }}
                          >
                            {item.category} • {item.quality}
                          </div>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginTop: 10,
                          }}
                        >
                          <div className="qty-stepper" style={{ transform: "scale(0.9)", transformOrigin: "left" }}>
                            <button
                              onClick={() => updateQty(item.id, item.qty - 1)}
                              aria-label="Decrease"
                            >
                              <MinusIcon size={13} />
                            </button>
                            <span>{item.qty}</span>
                            <button
                              onClick={() => updateQty(item.id, item.qty + 1)}
                              aria-label="Increase"
                            >
                              <PlusIcon size={13} />
                            </button>
                          </div>
                          <strong style={{ fontSize: 14.5 }}>
                            ${(item.price * item.qty).toFixed(2)}
                          </strong>
                        </div>
                      </div>
                    </div>
                  ))}

                  <form
                    onSubmit={applyPromo}
                    style={{
                      display: "flex",
                      gap: 8,
                      marginTop: 18,
                      alignItems: "center",
                    }}
                  >
                    <div style={{ position: "relative", flex: 1 }}>
                      <TagIcon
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
                        style={{ width: "100%", paddingLeft: 32, fontSize: 13 }}
                        placeholder="Promo code (e.g. STEP10)"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                      />
                    </div>
                    <button className="btn btn-light btn-sm" type="submit">
                      Apply
                    </button>
                  </form>
                  {appliedPromo && (
                    <div
                      style={{
                        marginTop: 8,
                        fontSize: 12,
                        color: "var(--success)",
                        fontWeight: 600,
                      }}
                    >
                      Applied {appliedPromo}: {PROMO_CODES[appliedPromo].label}
                    </div>
                  )}
                </>
              )}
            </div>

            {cart.length > 0 && (
              <div className="drawer-footer">
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    fontSize: 13.5,
                    marginBottom: 14,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--muted)" }}>Subtotal</span>
                    <strong>${totalPrice.toFixed(2)}</strong>
                  </div>
                  {discount > 0 && (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        color: "var(--success)",
                      }}
                    >
                      <span>Discount ({appliedPromo})</span>
                      <strong>-${discount.toFixed(2)}</strong>
                    </div>
                  )}
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--muted)" }}>Delivery</span>
                    <strong>
                      {delivery === 0 ? "FREE" : `$${delivery.toFixed(2)}`}
                    </strong>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 18,
                      fontWeight: 800,
                      paddingTop: 10,
                      marginTop: 4,
                      borderTop: "1px solid var(--beige-border)",
                    }}
                  >
                    <span>Total</span>
                    <span>${grandTotal.toFixed(2)}</span>
                  </div>
                </div>
                <button
                  className="btn btn-dark"
                  style={{ width: "100%" }}
                  onClick={() => setStep("checkout")}
                >
                  Proceed to Checkout <ArrowRightIcon size={16} />
                </button>
              </div>
            )}
          </>
        )}

        {/* STEP 2: CHECKOUT FORM */}
        {step === "checkout" && (
          <form
            onSubmit={submitOrder}
            style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }}
          >
            <div className="drawer-body" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="form-field">
                <label htmlFor="chk-name">Full Name (Magacaaga)</label>
                <input
                  id="chk-name"
                  className="input"
                  required
                  placeholder="e.g. Maxamed Axmed"
                  value={form.customerName}
                  onChange={(e) =>
                    setForm({ ...form, customerName: e.target.value })
                  }
                />
              </div>

              <div className="form-field">
                <label htmlFor="chk-phone">Phone / WhatsApp Number</label>
                <input
                  id="chk-phone"
                  className="input"
                  required
                  placeholder="+252 61 ..."
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="chk-city">City (Magaalada)</label>
                <select
                  id="chk-city"
                  className="select"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                >
                  {SOMALI_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="chk-addr">Delivery Address (Degmada / Xaafadda)</label>
                <input
                  id="chk-addr"
                  className="input"
                  required
                  placeholder="e.g. Hodan, Maka Al-Mukarama"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label>Payment Method (Habka Lacag Bixinta)</label>
                <div className="payment-cards">
                  {PAYMENT_METHODS.map((pm) => (
                    <button
                      type="button"
                      key={pm}
                      className={`payment-card ${
                        form.paymentMethod === pm ? "active" : ""
                      }`}
                      onClick={() => setForm({ ...form, paymentMethod: pm })}
                    >
                      {pm}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="chk-notes">Order Note (Optional)</label>
                <textarea
                  id="chk-notes"
                  className="textarea"
                  rows={2}
                  placeholder="Preferred delivery time or special note..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>
            </div>

            <div className="drawer-footer">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 16,
                  fontWeight: 800,
                  marginBottom: 12,
                }}
              >
                <span>Order Total ({totalItems} items)</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>
              <button className="btn btn-dark" style={{ width: "100%" }} type="submit">
                Confirm Order — ${grandTotal.toFixed(2)}
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: ORDER CONFIRMED */}
        {step === "confirmed" && confirmedOrder && (
          <div className="drawer-body" style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 18 }}>
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: "50%",
                  background: "var(--success-bg)",
                  color: "var(--success)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 14,
                }}
              >
                <CheckCircleIcon size={34} />
              </div>
              <h3 className="font-display" style={{ fontSize: 28 }}>
                Mahadsanid, {confirmedOrder.customerName.split(" ")[0]}!
              </h3>
              <p style={{ color: "var(--muted)", fontSize: 14, margin: "8px 0 0" }}>
                Your order has been placed and saved to your Store Dashboard.
              </p>
            </div>

            <div className="panel-card" style={{ fontSize: 13.5 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingBottom: 10,
                  marginBottom: 10,
                  borderBottom: "1px solid var(--beige-border)",
                }}
              >
                <span style={{ color: "var(--muted)" }}>Order ID</span>
                <strong>{confirmedOrder.id}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ color: "var(--muted)" }}>Delivery to</span>
                <strong>{confirmedOrder.city}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ color: "var(--muted)" }}>Payment</span>
                <strong>{confirmedOrder.paymentMethod}</strong>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingTop: 10,
                  marginTop: 10,
                  borderTop: "1px solid var(--beige-border)",
                  fontSize: 16,
                }}
              >
                <strong>Total Paid</strong>
                <strong>${confirmedOrder.total.toFixed(2)}</strong>
              </div>
            </div>

            <a
              href={waConfirmUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-wa"
              style={{ width: "100%" }}
            >
              <WhatsAppIcon size={18} />
              Send Order via WhatsApp
            </a>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <button
                className="btn btn-light"
                onClick={() => {
                  handleClose();
                  navigate("/dashboard");
                }}
              >
                View in Dashboard
              </button>
              <button className="btn btn-dark" onClick={handleClose}>
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
