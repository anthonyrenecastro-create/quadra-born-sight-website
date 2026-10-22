/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * POST /api/stripe-webhook
 * Stripe webhook receiver. Verifies the signature with STRIPE_WEBHOOK_SECRET
 * and acknowledges checkout.session.completed. License issuance is stateless
 * in v1 (keys are issued via /api/license-key after redirect), so this
 * endpoint currently records completion only.
 */

import type { VercelRequest, VercelResponse } from "@vercel/node";
import Stripe from "stripe";

export const config = {
  api: { bodyParser: false },
};

function readRawBody(req: VercelRequest): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk: Buffer | string) =>
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
    );
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secretKey || !webhookSecret) {
    res.status(500).json({ error: "Webhooks are not configured." });
    return;
  }

  let event: Stripe.Event;
  try {
    const stripe = new Stripe(secretKey);
    const rawBody = await readRawBody(req);
    const signature = req.headers["stripe-signature"];
    if (typeof signature !== "string") {
      res.status(400).json({ error: "Missing signature" });
      return;
    }
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    console.error("stripe-webhook signature failed:", err instanceof Error ? err.message : err);
    res.status(400).json({ error: "Invalid signature" });
    return;
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    // v1: issuance is stateless via /api/license-key; record completion only.
    console.log("checkout.session.completed:", session.id, session.payment_status);
  }

  res.status(200).json({ received: true });
}
