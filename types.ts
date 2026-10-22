/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TemporalYear = '2026' | '2187';

export interface CodexNode {
  id: string;
  code: string;
  title: string;
  archetype: string;
  temporalOrigin: string;
  image: string;
  summary: string;
  lore: string;
  forbiddenMemory: string;
  frequency: string;
  cipherFragment: string;
  category: 'QUEEN' | 'SORCERER' | 'ATLANTIS' | 'TRANSCENDENCE';
}

export interface SyndicateKey {
  id: string;
  name: string;
  tier: string;
  frequency: string;
  resonanceRating: string;
  priceDescriptor: string;
  tagline: string;
  benefits: string[];
  quantumHashPrefix: string;
  isPopular?: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp?: string;
  temporalOrigin?: TemporalYear;
  isError?: boolean;
}

export interface DiagnosticResult {
  archetype: string;
  resonanceCoefficient: number;
  atlantisAffinity: string;
  simulationStatus: string;
  queenMessage: string;
}
