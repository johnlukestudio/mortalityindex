'use client';
import { create } from 'zustand';
import type { Metric } from './types';
import { TOPIC_ALL } from './data';

export type ExploreState = {
  country: string | null; // ISO3, or null for world
  topic: string; // topic name, or TOPIC_ALL
  year: 2025;
  globeMetric: Metric; // what colors the globe + bubble-size on scatter
  bubbleBucket: 'philanthropy' | 'government' | 'combined';
  compareA: string | null; // ISO3 | topic name
  compareB: string | null;
  compareMode: 'country' | 'topic' | null;

  setCountry: (iso3: string | null) => void;
  setTopic: (t: string) => void;
  setGlobeMetric: (m: Metric) => void;
  setBubbleBucket: (b: 'philanthropy' | 'government' | 'combined') => void;
  setCompare: (mode: 'country' | 'topic' | null, a: string | null, b: string | null) => void;
  hydrateFromUrl: (sp: URLSearchParams) => void;
};

export const useExplore = create<ExploreState>((set) => ({
  country: null,
  topic: TOPIC_ALL,
  year: 2025,
  globeMetric: 'gap',
  bubbleBucket: 'combined',
  compareA: null,
  compareB: null,
  compareMode: null,

  setCountry: (iso3) => set({ country: iso3 }),
  setTopic: (t) => set({ topic: t }),
  setGlobeMetric: (m) => set({ globeMetric: m }),
  setBubbleBucket: (b) => set({ bubbleBucket: b }),
  setCompare: (mode, a, b) => set({ compareMode: mode, compareA: a, compareB: b }),

  hydrateFromUrl: (sp) =>
    set({
      country: sp.get('country') || null,
      topic: sp.get('topic') || TOPIC_ALL,
      globeMetric: (sp.get('metric') as Metric) || 'gap',
      bubbleBucket:
        (sp.get('bubble') as 'philanthropy' | 'government' | 'combined') || 'combined',
    }),
}));
