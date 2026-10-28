import { useEffect, useState } from "react";

// Post-purchase reader for "Quadrabrid Hyper Terrestrial".
// Rendered when the URL carries ?book_session_id=... . Verifies the
// Stripe session server-side (api/book-access.ts) before showing any
// chapter text. The session link IS the buyer's access — it is
// stateless, like the site's Oracle license keys in v1.

interface BookChapter {
  id: string;
  title: string;
  body: string;
}

export default function BookReader({ sessionId }: { sessionId: string }) {
  const [chapters, setChapters] = useState<BookChapter[] | null>(null);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/book-access?session_id=${encodeURIComponent(sessionId)}`)
      .then(async (res) => {
        const data = (await res.json()) as {
          title?: string;
          author?: string;
          chapters?: BookChapter[];
          error?: string;
        };
        if (cancelled) return;
        if (!res.ok || !data.chapters) {
          setError(
            res.status === 402
              ? "Payment has not completed for this session yet. If you just paid, wait a moment and refresh."
              : data.error || "Could not open the book.",
          );
          return;
        }
        setTitle(data.title || "");
        setAuthor(data.author || "");
        setChapters(data.chapters);
      })
      .catch(() => {
        if (!cancelled) setError("Could not open the book.");
      });
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "64px 24px" }}>
      {error && (
        <div>
          <h1 className="font-heading" style={{ fontSize: 26 }}>The book is not unlocked yet</h1>
          <p style={{ marginTop: 16, lineHeight: 1.7 }}>{error}</p>
          <p style={{ marginTop: 16 }}>
            <a href="/#book" style={{ color: "#ffd700" }}>Return to the book space</a>
          </p>
        </div>
      )}
      {!error && !chapters && <p>Opening the book…</p>}
      {!error && chapters && (
        <div>
          <h1 className="font-heading metallic-gold-text" style={{ fontSize: 30, textAlign: "center" }}>
            {title}
          </h1>
          <p style={{ textAlign: "center", marginTop: 8, opacity: 0.8 }}>by {author}</p>
          <p
            style={{
              marginTop: 20,
              padding: 16,
              border: "1px solid rgba(255, 215, 0, 0.35)",
              borderRadius: 12,
              lineHeight: 1.6,
              fontSize: 14,
            }}
          >
            This page is your access to the book. Save its link — returning
            to it re-opens the full text.
          </p>
          {chapters.map((ch) => (
            <article key={ch.id} style={{ marginTop: 48 }}>
              <h2 className="font-heading" style={{ fontSize: 22 }}>{ch.title}</h2>
              {ch.body.split("\n\n").map((para, i) => (
                <p key={i} style={{ marginTop: 16, lineHeight: 1.8 }}>{para}</p>
              ))}
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
