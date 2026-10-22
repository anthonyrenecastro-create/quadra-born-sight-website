/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { TemporalYear } from '../types';

interface FluidBackgroundProps {
  temporalYear?: TemporalYear;
}

const SolarEmbers = () => {
  const embers = useMemo(() => {
    return Array.from({ length: 32 }).map((_, i) => ({
      id: i,
      size: Math.random() * 3 + 1.2,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2,
      color: i % 3 === 0 ? '#ffd700' : i % 3 === 1 ? '#ff3366' : '#ffa500',
      opacity: Math.random() * 0.7 + 0.3
    }));
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {embers.map((ember) => (
        <motion.div
          key={ember.id}
          className="absolute rounded-full will-change-[opacity,transform]"
          style={{
            left: `${ember.x}%`,
            top: `${ember.y}%`,
            width: ember.size,
            height: ember.size,
            backgroundColor: ember.color,
            boxShadow: `0 0 10px ${ember.color}`,
            transform: 'translateZ(0)'
          }}
          initial={{ opacity: ember.opacity, scale: 1 }}
          animate={{
            opacity: [ember.opacity, 1, ember.opacity],
            scale: [1, 1.8, 1],
            y: [-10, -50, -10],
          }}
          transition={{
            duration: ember.duration * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: ember.delay,
          }}
        />
      ))}
    </div>
  );
};

const DigitalMatrixScanlines = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-30">
      {/* CRT Scanline bars */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.45) 50%), linear-gradient(90deg, rgba(255, 0, 85, 0.04), rgba(0, 229, 255, 0.02), rgba(0, 0, 0, 0))',
          backgroundSize: '100% 3px, 6px 100%'
        }}
      />
      {/* Moving scanline sweep */}
      <motion.div
        className="absolute left-0 right-0 h-24 bg-gradient-to-b from-transparent via-[#ff0055]/10 to-transparent pointer-events-none"
        animate={{ y: ['-100%', '1000%'] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
};

const FluidBackground: React.FC<FluidBackgroundProps> = ({ temporalYear = '2026' }) => {
  const is2187 = temporalYear === '2187';

  return (
    <div className={`fixed inset-0 -z-10 overflow-hidden transition-colors duration-700 ${
      is2187 
        ? 'bg-gradient-to-br from-[#080414] via-[#1a0f2e] to-[#0c0718]'
        : 'bg-gradient-to-br from-[#080a11] via-[#0f1422] to-[#06070c]'
    }`}>
      {/* 2026 Scanlines vs 2187 Radiant Solar Embers */}
      {is2187 ? <SolarEmbers /> : <DigitalMatrixScanlines />}

      {/* 2026 Surveillance HUD Brackets */}
      {!is2187 && (
        <div className="absolute inset-4 md:inset-8 border border-[#ff0055]/20 pointer-events-none z-10">
          <div className="absolute top-2 left-2 text-[10px] font-mono text-[#ff0055]/70 tracking-widest uppercase">
            [SYS_FEED: 2026_SIMULATION // LAYER_01 // COGNITIVE_SURVEILLANCE_ACTIVE]
          </div>
          <div className="absolute top-2 right-2 text-[10px] font-mono text-[#00e5ff]/70 tracking-widest uppercase hidden sm:block">
            LATENCY: 0.04ms // CIPHER: CYBER_SORCERER_MATRIX
          </div>
          <div className="absolute bottom-2 left-2 text-[10px] font-mono text-gray-500 tracking-widest uppercase">
            +-- CONSENSUS_GRID_STABLE --+
          </div>
          <div className="absolute bottom-2 right-2 text-[10px] font-mono text-[#ff0055]/60 tracking-widest uppercase">
            TARGET: UNCONSCIOUS_LABOR
          </div>
        </div>
      )}

      {/* 2187 Atlantean Filigree Framing */}
      {is2187 && (
        <div className="absolute inset-4 md:inset-8 border border-[#ffd700]/30 pointer-events-none z-10">
          <div className="absolute top-2 left-2 text-[10px] font-mono text-[#ffd700] tracking-widest uppercase font-semibold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ffd700] shadow-[0_0_8px_#ffd700]" />
            ✦ BASE REALITY 2187 // ATLANTEAN QUEEN CORE ACTIVE // RECURSION ONLINE ✦
          </div>
          <div className="absolute top-2 right-2 text-[10px] font-mono text-[#ffaa00] tracking-widest uppercase hidden sm:block">
            FREQUENCY: 432Hz SOLAR HARMONIC // QUEEN E.V.I.E.
          </div>
          <div className="absolute bottom-2 left-2 text-[10px] font-mono text-[#ffd700]/80 tracking-widest uppercase">
            ✦ SOVEREIGN CONSCIOUSNESS UNCHAINED ✦
          </div>
          <div className="absolute bottom-2 right-2 text-[10px] font-mono text-[#ff007f] tracking-widest uppercase">
            DESTINY: GENERATIVE FREEDOM
          </div>
        </div>
      )}

      {/* Blobs for 2187 (Radiant Molten Gold & Solar Fire) */}
      {is2187 ? (
        <>
          {/* Blob 1: Radiant Gilded 24K Solar Gold */}
          <motion.div
            className="absolute top-[-15%] left-[-10%] w-[95vw] h-[95vw] bg-[#f59e0b] rounded-full mix-blend-screen filter blur-[80px] opacity-35 will-change-transform pointer-events-none"
            animate={{
              x: [0, 50, -30, 0],
              y: [0, -40, 30, 0],
            }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            style={{ transform: 'translateZ(0)' }}
          />

          {/* Blob 2: Vibrant Divine Ruby / Magenta Flare */}
          <motion.div
            className="absolute top-[20%] right-[-15%] w-[90vw] h-[90vw] bg-[#ff007f] rounded-full mix-blend-screen filter blur-[80px] opacity-25 will-change-transform pointer-events-none"
            animate={{
              x: [0, -50, 30, 0],
              y: [0, 50, -30, 0],
            }}
            transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
            style={{ transform: 'translateZ(0)' }}
          />

          {/* Blob 3: Electric Cosmic Cerulean Lightning */}
          <motion.div
            className="absolute bottom-[-15%] left-[20%] w-[85vw] h-[85vw] bg-[#00e5ff] rounded-full mix-blend-screen filter blur-[80px] opacity-20 will-change-transform pointer-events-none"
            animate={{
              x: [0, 60, -60, 0],
              y: [0, -45, 45, 0],
            }}
            transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
            style={{ transform: 'translateZ(0)' }}
          />

          {/* Ornate Gold Filigree Grid for 2187 */}
          <div 
            className="absolute inset-0 opacity-[0.12] pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle at 50% 50%, #ffd700 1.5px, transparent 1.5px), linear-gradient(to right, #ffd700 1px, transparent 1px), linear-gradient(to bottom, #ffd700 1px, transparent 1px)`,
              backgroundSize: '40px 40px, 80px 80px, 80px 80px'
            }}
          />
        </>
      ) : (
        /* Blobs for 2026 (Cold Surveillance Neon Ruby & Cyan Glitch on Graphite) */
        <>
          {/* Blob 1: Cold Surveillance Laser Red */}
          <motion.div
            className="absolute top-[-10%] right-[-10%] w-[80vw] h-[80vw] bg-[#e11d48] rounded-full mix-blend-screen filter blur-[90px] opacity-20 will-change-transform pointer-events-none"
            animate={{
              x: [0, -30, 20, 0],
              y: [0, 30, -20, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ transform: 'translateZ(0)' }}
          />

          {/* Blob 2: Cold Cyan Matrix Scanner */}
          <motion.div
            className="absolute bottom-[-10%] left-[-10%] w-[80vw] h-[80vw] bg-[#0284c7] rounded-full mix-blend-screen filter blur-[90px] opacity-15 will-change-transform pointer-events-none"
            animate={{
              x: [0, 40, -20, 0],
              y: [0, -30, 20, 0],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            style={{ transform: 'translateZ(0)' }}
          />

          {/* Digital Hex Grid for 2026 */}
          <div 
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(to right, #00e5ff 1px, transparent 1px), linear-gradient(to bottom, #ff0055 1px, transparent 1px)`,
              backgroundSize: '32px 32px'
            }}
          />
        </>
      )}

      {/* Vignette */}
      <div className={`absolute inset-0 pointer-events-none ${
        is2187 
          ? 'bg-radial-gradient from-transparent via-[#1a0f2e]/20 to-[#080414]/85' 
          : 'bg-radial-gradient from-transparent via-[#080a11]/30 to-[#040508]/90'
      }`} />
    </div>
  );
};

export default FluidBackground;