
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { FAQS, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "../data/products";

import {
  CheckCircleIcon,
  ChevronDownIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "../components/Icons";

const QUICK_TOPICS = [
  "Waxaan rabaa cabbirka (size) kabaha",
  "Waxaan rabaa dalab & delivery Muqdisho",
  "Waxaan rabaa macluumaad ku saabsan ZAAD / eDahab",
];

export default function ContactPage() {
  const { showToast } = useCart();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  // WHATSAPP LINK
  const waUrl = (customText) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      customText ||
        `Salaan Step & Style, magacaygu waa ${name || "Macmiil"}. ${
          msg ||
          "Waxaan rabaa caawinaad ku saabsan kabaha iyo boorsooyinka."
        }`
    )}`;

  // FORM SUBMIT
  const submit = (e) => {
    e.preventDefault();

    const message = `Salaan Step & Style!

Magaca: ${name}
Email / Phone: ${email}

Fariinta:
${msg}`;

    // Open WhatsApp with the form details
    window.open(waUrl(message), "_blank", "noopener,noreferrer");

    setSent(true);

    showToast(
      "WhatsApp ayaa laguu furay si aad fariinta u dirto.",
      "success"
    );

    setName("");
    setEmail("");
    setMsg("");
  };

  return (
    <div>
      {/* PAGE BANNER */}

      <div className="page-banner">
        <div className="page-banner-inner">
          <div>
            <span className="eyebrow">
              Concierge &amp; Support
            </span>

            <h1
              className="section-title"
              style={{ marginTop: 6 }}
            >
              Contact &amp; Live Chat
            </h1>

            <p className="section-sub">
              Nala soo xiriir wakhti kasta — WhatsApp ama foomka hoose.
            </p>
          </div>

          <a
            className="btn btn-wa"
            href={waUrl()}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon size={18} />
            Chat on WhatsApp Now
          </a>
        </div>
      </div>

      <div className="container">

        {/* CONTACT GRID */}

        <div className="contact-grid">

          {/* CONTACT FORM */}

          <form
            className="panel-card"
            onSubmit={submit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <div>
              <h2
                className="font-display"
                style={{ fontSize: 26 }}
              >
                Send Us a Message
              </h2>

              <p
                style={{
                  color: "var(--muted)",
                  fontSize: 13.5,
                  margin: "6px 0 0",
                }}
              >
                Waxaan kuu soo jawaabi doonaa muddo yar gudaheed.
              </p>
            </div>

            {/* NAME */}

            <div className="form-field">
              <label htmlFor="c-name">
                Your Name
              </label>

              <input
                id="c-name"
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Magacaaga oo buuxa"
                required
              />
            </div>

            {/* EMAIL / PHONE */}

            <div className="form-field">
              <label htmlFor="c-email">
                Email or Phone
              </label>

              <input
                id="c-email"
                className="input"
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com or +252 61..."
                required
              />
            </div>

            {/* MESSAGE */}

            <div className="form-field">
              <label htmlFor="c-msg">
                Message
              </label>

              <textarea
                id="c-msg"
                className="textarea"
                rows={5}
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Qor fariintaada ama su'aashaada..."
                required
              />
            </div>

            <button
              className="btn btn-dark btn-lg"
              type="submit"
            >
              Send Message →
            </button>

            {sent && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "12px 14px",
                  borderRadius: 10,
                  background: "var(--success-bg)",
                  color: "var(--success)",
                  fontSize: 13.5,
                  fontWeight: 600,
                }}
              >
                <CheckCircleIcon size={18} />

                WhatsApp ayaa laguu furay. Fariinta xaqiiji oo dir.
              </div>
            )}
          </form>

          {/* CONTACT INFORMATION */}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >

            {/* ADDRESS */}

            <div className="info-card-row">
              <div className="perk-icon">
                <MapPinIcon size={20} />
              </div>

              <div>
                <strong>Mogadishu Showroom</strong>

                <div
                  style={{
                    fontSize: 13.5,
                    color: "var(--muted)",
                    marginTop: 2,
                  }}
                >
                  Maka Al-Mukarama Rd, Hodan District,
                  Mogadishu, Somalia
                </div>
              </div>
            </div>

            {/* PHONE */}

            <div className="info-card-row">
              <div className="perk-icon">
                <PhoneIcon size={20} />
              </div>

              <div>
                <strong>Phone &amp; WhatsApp</strong>

                <div
                  style={{
                    fontSize: 13.5,
                    color: "var(--muted)",
                    marginTop: 2,
                  }}
                >
                  {WHATSAPP_DISPLAY}
                </div>

                <a
                  href={waUrl("Salaan Step & Style!")}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "inline-block",
                    marginTop: 6,
                    color: "var(--cognac)",
                    fontSize: 12.5,
                    fontWeight: 700,
                  }}
                >
                  Message us on WhatsApp →
                </a>
              </div>
            </div>

            {/* EMAIL */}

            <div className="info-card-row">
              <div className="perk-icon">
                <MailIcon size={20} />
              </div>

              <div>
                <strong>Email Support</strong>

                <div
                  style={{
                    fontSize: 13.5,
                    color: "var(--muted)",
                    marginTop: 2,
                  }}
                >
                  support@stepandstyle.so
                </div>
              </div>
            </div>

            {/* OPENING HOURS */}

            <div className="info-card-row">
              <div className="perk-icon">
                <ClockIcon size={20} />
              </div>

              <div>
                <strong>Opening Hours</strong>

                <div
                  style={{
                    fontSize: 13.5,
                    color: "var(--muted)",
                    marginTop: 2,
                  }}
                >
                  Sat – Thu: 8:30 AM – 9:30 PM
                  <br />
                  Fri: 2:00 PM – 9:30 PM
                </div>
              </div>
            </div>

            {/* QUICK WHATSAPP */}

            <div
              className="panel-card"
              style={{
                background: "var(--obsidian)",
                color: "var(--beige)",
                borderColor: "var(--obsidian)",
              }}
            >
              <h3
                className="font-display"
                style={{
                  color: "#fff",
                  fontSize: 22,
                }}
              >
                Quick WhatsApp Topics
              </h3>

              <p
                style={{
                  fontSize: 13,
                  color: "rgba(243,236,224,0.75)",
                  margin: "6px 0 14px",
                }}
              >
                Riix hal mawduuc si aad si toos ah WhatsApp ugu dirto:
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                {QUICK_TOPICS.map((topic) => (
                  <a
                    key={topic}
                    href={waUrl(
                      `Salaan Step & Style! ${topic}`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline-light btn-sm"
                    style={{
                      justifyContent: "flex-start",
                      textAlign: "left",
                    }}
                  >
                    <WhatsAppIcon size={15} />
                    {topic}
                  </a>
                ))}
              </div>

              <div
                style={{
                  marginTop: 16,
                  paddingTop: 13,
                  borderTop: "1px solid rgba(255,255,255,.12)",
                  fontSize: 12,
                  color: "rgba(243,236,224,.65)",
                }}
              >
                WhatsApp: {WHATSAPP_DISPLAY}
              </div>
            </div>
          </div>
        </div>

        {/* FAQ SECTION */}

        <section
          style={{
            marginTop: 56,
            maxWidth: 860,
            marginInline: "auto",
          }}
        >
          <div
            style={{
              textAlign: "center",
              marginBottom: 24,
            }}
          >
            <span className="eyebrow">
              Help Center
            </span>

            <h2 className="section-title">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="panel-card">
            <div
              className="accordion"
              style={{
                marginTop: 0,
                borderTop: "none",
              }}
            >
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;

                return (
                  <div
                    key={idx}
                    className="accordion-item"
                    style={
                      idx === FAQS.length - 1
                        ? { borderBottom: "none" }
                        : undefined
                    }
                  >
                    <button
                      type="button"
                      className={`accordion-trigger ${
                        isOpen ? "open" : ""
                      }`}
                      onClick={() =>
                        setOpenFaq(isOpen ? -1 : idx)
                      }
                    >
                      <span>{item.q}</span>

                      <ChevronDownIcon size={17} />
                    </button>

                    {isOpen && (
                      <div className="accordion-body">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
