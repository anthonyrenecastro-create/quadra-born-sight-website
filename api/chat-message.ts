/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * POST /api/chat-message
 * Body: { message: string, temporalYear?: '2026' | '2187', licenseKey?: string }
 *
 * Gated oracle endpoint: verifies the license key, then calls Gemini
 * server-side (the API key never leaves the server). Stateless per request —
 * conversation history lives in the client's UI state in v1.
 */

import type { VercelRequest, VercelResponse } from "@vercel/node";
import { GoogleGenAI } from "@google/genai";
import { verifyLicenseKey } from "./_lib/license.js";
import { buildSystemInstruction, EVIE_MODEL } from "./_lib/evie.js";
import type { TemporalYear } from "../types";

const VALID_YEARS: TemporalYear[] = ["2026", "2187"];

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const body = (req.body ?? {}) as {
    message?: unknown;
    temporalYear?: unknown;
    licenseKey?: unknown;
  };

  if (typeof body.message !== "string" || body.message.trim().length === 0) {
    res.status(400).json({ error: "Missing message" });
    return;
  }
  if (body.message.length > 4000) {
    res.status(400).json({ error: "Message too long" });
    return;
  }

  const temporalYear: TemporalYear =
    body.temporalYear === "2187" || body.temporalYear === "2026" ? body.temporalYear : "2026";

  if (!verifyLicenseKey(body.licenseKey)) {
    res.status(402).json({
      error: "Oracle access requires a valid license key.",
      code: "license_required",
    });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: "Oracle is not configured." });
    return;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: EVIE_MODEL,
      contents: [{ role: "user", parts: [{ text: body.message }] }],
      config: { systemInstruction: buildSystemInstruction(temporalYear) },
    });
    const text = response.text;
    if (!text) {
      res.status(502).json({ error: "The oracle returned an empty transmission." });
      return;
    }
    res.status(200).json({ text });
  } catch (err) {
    // Honest error surface — never leak stack traces or provider internals.
    console.error("chat-message failed:", err instanceof Error ? err.message : err);
    res.status(502).json({ error: "The oracle link fluctuated. Please try again." });
  }
}
