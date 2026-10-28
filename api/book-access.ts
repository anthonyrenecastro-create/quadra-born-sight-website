/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * GET /api/book-access?session_id=cs_...
 * After a completed book Checkout Session, retrieves the session
 * server-side and requires payment_status === 'paid', mode ===
 * 'payment', and amount_total === 299 before returning the book text.
 * Mirrors api/license-key.ts, except access is the text itself rather
 * than an issued key. The chapter module is imported ONLY here — never
 * from client code — so the text is not shipped to unpaid visitors.
 */

import type { VercelRequest, VercelResponse } from "@vercel/node";
import Stripe from "stripe";
import {
  CHAPTERS,
  BOOK_TITLE,
  BOOK_AUTHOR,
  BOOK_PRICE_CENTS,
} from "./_lib/quadrabrid.js";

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
    if (session.mode !== "payment" || session.amount_total !== BOOK_PRICE_CENTS) {
      res.status(402).json({ error: "This session is not a book purchase." });
      return;
    }
    res.status(200).json({
      title: BOOK_TITLE,
      author: BOOK_AUTHOR,
      chapters: CHAPTERS,
    });
  } catch (err) {
    console.error("book-access failed:", err instanceof Error ? err.message : err);
    res.status(502).json({ error: "Could not open the book." });
  }
}
