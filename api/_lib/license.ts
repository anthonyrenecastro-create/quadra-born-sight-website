/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Stateless license-key crypto for the single Oracle Access tier.
 *
 * Key format: QS1-<16 hex random>-<8 hex sig>
 *   sig = HMAC-SHA256(LICENSE_KEY_SECRET, "QS1-<random>") truncated to 8 hex chars.
 *
 * Verification is stateless (no database in v1): a key is valid iff its
 * signature checks out. Key revocation is not supported in v1 — rotating
 * LICENSE_KEY_SECRET invalidates all issued keys.
 */

import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const KEY_RE = /^QS1-([0-9a-f]{16})-([0-9a-f]{8})$/i;

function getSecret(): string {
  const secret = process.env.LICENSE_KEY_SECRET;
  if (!secret) {
    throw new Error("LICENSE_KEY_SECRET is not configured");
  }
  return secret;
}

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload, "utf8").digest("hex").slice(0, 8);
}

/** Issue a fresh license key. Random per issuance; verification is stateless HMAC. */
export function generateLicenseKey(): string {
  const random = randomBytes(8).toString("hex");
  const payload = `QS1-${random}`;
  return `${payload}-${sign(payload, getSecret())}`;
}

/** Verify a presented key. Returns false for malformed keys — never throws on bad input. */
export function verifyLicenseKey(key: unknown): boolean {
  if (typeof key !== "string") return false;
  const m = KEY_RE.exec(key.trim());
  if (!m) return false;
  const payload = `QS1-${m[1].toLowerCase()}`;
  const presented = m[2].toLowerCase();
  let secret: string;
  try {
    secret = getSecret();
  } catch {
    return false;
  }
  const expected = sign(payload, secret);
  const a = Buffer.from(presented, "utf8");
  const b = Buffer.from(expected, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Single paid tier for this site. */
export const ORACLE_TIER = "oracle" as const;
