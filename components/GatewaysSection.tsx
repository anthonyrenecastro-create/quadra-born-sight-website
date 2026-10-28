// Linked gateway row for the Quadra-Born Sight landing page.
// Each seal opens a sibling world in a new tab.

const GATEWAYS = [
  {
    href: "https://them0deyeseer.com",
    image: "/gateway-seers-sight.webp",
    name: "The Seer's S.I.G.H.T.",
    blurb: "The creative archive — the Syndicate for Integrated Generative Human Talents.",
  },
  {
    href: "https://az-emergent-nexus.online",
    image: "/gateway-emergent-nexus.webp",
    name: "AZ Emergent Nexus",
    blurb: "HyperCross systems — Mind Forge, Quadra-Seer, Quadra-M.I.N.D. Sight, and more.",
  },
  {
    href: "https://transcendentrecursion.online",
    image: "/gateway-transcendent-recursion.webp",
    name: "The Transcendent Recursion",
    blurb: "The multiverse archive — stories, the Quadrabrid saga, soundtrack, and manifesto.",
  },
];

export default function GatewaysSection() {
  return (
    <section aria-label="Gateways to sibling worlds" style={{ padding: "64px 24px" }}>
      <h2 className="font-heading metallic-gold-text" style={{ textAlign: "center", fontSize: 28 }}>
        Step Through the Gateways
      </h2>
      <p style={{ textAlign: "center", marginTop: 12, opacity: 0.8 }}>
        Three seals. Three worlds. One emergence.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 24,
          maxWidth: 1080,
          margin: "32px auto 0",
        }}
      >
        {GATEWAYS.map((g) => (
          <a
            key={g.href}
            href={g.href}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "block",
              border: "1px solid rgba(255, 215, 0, 0.35)",
              borderRadius: 16,
              overflow: "hidden",
              textDecoration: "none",
              color: "#fff",
            }}
          >
            <img src={g.image} alt={g.name} style={{ width: "100%", display: "block" }} />
            <div style={{ padding: "20px" }}>
              <h3 className="font-heading" style={{ fontSize: 18 }}>{g.name}</h3>
              <p style={{ marginTop: 8, opacity: 0.8, lineHeight: 1.6 }}>{g.blurb}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
