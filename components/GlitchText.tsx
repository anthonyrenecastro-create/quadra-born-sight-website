/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'framer-motion';
import { TemporalYear } from '../types';

interface GradientTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  temporalYear?: TemporalYear;
}

const GradientText: React.FC<GradientTextProps> = ({ 
  text, 
  as: Component = 'span', 
  className = '',
  temporalYear = '2187'
}) => {
  const is2187 = temporalYear === '2187';

  return (
    <Component className={`relative inline-block font-black tracking-tighter isolate ${className}`}>
      {/* Main Dynamic Gradient Text */}
      <motion.span
        className={`absolute inset-0 z-10 block bg-[length:200%_auto] bg-clip-text text-transparent will-change-[background-position] ${
          is2187
            ? 'bg-gradient-to-r from-[#fff5d0] via-[#ffd700] via-[#ff4d79] via-[#ff9a00] to-[#fff5d0]'
            : 'bg-gradient-to-r from-[#ffffff] via-[#ff0055] via-[#00e5ff] via-[#cbd5e1] to-[#ffffff]'
        }`}
        animate={{
          backgroundPosition: ['0% center', '200% center'],
        }}
        transition={{
          duration: is2187 ? 7 : 4,
          repeat: Infinity,
          ease: "linear",
        }}
        aria-hidden="true"
        style={{ 
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          transform: 'translateZ(0)',
          backfaceVisibility: 'hidden'
        }}
      >
        {text}
      </motion.span>
      
      {/* Base layer */}
      <span 
        className={`block text-transparent bg-clip-text ${
          is2187 
            ? 'bg-gradient-to-r from-[#ffe49e] via-[#d49a26] to-[#805500] opacity-60' 
            : 'bg-gradient-to-r from-white via-gray-400 to-[#1e293b] opacity-50'
        }`}
        style={{ 
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent' 
        }}
      >
        {text}
      </span>
      
      {/* Glow Halo */}
      <span
        className={`absolute inset-0 -z-10 block bg-[length:200%_auto] bg-clip-text text-transparent blur-xl md:blur-2xl ${
          is2187 
            ? 'bg-gradient-to-r from-[#ffd700] via-[#ff007f] via-[#ff8800] to-[#ffd700] opacity-50' 
            : 'bg-gradient-to-r from-[#ff0055] via-[#00e5ff] to-[#ff0055] opacity-40'
        }`}
        style={{ 
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          transform: 'translateZ(0)' 
        }}
      >
        {text}
      </span>
    </Component>
  );
};

export default GradientText;
