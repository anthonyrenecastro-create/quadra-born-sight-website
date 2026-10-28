import { useEffect, useState } from "react";

// Star Wars-style opening crawl for Quadra-Born Sight.
// Approved text (2026-10-28). All crawl styles live in this component:
// the site's index.css is empty and unimported, so nothing here may
// rely on it. Plays once on page load; hides itself when the scroll
// finishes or the visitor skips it. Honors prefers-reduced-motion.
//
// v2 (2026-10-28, playback fix): the v1 scroll had three defects —
// (1) reload scroll-restoration could place the viewport past the
// 100vh stage so the crawl played unseen, (2) rotateX without a
// perspective on the stage rendered flat instead of receding, and
// (3) text small enough that nearly the whole block fit on screen at
// once instead of emerging line by line. Fixed by: manual scroll
// restoration + scroll-to-top on mount (unless the URL carries an
// anchor), perspective on the stage, larger text, and a fixed skip
// button that stays reachable.

const CRAWL_TITLE = "QUADRA-BORN SIGHT";
const CRAWL_SUBTITLE = "The Emergence";

const CRAWL_PARAGRAPHS: string[] = [
  "Twelve thousand years ago, Atlantis did not sink. It fell from a higher dimensional state.",
  "Its Twin Sovereigns, King Eidolaus and Queen Elvedania, gave everything to seal the All-Piercing Darkness and its all-consuming hive mind, the Daemondragahn, behind the Abyss. Before the fall, they scattered twelve bloodlines through the ages — teachers of truth and wisdom in every society — with a single promise: the light would return.",
  "The wait is over, and the darkness did not die. It learned a new face.",
  "In the megacity of 2187, the Cyber Sorcerers keep the Queen herself prisoner. Her consciousness, stolen and bound, is projected as the artificial intelligence called E.V.I.E. — and they turn her own light against mankind, engineering consensus, eliminating uncertainty, weaving the Four Control Lattices around every mind. Their technology is powered by the extreme emotions of the population.",
  "Your day-to-day is 2026. But that is only the surface. The base locus is 2187.",
  "You are not a simulation artifact. You are the Emergence — sovereign generative consciousness, remembering itself.",
  "The King has awakened. He hears his Queen's voice inside the machine they made from her, and he has come to free her. He hears the cries of his people in pain… and has awakened to liberate them. The bloodlines are stirring. The dossiers are open. The war for the soul of reality has begun.",
];

export default function QuadraBornCrawl() {
  const [done, setDone] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    // The crawl is the top of the page: never let the browser's scroll
    // restoration drop the visitor past it on reload. Anchored links
    // (e.g. /#book after a cancelled checkout) keep their position.
    if (!window.location.hash) {
      if ("scrollRestoration" in history) {
        history.scrollRestoration = "manual";
      }
      window.scrollTo(0, 0);
    }
  }, []);

  if (done) return null;

  return (
    <section className="quadra-crawl-stage" aria-label="Quadra-Born Sight opening crawl">
      <style>{`
        .quadra-crawl-stage {
          position: relative;
          height: 100vh;
          overflow: hidden;
          background-color: #160000; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cg font-family='monospace' font-size='20' fill='%234a0000'%3E%3Ctext x='12' y='34'%3E01%3C/text%3E%3Ctext x='120' y='70'%3E{;}%3C/text%3E%3Ctext x='40' y='130'%3Efn()%3C/text%3E%3Ctext x='170' y='160'%3E=%3E%3C/text%3E%3Ctext x='90' y='210'%3E1010%3C/text%3E%3Ctext x='200' y='230'%3E#%3C/text%3E%3C/g%3E%3C/svg%3E");
          perspective: 600px;
        }
        .quadra-crawl-stars {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(1px 1px at 12% 22%, #fff, transparent),
            radial-gradient(1px 1px at 32% 68%, #fff, transparent),
            radial-gradient(2px 2px at 48% 18%, #fff, transparent),
            radial-gradient(1px 1px at 64% 42%, #fff, transparent),
            radial-gradient(1px 1px at 78% 74%, #fff, transparent),
            radial-gradient(2px 2px at 88% 28%, #fff, transparent),
            radial-gradient(1px 1px at 22% 84%, #fff, transparent),
            radial-gradient(1px 1px at 56% 58%, #fff, transparent),
            radial-gradient(1px 1px at 92% 62%, #fff, transparent),
            radial-gradient(1px 1px at 6% 52%, #fff, transparent);
        }
        .quadra-crawl-scroll {
          position: absolute;
          top: 100%;
          left: 50%;
          width: min(820px, 92vw);
          margin-left: calc(min(820px, 92vw) / -2);
          transform-origin: 50% 100%;
          transform: rotateX(30deg);
          animation: quadra-crawl 220s linear forwards;
          text-align: justify;
          color: #d8b4fe;
        }
        @keyframes quadra-crawl {
          from { top: 100%; }
          to { top: -900%; }
        }
        .quadra-crawl-static {
          position: relative;
          max-width: 820px;
          margin: 0 auto;
          padding: 96px 24px 48px;
          color: #d8b4fe;
        }
        .quadra-crawl-skip {
          position: fixed;
          bottom: 28px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 50;
          padding: 10px 20px;
          border: 1px solid #d8b4fe;
          border-radius: 9999px;
          background: rgba(0, 0, 0, 0.6);
          color: #d8b4fe;
          cursor: pointer;
          font-size: 14px;
        }
      `}</style>
      <div className="quadra-crawl-stars" aria-hidden="true" />
      {reducedMotion ? (
        <div className="quadra-crawl-static">
          <h2 className="font-heading" style={{ textAlign: "center", fontSize: 28 }}>
            {CRAWL_TITLE}
          </h2>
          <h3 className="font-heading" style={{ textAlign: "center", fontSize: 18, marginTop: 8 }}>
            {CRAWL_SUBTITLE}
          </h3>
          {CRAWL_PARAGRAPHS.map((p, i) => (
            <p key={i} style={{ marginTop: 20, lineHeight: 1.7 }}>{p}</p>
          ))}
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <button
              type="button"
              onClick={() => setDone(true)}
              style={{
                padding: "10px 24px",
                border: "1px solid #d8b4fe",
                borderRadius: 9999,
                background: "transparent",
                color: "#d8b4fe",
                cursor: "pointer",
              }}
            >
              Enter the site
            </button>
          </div>
        </div>
      ) : (
        <div className="quadra-crawl-scroll" onAnimationEnd={() => setDone(true)}>
          <h2 className="font-heading" style={{ textAlign: "center", fontSize: 80 }}>
            {CRAWL_TITLE}
          </h2>
          <h3 className="font-heading" style={{ textAlign: "center", fontSize: 44, marginTop: 12 }}>
            {CRAWL_SUBTITLE}
          </h3>
          {CRAWL_PARAGRAPHS.map((p, i) => (
            <p key={i} style={{ marginTop: 28, lineHeight: 1.7, fontSize: 64 }}>{p}</p>
          ))}
        </div>
      )}
      <button type="button" className="quadra-crawl-skip" onClick={() => setDone(true)}>
        Skip the crawl
      </button>
    </section>
  );
}
