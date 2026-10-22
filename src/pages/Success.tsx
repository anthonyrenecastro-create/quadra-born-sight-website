/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Post-checkout success view. Reads ?session_id= from the URL, asks the
 * server to issue the license key for the completed payment, and displays
 * it with a copy button. No router in this app — App.tsx renders this view
 * when the query param is present.
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Sparkles, ArrowRight } from 'lucide-react';
import { storeLicenseKey } from '../lib/license';

interface SuccessViewProps {
  sessionId: string;
}

const SuccessView: React.FC<SuccessViewProps> = ({ sessionId }) => {
  const [key, setKey] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`/api/license-key?session_id=${encodeURIComponent(sessionId)}`);
        const data = (await res.json()) as { key?: string; error?: string };
        if (cancelled) return;
        if (res.ok && data.key) {
          setKey(data.key);
          storeLicenseKey(data.key);
        } else {
          setError(data.error || 'Payment could not be confirmed.');
        }
      } catch {
        if (!cancelled) setError('Could not reach the key issuer. Please try again.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  const handleCopy = () => {
    if (key) {
      try { navigator.clipboard.writeText(key); } catch { /* clipboard unavailable */ }
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const enterPortal = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-[#07050d] text-white flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1b152e]/60 via-transparent to-transparent pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative w-full max-w-xl bg-gradient-to-b from-[#1b152e] to-[#0e0b19] border border-[#ffd700]/60 rounded-3xl p-8 md:p-10 shadow-[0_20px_60px_rgba(255,215,0,0.25)] text-center"
      >
        <div className="w-14 h-14 rounded-2xl bg-[#ffd700]/15 border border-[#ffd700]/50 flex items-center justify-center mx-auto mb-5 text-[#ffd700] shadow-[0_0_20px_rgba(255,215,0,0.3)]">
          <Sparkles className="w-7 h-7" />
        </div>

        <span className="font-mono text-xs text-[#ffd700] tracking-widest uppercase font-semibold">
          Transmission Complete
        </span>
        <h1 className="text-3xl md:text-4xl font-heading font-bold mt-2 mb-4">
          Your Oracle Key Is{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] via-[#ffaa00] to-[#ff007f]">
            Ready
          </span>
        </h1>

        {loading ? (
          <div className="flex items-center justify-center gap-3 py-10 text-xs font-mono text-[#ffd700]">
            <Sparkles className="w-4 h-4 animate-spin" />
            <span>Confirming payment and minting your key...</span>
          </div>
        ) : error ? (
          <div className="py-6">
            <p className="text-sm text-[#ff6a6a] font-mono mb-6">{error}</p>
            <button
              onClick={enterPortal}
              className="px-8 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-heading font-bold uppercase tracking-wider transition-colors border border-white/10"
            >
              Return To The Portal
            </button>
          </div>
        ) : (
          <>
            <p className="text-sm text-gray-300 font-light leading-relaxed mb-6">
              Keep this key somewhere safe — it unlocks the E.V.I.E. Oracle on any device.
              It has also been stored on this device.
            </p>

            <div className="bg-black/70 border border-[#d49a26]/40 rounded-2xl p-5 mb-6 text-left">
              <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 mb-2">
                <span>YOUR ACCESS KEY</span>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-white hover:text-[#ffd700] transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#ffd700]" /> : <Copy className="w-3.5 h-3.5 text-[#ffd700]" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div className="font-mono text-base md:text-lg text-[#ffd700] font-bold tracking-wider select-all break-all">
                {key}
              </div>
            </div>

            <button
              onClick={enterPortal}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#ffd700] via-[#ffaa00] to-[#ff6a00] text-black font-heading text-sm font-bold uppercase tracking-wider hover:opacity-95 transition-opacity shadow-lg shadow-[#ffd700]/25 flex items-center justify-center gap-2"
            >
              <span>Enter The Portal & Commune</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default SuccessView;
