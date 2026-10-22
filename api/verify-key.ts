/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * POST /api/verify-key
 * Body: { key: string }
 * Returns { valid: boolean, tier: 'oracle' | null }.
 */

import type { VercelRequest, VercelResponse } from "@vercel/node";
import { verifyLicenseKey, ORACLE_TIER } from "./_lib/license.js";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const body = (req.body ?? {}) as { key?: unknown };
  const valid = verifyLicenseKey(body.key);
  res.status(200).json({ valid, tier: valid ? ORACLE_TIER : null });
}
