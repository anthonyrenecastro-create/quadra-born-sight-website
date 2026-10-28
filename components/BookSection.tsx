import { useState } from "react";

// Book space for "Quadrabrid Hyper Terrestrial" by Anthony Castro.
// $2.99 one-time Stripe purchase. After checkout, Stripe returns the
// buyer to /?book_session_id=... where BookReader verifies the payment
// and unlocks the full text. Nothing here is a mock purchase.

const CHAPTERS = [
  "Front Matter",
  "Prologue: Atlantis Regenesis",
  "Chapter 1: The Glitch in the System",
  "Chapter 2",
  "Chapter 3",
];

export default function BookSection() {
  const [buying, setBuying] = useState(false);
  const [error, setError] = useState("");

  async function buy() {
    setBuying(true);
    setError("");
    try {
      const res = await fetch("/api/create-book-checkout-session", { method: "POST" });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!data.url) {
        setError(data.error || "Could not start checkout.");
        setBuying(false);
        return;
      }
      window.location.href = data.url;
    } catch {
      setError("Could not start checkout.");
      setBuying(false);
    }
  }

  return (
    <section id="book" aria-label="Quadrabrid Hyper Terrestrial" style={{ padding: "64px 24px" }}>
      <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
        <h2 className="font-heading metallic-gold-text" style={{ fontSize: 28 }}>
          Quadrabrid Hyper Terrestrial
        </h2>
        <p style={{ marginTop: 8, opacity: 0.8 }}>by Anthony Castro</p>
        <p style={{ marginTop: 20, lineHeight: 1.7, opacity: 0.9 }}>
          The opening of the Quadrabrid saga — front matter, the prologue
          “Atlantis Regenesis,” and the first three chapters. A single
          purchase unlocks the full text.
        </p>
        <ul style={{ listStyle: "none", padding: 0, marginTop: 24, lineHeight: 2 }}>
          {CHAPTERS.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <div style={{ marginTop: 28 }}>
          <button
            type="button"
            onClick={buy}
            disabled={buying}
            style={{
              padding: "14px 32px",
              borderRadius: 9999,
              border: "1px solid #ffd700",
              background: "#ffd700",
              color: "#0d0b1a",
              fontSize: 16,
              cursor: buying ? "wait" : "pointer",
            }}
          >
            {buying ? "Opening checkout…" : "Buy the opening — $2.99"}
          </button>
          {error && <p style={{ marginTop: 12, color: "#ff8c8c" }}>{error}</p>}
          <p style={{ marginTop: 12, opacity: 0.7, fontSize: 14 }}>
            Secure Stripe checkout. After payment you receive a private link
            to the full text — save it.
          </p>
        </div>
      </div>
    </section>
  );
}
