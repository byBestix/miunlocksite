import React, { useState, useEffect } from "react";
import { LockOpen, ShieldCheck, Clock, Smartphone, AlertTriangle, Sun, Moon } from "lucide-react";

export default function XiaomiUnlockLanding() {
  const [isDark, setIsDark] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    telegram: "",
    device: "",
    model: "",
    miui: "",
    imei: "",
    notes: "",
    accountType: "own", // 'own' or 'ours'
    username: "",
    password: "",
    customRom: false,
    paymentMethod: "stripe",
  });

  const testimonials = [
    "Dude, Cant believe, I did get the permission! Thanks a lot pal You are a blessing, dude! Ngl!",
    "thanks man, you really did unlock my phone",
    "finally after 2 months of trying i managed to unlock",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const basePrice = form.accountType === "own" ? 15 : 20;
  const romPrice = form.customRom ? 5 : 0;
  const total = (basePrice + romPrice).toFixed(2);

  const lightTheme = {
    bg: "#ffffff",
    text: "#0f172a",
    card: "#ffffff",
    inputBg: "#f1f5f9",
    inputText: "#0f172a",
    border: "#e6eef3",
    muted: "#6b7280",
    primary: "#4338ca",
    accent: "#6366f1",
    warning: "#b45309",
  };

  const darkTheme = {
    bg: "#0b0f14",
    text: "#e6eef8",
    card: "#0f1418",
    inputBg: "#0b0f14",
    inputText: "#e6eef8",
    border: "#1f2937",
    muted: "#9aa6b2",
    primary: "#7c3aed",
    accent: "#8b5cf6",
    warning: "#f59e0b",
  };

  const theme = isDark ? darkTheme : lightTheme;

  function updateField(key, value) {
    setForm((s) => ({ ...s, [key]: value }));
  }

  function textInputStyle() {
    return {
      background: theme.inputBg,
      color: theme.inputText,
      border: `1px solid ${theme.border}`,
      padding: "10px 12px",
      borderRadius: 8,
      width: "100%",
      boxSizing: "border-box",
    };
  }

  async function onSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch("/api/discord-webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          telegram: form.telegram,
          device: form.device,
          model: form.model,
          miui: form.miui,
          imei: form.imei,
          accountType: form.accountType,
          username: form.accountType === "own" ? form.username : "(using service account)",
          customRom: form.customRom,
          total: `$${total}`,
          notes: form.notes,
        }),
      });
    } catch (err) {
      console.error("Discord webhook failed:", err);
    }
    setTimeout(() => {
      setSubmitting(false);
      alert(`Order submitted â€” total $${total}. Check your email/Telegram for updates.`);
    }, 700);
  }

  function handleStripeCheckout() {
    alert("Stripe checkout placeholder â€” implement server-side session creation.");
  }

  function handlePayPalCheckout() {
    alert("PayPal checkout placeholder â€” implement server-side order creation.");
  }

  return (
    <div style={{ background: theme.bg, color: theme.text, minHeight: "100vh", fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system" }}>
      {/* Header */}
      <header style={{ padding: "18px 20px", borderBottom: `1px solid ${theme.border}`, background: theme.bg, position: "sticky", top: 0, zIndex: 40 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ height: 44, width: 44, borderRadius: 8, background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`, display: "grid", placeItems: "center" }}>
              <LockOpen style={{ color: "white", width: 20, height: 20 }} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 18 }}>hyperunlock.dev</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button
              onClick={() => setIsDark((d) => !d)}
              aria-label="Toggle theme"
              style={{ padding: 8, borderRadius: 8, border: `1px solid ${theme.border}`, background: theme.card, cursor: "pointer" }}
            >
              {isDark ? <Sun style={{ color: theme.warning, width: 16, height: 16 }} /> : <Moon style={{ color: theme.primary, width: 16, height: 16 }} />}
            </button>
            <a href="#contact" style={{ textDecoration: "none" }}>
              <button style={{ background: theme.primary, color: theme.card, padding: "8px 12px", borderRadius: 8, border: "none", cursor: "pointer" }}>Get Started</button>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section style={{ maxWidth: 1100, margin: "18px auto", padding: "0 20px" }}>
        <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: 38, margin: 0, lineHeight: 1.05, fontWeight: 800 }}>
              Unlock your Xiaomi device
              <span style={{ color: theme.accent, marginLeft: 8, fontWeight: 700, fontSize: 34 }}>&nbsp;safely & easily</span>
            </h1>
            <p style={{ marginTop: 12, color: theme.muted, maxWidth: 700 }}>
              We follow the official Xiaomi process â€” clear pricing, secure payments, and helpful support. No tricks, just a reliable service.
            </p>

            <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
              <button onClick={() => document.getElementById("order-form")?.scrollIntoView({ behavior: "smooth" })} style={{ padding: "10px 14px", borderRadius: 8, border: "none", background: theme.primary, color: theme.card, cursor: "pointer" }}>
                Request Unlock
              </button>
              <button onClick={() => document.getElementById("how")?.scrollIntoView({ behavior: "smooth" })} style={{ padding: "10px 14px", borderRadius: 8, border: `1px solid ${theme.border}`, background: theme.card, color: theme.text, cursor: "pointer" }}>
                How it works
              </button>
            </div>

            <div style={{ display: "flex", gap: 16, marginTop: 22, color: theme.muted, alignItems: "center" }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <ShieldCheck style={{ width: 18, height: 18, color: theme.primary }} />
                <div style={{ fontSize: 13 }}>Compliant</div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Clock style={{ width: 18, height: 18, color: theme.accent }} />
                <div style={{ fontSize: 13 }}><strong>Xiaomi WILL take exactly 72 hours</strong></div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Smartphone style={{ width: 18, height: 18, color: theme.primary }} />
                <div style={{ fontSize: 13 }}>MIUI / HyperOS support</div>
              </div>
            </div>

            <div style={{ marginTop: 18 }}>
              <a id="trustpilot" href="#" style={{ color: theme.accent, textDecoration: "underline" }}>Read our reviews on Trustpilot</a>
            </div>
          </div>

          {/* Order form */}
          <div style={{ width: 460 }}>
            <form id="order-form" onSubmit={onSubmit} style={{ background: theme.card, padding: 18, borderRadius: 12, border: `1px solid ${theme.border}`, boxShadow: isDark ? "0 6px 18px rgba(2,6,23,0.6)" : "0 6px 18px rgba(15,23,42,0.06)", color: theme.text }}>
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Order & Payment</h3>
              <div style={{ marginTop: 6, fontSize: 12, color: theme.muted }}>Weâ€™ll notify you via Discord/Telegram and email.</div>
              <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
                <input style={textInputStyle()} required placeholder="Full name" value={form.name} onChange={(e) => updateField("name", e.target.value)} />
                <input style={textInputStyle()} required type="email" placeholder="Email address" value={form.email} onChange={(e) => updateField("email", e.target.value)} />
                <input style={textInputStyle()} placeholder="Telegram username" value={form.telegram} onChange={(e) => updateField("telegram", e.target.value)} />
                <input style={textInputStyle()} required placeholder="Device (e.g., Poco F6)" value={form.device} onChange={(e) => updateField("device", e.target.value)} />
                <input style={textInputStyle()} placeholder="Model" value={form.model} onChange={(e) => updateField("model", e.target.value)} />
                <div style={{ marginTop: 6 }}>
                  <div style={{ fontSize: 13, marginBottom: 8 }}>Account method</div>
                  <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <input type="radio" name="accountType" checked={form.accountType === "own"} onChange={() => updateField("accountType", "own")} />
                    <span>I provide my Xiaomi account â€” <strong>$15</strong></span>
                  </label>
                  {form.accountType === "own" && (
                    <div style={{ marginTop: 8, display: "grid", gap: 8 }}>
                      <input style={textInputStyle()} placeholder="Mi Account Email/ID" value={form.username} onChange={(e) => updateField("username", e.target.value)} />
                      <input style={textInputStyle()} type="password" placeholder="Password" value={form.password} onChange={(e) => updateField("password", e.target.value)} />
                    </div>
                  )}
                  <label style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10 }}>
                    <input type="radio" name="accountType" checked={form.accountType === "ours"} onChange={() => updateField("accountType", "ours")} />
                    <span>Use our account â€” <strong>$20</strong></span>
                  </label>
                </div>
                <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <input type="checkbox" checked={form.customRom} onChange={(e) => updateField("customRom", e.target.checked)} />
                  <span>Add custom ROM installation (+$5)</span>
                </label>
                <textarea style={{ ...textInputStyle(), height: 90, resize: "vertical" }} placeholder="Notes (region, carrier, additional info)" value={form.notes} onChange={(e) => updateField("notes", e.target.value)} />
                <div style={{ padding: 10, borderRadius: 8, background: isDark ? "#0b1116" : "#f3f4f6", border: `1px solid ${theme.border}`, color: theme.text }}>
                  <strong>Total:</strong> ${total}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <select value={form.paymentMethod} onChange={(e) => updateField("paymentMethod", e.target.value)} style={{ padding: 10, borderRadius: 8, border: `1px solid ${theme.border}`, background: theme.inputBg, color: theme.inputText }}>
                    <option value="stripe">Pay with Stripe</option>
                    <option value="paypal">Pay with PayPal</option>
                  </select>
                  <button type="button" onClick={() => form.paymentMethod === "stripe" ? handleStripeCheckout() : handlePayPalCheckout()} style={{ padding: "10px 12px", borderRadius: 8, border: "none", background: theme.primary, color: theme.card, cursor: "pointer" }}>
                    Proceed to Payment
                  </button>
                </div>
                <button type="submit" disabled={submitting} style={{ marginTop: 4, padding: "10px 12px", borderRadius: 8, border: "none", background: theme.primary, color: theme.card, cursor: "pointer" }}>{submitting ? "Processingâ€¦" : `Submit & Pay $${total}`}</button>
                <div style={{ marginTop: 8, fontSize: 12, color: theme.warning, display: "flex", gap: 8, alignItems: "flex-start" }}>
                  <AlertTriangle style={{ width: 16, height: 16 }} />
                  <div>
                    <strong>Disclaimer:</strong> We are <u>not responsible</u> for bricked devices. Unlocks <strong>WILL wipe data</strong>.
                  </div>
                </div>
                <div style={{ marginTop: 8, fontSize: 12, color: theme.muted }}>
                  Xiaomi <strong>WILL take exactly 72 hours</strong> after permission to unlock â€” we will email/Telegram you updates.
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ maxWidth: 800, margin: "40px auto", padding: "0 20px", textAlign: "center" }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>What our customers say</h2>
        <div style={{ fontSize: 16, color: theme.muted, fontStyle: "italic", transition: "opacity 0.5s" }}>
          â€œ{testimonials[currentTestimonial]}â€
        </div>
      </section>

      {/* Footer */}
      <footer style={{ marginTop: 28, padding: "20px", borderTop: `1px solid ${theme.border}`, color: theme.muted }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", gap: 20 }}>
          <div>Â© {new Date().getFullYear()} hyperunlock.dev â€” Not affiliated with Xiaomi.</div>
          <div>support@hyperunlock.dev â€¢ Telegram: @MiUnlockSupport</div>
        </div>
      </footer>
    </div>
  );
}
