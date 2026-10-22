/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Radio, Terminal, Sparkles } from 'lucide-react';
import { TemporalYear } from '../types';

interface AudioFrequencySynthesizerProps {
  temporalYear: TemporalYear;
}

const AudioFrequencySynthesizer: React.FC<AudioFrequencySynthesizerProps> = ({ temporalYear }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const lfoRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);

  const is2187 = temporalYear === '2187';

  const startAudio = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // Master Gain
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 1.5);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // Filter
      const filter = ctx.createBiquadFilter();
      filter.type = is2187 ? 'lowpass' : 'bandpass';
      filter.frequency.setValueAtTime(is2187 ? 680 : 380, ctx.currentTime);
      filter.Q.setValueAtTime(is2187 ? 3 : 6, ctx.currentTime);
      filter.connect(masterGain);
      filterRef.current = filter;

      // Fundamental Carrier
      const osc1 = ctx.createOscillator();
      osc1.type = is2187 ? 'sine' : 'sawtooth';
      osc1.frequency.setValueAtTime(is2187 ? 216 : 144, ctx.currentTime);

      // Overtone
      const osc2 = ctx.createOscillator();
      osc2.type = is2187 ? 'triangle' : 'sine';
      osc2.frequency.setValueAtTime(is2187 ? 432 : 288, ctx.currentTime);
      osc2.detune.setValueAtTime(is2187 ? 4 : 8, ctx.currentTime);

      // LFO for breathing wave
      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(is2187 ? 0.12 : 0.35, ctx.currentTime);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(is2187 ? 90 : 120, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      osc1.connect(filter);
      osc2.connect(filter);

      osc1.start();
      osc2.start();
      lfo.start();

      osc1Ref.current = osc1;
      osc2Ref.current = osc2;
      lfoRef.current = lfo;

      setIsPlaying(true);
    } catch (e) {
      console.warn('Audio synthesis could not start:', e);
    }
  };

  const stopAudio = () => {
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 0.6);
      setTimeout(() => {
        try {
          osc1Ref.current?.stop();
          osc2Ref.current?.stop();
          lfoRef.current?.stop();
          audioCtxRef.current?.close();
        } catch (_) {}
        audioCtxRef.current = null;
        setIsPlaying(false);
      }, 700);
    } else {
      setIsPlaying(false);
    }
  };

  const toggleSound = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  useEffect(() => {
    if (isPlaying && osc1Ref.current && osc2Ref.current && filterRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      if (is2187) {
        osc1Ref.current.type = 'sine';
        osc1Ref.current.frequency.setTargetAtTime(216, now, 0.4);
        osc2Ref.current.type = 'triangle';
        osc2Ref.current.frequency.setTargetAtTime(432, now, 0.4);
        filterRef.current.type = 'lowpass';
        filterRef.current.frequency.setTargetAtTime(680, now, 0.4);
        filterRef.current.Q.setTargetAtTime(3, now, 0.4);
      } else {
        osc1Ref.current.type = 'sawtooth';
        osc1Ref.current.frequency.setTargetAtTime(144, now, 0.4);
        osc2Ref.current.type = 'sine';
        osc2Ref.current.frequency.setTargetAtTime(288, now, 0.4);
        filterRef.current.type = 'bandpass';
        filterRef.current.frequency.setTargetAtTime(380, now, 0.4);
        filterRef.current.Q.setTargetAtTime(6, now, 0.4);
      }
    }
  }, [temporalYear, isPlaying, is2187]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        try {
          audioCtxRef.current.close();
        } catch (_) {}
      }
    };
  }, []);

  return (
    <button
      onClick={toggleSound}
      title={isPlaying ? "Mute Harmonic Drone" : is2187 ? "Engage 432Hz Solar-Atlantean Resonance" : "Engage 2026 Simulation Scanner Tone"}
      className={`flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs backdrop-blur-md transition-all duration-300 focus:outline-none border ${
        is2187
          ? 'bg-[#171328]/80 hover:bg-[#231b3d] border-[#ffd700]/50 text-white shadow-[0_2px_15px_rgba(255,215,0,0.18)]'
          : 'bg-[#0e121c]/90 hover:bg-[#161c2c] border-[#ff0055]/40 text-gray-200 shadow-[0_2px_15px_rgba(255,0,85,0.18)]'
      }`}
      data-hover="true"
    >
      <Radio className={`w-3.5 h-3.5 ${
        isPlaying 
          ? (is2187 ? 'text-[#ffd700] animate-pulse' : 'text-[#ff0055] animate-pulse') 
          : 'text-gray-500'
      }`} />
      
      <span className="font-mono text-[11px] tracking-wider uppercase whitespace-nowrap">
        {isPlaying ? (
          <span className="flex items-center gap-1.5">
            <span className={is2187 ? 'text-[#ffd700] font-semibold' : 'text-[#ff0055] font-semibold'}>
              {is2187 ? '432Hz SOLAR' : '2026 SCAN'}
            </span>
            <span className="flex gap-0.5 items-end h-3">
              <span className={`w-0.5 h-2 animate-pulse ${is2187 ? 'bg-[#ffd700]' : 'bg-[#ff0055]'}`} />
              <span className={`w-0.5 h-3 animate-pulse ${is2187 ? 'bg-[#ff007f]' : 'bg-[#00e5ff]'}`} style={{ animationDelay: '150ms' }} />
              <span className={`w-0.5 h-1.5 animate-pulse ${is2187 ? 'bg-[#ffaa00]' : 'bg-[#ff0055]'}`} style={{ animationDelay: '300ms' }} />
            </span>
          </span>
        ) : (
          <span className="text-gray-400">{is2187 ? 'DRONE OFF' : 'SCAN OFF'}</span>
        )}
      </span>

      {isPlaying ? (
        <Volume2 className={`w-3.5 h-3.5 ${is2187 ? 'text-[#ffd700]' : 'text-[#ff0055]'}`} />
      ) : (
        <VolumeX className="w-3.5 h-3.5 text-gray-500" />
      )}
    </button>
  );
};

export default AudioFrequencySynthesizer;
