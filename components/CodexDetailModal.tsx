/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Binary, Sparkles, Radio } from 'lucide-react';
import { CodexNode, TemporalYear } from '../types';

interface CodexDetailModalProps {
  node: CodexNode | null;
  onClose: () => void;
  onNavigate: (direction: 'next' | 'prev') => void;
  temporalYear: TemporalYear;
  onOpenEvie: () => void;
}

const CodexDetailModal: React.FC<CodexDetailModalProps> = ({
  node,
  onClose,
  onNavigate,
  temporalYear,
  onOpenEvie
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!node) return;
      if (e.key === 'ArrowLeft') onNavigate('prev');
      if (e.key === 'ArrowRight') onNavigate('next');
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [node, onNavigate, onClose]);

  if (!node) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[60] flex items-center justify-center p-3 md:p-6 bg-black/80 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl max-h-[90vh] bg-gradient-to-br from-[#1c162e] via-[#141026] to-[#0c0a18] border border-[#d49a26]/50 rounded-3xl overflow-hidden flex flex-col lg:flex-row shadow-[0_20px_60px_rgba(212,154,38,0.3)]"
        >
          {/* Top Metallic Filigree Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ffd700] via-[#ff007f] via-[#00e5ff] to-[#ffd700]" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-black/70 text-white hover:bg-[#ffd700] hover:text-black transition-colors border border-[#d49a26]/40 shadow-md"
            data-hover="true"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Navigation Arrows */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNavigate('prev');
            }}
            className="absolute left-4 bottom-4 translate-y-0 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2 z-30 p-3 rounded-full bg-black/70 text-white hover:bg-[#ffd700] hover:text-black transition-colors border border-[#d49a26]/40 shadow-md"
            data-hover="true"
            aria-label="Previous Codex Entry"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onNavigate('next');
            }}
            className="absolute right-4 bottom-4 translate-y-0 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2 z-30 p-3 rounded-full bg-black/70 text-white hover:bg-[#ffd700] hover:text-black transition-colors border border-[#d49a26]/40 shadow-md lg:right-6"
            data-hover="true"
            aria-label="Next Codex Entry"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Visual Column */}
          <div className="w-full lg:w-1/2 h-64 lg:h-auto relative overflow-hidden bg-black/60">
            <img
              src={node.image}
              alt={node.title}
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141026] via-transparent to-black/40 lg:bg-gradient-to-r lg:from-transparent lg:to-[#141026]" />

            <div className="absolute top-4 left-4 flex flex-col gap-1.5">
              <span className="px-3 py-1 rounded-md bg-black/70 border border-[#d49a26]/50 text-[11px] font-mono text-[#ffd700] shadow-sm">
                {node.code}
              </span>
              <span className="px-3 py-1 rounded-md bg-black/70 border border-white/10 text-[11px] font-mono text-gray-300">
                Locus: {temporalYear === '2187' ? node.temporalOrigin : '2026 Simulation Projection'}
              </span>
            </div>
          </div>

          {/* Lore & Details Column */}
          <div className="w-full lg:w-1/2 p-6 md:p-10 flex flex-col justify-between overflow-y-auto max-h-[60vh] lg:max-h-none">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#ffaa00] uppercase tracking-wider font-semibold">
                <Binary className="w-4 h-4 text-[#ff007f]" />
                <span>{node.archetype}</span>
                <span>·</span>
                <span>{node.frequency}</span>
              </div>

              <h3 className="text-2xl md:text-4xl font-heading font-bold text-white tracking-tight uppercase leading-tight">
                {node.title}
              </h3>

              <div className="h-0.5 w-24 bg-gradient-to-r from-[#ffd700] via-[#ff007f] to-transparent my-4" />

              <p className="text-sm md:text-base text-gray-200 font-light leading-relaxed">
                {node.lore}
              </p>

              {/* Forbidden Memory Fragment with Ruby/Magenta Visor Glow Border */}
              <div className="bg-[#0e0a1b]/90 border border-[#ff007f]/40 rounded-2xl p-5 mt-6 shadow-[0_0_20px_rgba(255,0,127,0.12)]">
                <div className="flex items-center gap-2 text-xs font-mono text-[#ffd700] uppercase tracking-wider mb-2 font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-[#ff007f]" />
                  <span>Forbidden Memory Decrypted from 2187</span>
                </div>
                <blockquote className="text-xs md:text-sm text-gray-200 italic font-light leading-relaxed pl-3 border-l-2 border-[#ffd700]">
                  "{node.forbiddenMemory}"
                </blockquote>
                <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-gray-400">
                  <span className="text-[#ffaa00]">CIPHER: {node.cipherFragment}</span>
                  <span className="text-[#00e5ff]">E.V.I.E. CONTINUUM LINK</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-8 mt-6 border-t border-[#d49a26]/20 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  onClose();
                  onOpenEvie();
                }}
                className="flex-1 py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#ffd700] via-[#ffaa00] to-[#e67e22] text-black font-heading text-xs font-bold uppercase tracking-wider hover:opacity-95 transition-all shadow-lg shadow-[#ffd700]/25 flex items-center justify-center gap-2"
                data-hover="true"
              >
                <span>Commune With E.V.I.E. About This Relic</span>
                <Radio className="w-3.5 h-3.5 text-black" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CodexDetailModal;
