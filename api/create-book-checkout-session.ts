/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * POST /api/create-book-checkout-session
 * Creates a one-time Stripe Checkout Session for "Quadrabrid Hyper
 * Terrestrial" ($2.99, inline price — no separate price env var) and
 * returns its URL. Mirrors api/create-checkout-session.ts, except the
 * Oracle tier is a subscription and this is a single payment.
 * Success returns the buyer to /?book_session_id=... where
 * api/book-access.ts verifies the payment before unlocking the text.
 */

import type { VercelRequest, VercelResponse } from "@vercel/node";
import Stripe from "stripe";
import { BOOK_TITLE, BOOK_PRICE_CENTS } from "./_lib/quadrabrid.js";

function getSiteUrl(req: VercelRequest): string {
  const envUrl = process.env.SITE_URL;
  if (envUrl) return envUrl.replace(/\/$/, "");
  const host = req.headers.host;
  const proto = (req.headers["x-forwarded-proto"] as string) || "https";
  return host ? `${proto}://${host}` : "";
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    res.status(500).json({ error: "Checkout is not configured." });
    return;
  }

  const siteUrl = getSiteUrl(req);
  if (!siteUrl) {
    res.status(500).json({ error: "Checkout is not configured." });
    return;
  }

  try {
    const stripe = new Stripe(secretKey);
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: BOOK_PRICE_CENTS,
            product_data: {
              name: `${BOOK_TITLE} — Prologue + Chapters 1–3`,
            },
          },
          quantity: 1,
        },
      ],
      success_url: `${siteUrl}/?book_session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/#book`,
    });
    if (!session.url) {
      res.status(502).json({ error: "Could not start checkout." });
      return;
    }
    res.status(200).json({ url: session.url });
  } catch (err) {
    console.error("create-book-checkout-session failed:", err instanceof Error ? err.message : err);
    res.status(502).json({ error: "Could not start checkout." });
  }
}
