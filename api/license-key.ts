/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * GET /api/license-key?session_id=cs_...
 * After a completed Checkout Session, retrieves the session server-side,
 * requires payment_status === 'paid', and issues a license key.
 * Stateless in v1 (no database): verification is HMAC-based.
 */

import type { VercelRequest, VercelResponse } from "@vercel/node";
import Stripe from "stripe";
import { generateLicenseKey } from "./_lib/license.js";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const sessionId = req.query.session_id;
  if (typeof sessionId !== "string" || sessionId.length === 0) {
    res.status(400).json({ error: "Missing session_id" });
    return;
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    res.status(500).json({ error: "Checkout is not configured." });
    return;
  }

  try {
    const stripe = new Stripe(secretKey);
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== "paid") {
      res.status(402).json({ error: "Payment not completed for this session." });
      return;
    }
    const key = generateLicenseKey();
    res.status(200).json({ key });
  } catch (err) {
    console.error("license-key failed:", err instanceof Error ? err.message : err);
    res.status(502).json({ error: "Could not issue a license key." });
  }
}
