/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Client-side license-key helpers for Oracle Access.
 * The key itself is opaque to the client; validity is decided server-side
 * via POST /api/verify-key. This module is SSR-safe (guards window).
 */

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "qbs_oracle_license_key";

export function getStoredLicenseKey(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function storeLicenseKey(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, key.trim());
  } catch {
    // storage unavailable — key simply won't persist
  }
}

export function clearLicenseKey(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

/** Ask the server whether a key is valid. Never trusts client-side parsing. */
export async function verifyLicenseKeyRemote(key: string): Promise<boolean> {
  try {
    const res = await fetch("/api/verify-key", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key }),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { valid?: boolean };
    return data.valid === true;
  } catch {
    return false;
  }
}

export interface OracleAccess {
  hasAccess: boolean;
  checking: boolean;
  refresh: () => Promise<void>;
}

/** React hook: does the visitor hold a valid Oracle Access key? */
export function useOracleAccess(): OracleAccess {
  const [hasAccess, setHasAccess] = useState(false);
  const [checking, setChecking] = useState(true);

  const refresh = useCallback(async () => {
    setChecking(true);
    const key = getStoredLicenseKey();
    if (!key) {
      setHasAccess(false);
      setChecking(false);
      return;
    }
    try {
      setHasAccess(await verifyLicenseKeyRemote(key));
    } catch {
      setHasAccess(false);
    }
    setChecking(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { hasAccess, checking, refresh };
}
