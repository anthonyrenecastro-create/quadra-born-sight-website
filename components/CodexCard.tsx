/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, ShieldAlert, Cpu } from 'lucide-react';
import { CodexNode, TemporalYear } from '../types';

interface CodexCardProps {
  node: CodexNode;
  onSelect: (node: CodexNode) => void;
  temporalYear: TemporalYear;
}

const CodexCard: React.FC<CodexCardProps> = ({ node, onSelect, temporalYear }) => {
  const is2187 = temporalYear === '2187';

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      onClick={() => onSelect(node)}
      className={`group relative flex flex-col justify-between overflow-hidden backdrop-blur-md cursor-pointer transition-all duration-300 rounded-2xl border ${
        is2187
          ? 'border-[#ffd700]/50 hover:border-[#ffd700] bg-gradient-to-b from-[#1c152e]/90 via-[#130f24]/90 to-[#0c0a18]/95 hover:shadow-[0_10px_35px_rgba(255,215,0,0.3)]'
          : 'border-[#ff0055]/30 hover:border-[#ff0055]/80 bg-gradient-to-b from-[#131722]/90 via-[#0d1017]/90 to-[#07080d]/95 hover:shadow-[0_10px_30px_rgba(255,0,85,0.25)]'
      }`}
      data-hover="true"
    >
      {/* Top Hairline Accent */}
      <div className={`absolute top-0 left-0 right-0 h-[2px] transition-opacity ${
        is2187
          ? 'bg-gradient-to-r from-transparent via-[#ffd700] via-[#ffaa00] to-transparent opacity-80 group-hover:opacity-100'
          : 'bg-gradient-to-r from-transparent via-[#ff0055] via-[#00e5ff] to-transparent opacity-70 group-hover:opacity-100'
      }`} />

      {/* Top Graphic Banner */}
      <div className="relative h-60 w-full overflow-hidden bg-black/60">
        <img
          src={node.image}
          alt={node.title}
          className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
            !is2187 ? 'filter contrast-110 brightness-90 saturate-90' : ''
          }`}
          referrerPolicy="no-referrer"
        />

        {/* 2026 Surveillance Scanlines on Image */}
        {!is2187 && (
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,0,85,0.06)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none" />
        )}

        <div className={`absolute inset-0 ${
          is2187 
            ? 'bg-gradient-to-t from-[#130f24] via-black/20 to-black/40' 
            : 'bg-gradient-to-t from-[#0d1017] via-black/40 to-[#ff0055]/10'
        }`} />

        {/* Code & Origin Tag */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex justify-between items-center text-[11px] font-mono">
          <span className={`px-2.5 py-1 rounded-md shadow-sm border ${
            is2187
              ? 'bg-black/75 text-[#ffd700] border-[#d49a26]/50'
              : 'bg-black/85 text-[#ff0055] border-[#ff0055]/40'
          }`}>
            {is2187 ? node.code : `[SIM-NODE: ${node.id.toUpperCase()}]`}
          </span>
          <span className={`px-2.5 py-1 rounded-md border text-[10px] ${
            is2187
              ? 'bg-black/75 text-gray-300 border-white/10'
              : 'bg-[#ff0055]/15 text-[#ff80a0] border-[#ff0055]/30'
          }`}>
            {is2187 ? '2187 BASE TRUTH' : '2026 SURVEILLANCE FEED'}
          </span>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider mb-2">
            {is2187 ? (
              <>
                <Sparkles className="w-3.5 h-3.5 text-[#ffd700]" />
                <span className="font-semibold text-[#ffaa00]">{node.archetype}</span>
              </>
            ) : (
              <>
                <Cpu className="w-3.5 h-3.5 text-[#ff0055]" />
                <span className="font-semibold text-[#ff0055]">CLASSIFIED // {node.archetype}</span>
              </>
            )}
          </div>

          <h3 className={`text-xl md:text-2xl font-heading font-bold tracking-tight mb-3 transition-colors ${
            is2187
              ? 'text-white group-hover:text-[#ffd700]'
              : 'text-gray-100 group-hover:text-[#ff0055]'
          }`}>
            {node.title}
          </h3>

          <p className="text-sm text-gray-300 font-light leading-relaxed line-clamp-3">
            {is2187 
              ? node.summary 
              : `[2026 ENCRYPTED] ${node.summary.replace('integrated into an immense', 'siphoned into predictive')}`}
          </p>
        </div>

        {/* Card Footer */}
        <div className={`pt-6 mt-6 border-t flex items-center justify-between text-xs font-mono ${
          is2187 ? 'border-[#d49a26]/20 text-gray-400' : 'border-[#ff0055]/20 text-gray-400'
        }`}>
          <span className={is2187 ? 'text-[#ffd700]/90 font-medium' : 'text-[#ff0055] font-semibold'}>
            {is2187 ? `FREQ: ${node.frequency}` : 'SCAN: 2026_SIGNAL'}
          </span>
          <span className={`flex items-center gap-1 font-medium transition-colors ${
            is2187
              ? 'text-white group-hover:text-[#ffd700]'
              : 'text-white group-hover:text-[#ff0055]'
          }`}>
            <span>{is2187 ? 'Inspect Relic' : 'Decrypt Dossier'}</span>
            <ArrowUpRight className={`w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform ${
              is2187 ? 'text-[#ffaa00]' : 'text-[#ff0055]'
            }`} />
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default CodexCard;
