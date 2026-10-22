/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Client facade for the E.V.I.E. Oracle. All Gemini calls go through the
 * gated server endpoint POST /api/chat-message — the API key never leaves
 * the server, and oracle access requires a valid license key.
 */

import { TemporalYear } from "../types";
import { getStoredLicenseKey } from "../src/lib/license";
import { EVIE_SYSTEM_INSTRUCTION } from "../api/_lib/evie";

export { EVIE_SYSTEM_INSTRUCTION };

/**
 * Minimal session handle, kept for interface compatibility.
 * Sessions are stateless in v1 (history lives in the client's UI state).
 */
export interface EvieChatSession {
  temporalYear: TemporalYear;
}

export const initializeEvieChat = (temporalYear: TemporalYear = '2026'): EvieChatSession => {
  return { temporalYear };
};

export const sendMessageToEvie = async (message: string, temporalYear: TemporalYear = '2026'): Promise<string> => {
  try {
    const res = await fetch('/api/chat-message', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        temporalYear,
        licenseKey: getStoredLicenseKey(),
      }),
    });

    if (res.status === 402) {
      return "The Oracle's veil remains sealed — Oracle Access is required to commune. Activate your key to proceed.";
    }
    if (!res.ok) {
      console.error("E.V.I.E. Communion Error:", res.status);
      return "Communication link fluctuating across the 2187/2026 membrane. Re-establishing the crystalline carrier wave...";
    }

    const data = (await res.json()) as { text?: string };
    return data.text || "The transmission thread vibrated into quantum interference. Please refocus your intent.";
  } catch (error) {
    console.error("E.V.I.E. Communion Error:", error);
    return "Communication link fluctuating across the 2187/2026 membrane. Re-establishing the crystalline carrier wave...";
  }
};
