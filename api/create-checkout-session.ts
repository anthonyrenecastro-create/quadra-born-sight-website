/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * POST /api/create-checkout-session
 * Creates a Stripe Checkout Session for the single Oracle Access tier
 * (subscription, price from STRIPE_PRICE_ID) and returns its URL.
 */

import type { VercelRequest, VercelResponse } from "@vercel/node";
import Stripe from "stripe";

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
  const priceId = process.env.STRIPE_PRICE_ID;
  if (!secretKey || !priceId) {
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
      mode: "subscription",
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/`,
    });
    if (!session.url) {
      res.status(502).json({ error: "Could not start checkout." });
      return;
    }
    res.status(200).json({ url: session.url });
  } catch (err) {
    console.error("create-checkout-session failed:", err instanceof Error ? err.message : err);
    res.status(502).json({ error: "Could not start checkout." });
  }
}
