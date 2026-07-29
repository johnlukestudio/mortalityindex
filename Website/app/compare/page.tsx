'use client';
import { Suspense, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  countries,
  topics,
  countryByIso,
  topicBySlug,
  aggregateCountry,
  dataset,
  TOPIC_ALL,
} from '@/lib/data';
import type { DataRecord } from '@/lib/types';
import { GroupedBarsFour } from '@/components/charts/GroupedBarsFour';
import { MetricCard } from '@/components/MetricCard';
import { fmtNum, fmtUSD, fmtRatio } from '@/lib/format';
import { articlesPerDeath, combinedPerDeath } from '@/lib/metrics';

export default function ComparePage() {
  return (
    <Suspense fallback={<div className="p-8 text-ink-muted">Loading…</div>}>
      <CompareInner />
    </Suspense>
  );
}

function CompareInner() {
  const sp = useSearchParams();
  const router = useRouter();
  const mode = (sp.get('mode') as 'country' | 'topic') || 'country';
  const a = sp.get('a') || '';
  const b = sp.get('b') || '';
  const topic = sp.get('topic') || TOPIC_ALL;

  const recA = resolve(mode, a, topic);
  const recB = resolve(mode, b, topic);

  function setA(v: string) {
    const u = new URL(window.location.href);
    u.searchParams.set('mode', mode);
    u.searchParams.set('a', v);
    if (b) u.searchParams.set('b', b);
    router.replace(u.toString());
  }
  function setB(v: string) {
    const u = new URL(window.location.href);
    u.searchParams.set('mode', mode);
    if (a) u.searchParams.set('a', a);
    u.searchParams.set('b', v);
    router.replace(u.toString());
  }
  function setMode(m: 'country' | 'topic') {
    const u = new URL(window.location.href);
    u.searchParams.set('mode', m);
    u.searchParams.delete('a');
    u.searchParams.delete('b');
    router.replace(u.toString());
  }

  const leftOptions = mode === 'country' ? countries.filter((c) => c.iso3 !== 'WLD') : topics;
  const leftLabel = mode === 'country' ? 'Country A' : 'Topic A';
  const rightLabel = mode === 'country' ? 'Country B' : 'Topic B';

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-end justify-between mb-4 flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Compare</h1>
          <p className="text-ink-secondary">Side-by-side view of two countries or two topics (max 2).</p>
        </div>
        <div className="flex gap-2">
          <button className="qk-btn" data-active={mode === 'country'} onClick={() => setMode('country')}>Countries</button>
          <button className="qk-btn" data-active={mode === 'topic'} onClick={() => setMode('topic')}>Topics</button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Slot label={leftLabel} value={a} onChange={setA} options={leftOptions} mode={mode} record={recA} />
        <Slot label={rightLabel} value={b} onChange={setB} options={leftOptions} mode={mode} record={recB} />
      </div>

      {recA && recB && (
        <div className="mt-8">
          <div className="text-xs uppercase tracking-widest text-ink-muted mb-2">Head-to-head (normalized)</div>
          <div className="p-4 rounded-xl border border-bg-border bg-bg-raised">
            <GroupedBarsFour records={[recA, recB]} height={260} />
          </div>
        </div>
      )}

      {recA && recB && (
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <Diff a={recA} b={recB} />
          <Diff a={recB} b={recA} />
        </div>
      )}

      <div className="mt-10">
        <Link href="/explore" className="qk-btn">← Back to Explore</Link>
      </div>
    </div>
  );
}

function Slot({
  label,
  value,
  onChange,
  options,
  mode,
  record,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: any[];
  mode: 'country' | 'topic';
  record: DataRecord | null;
}) {
  return (
    <div className="p-4 rounded-xl border border-bg-border bg-bg-raised">
      <div className="text-[10px] uppercase tracking-widest text-ink-muted mb-1">{label}</div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-bg-elev border border-bg-border rounded px-3 py-2 text-sm"
      >
        <option value="">Choose…</option>
        {options.map((o: any) =>
          mode === 'country' ? (
            <option key={o.iso3} value={o.iso3}>{o.name}</option>
          ) : (
            <option key={o.slug} value={o.name}>{o.name}</option>
          )
        )}
      </select>
      {record && (
        <div className="mt-3 grid grid-cols-2 gap-2">
          <MetricCard metric="deaths" label="Deaths" value={fmtNum(record.metric_deaths_topic)} />
          <MetricCard metric="news" label="News" value={fmtNum(record.metric_news_articles)} />
          <MetricCard metric="philanthropy" label="Philanthropy" value={fmtUSD(record.metric_philanthropy_usd)} />
          <MetricCard metric="government" label="Gov." value={fmtUSD(record.metric_government_spend_usd)} />
        </div>
      )}
    </div>
  );
}

function Diff({ a, b }: { a: DataRecord; b: DataRecord }) {
  const pairs: Array<[string, number | null, number | null, (n: number | null | undefined) => string]> = [
    ['Deaths', a.metric_deaths_topic, b.metric_deaths_topic, fmtNum],
    ['News articles', a.metric_news_articles, b.metric_news_articles, fmtNum],
    ['Philanthropy', a.metric_philanthropy_usd, b.metric_philanthropy_usd, fmtUSD],
    ['Gov. spend', a.metric_government_spend_usd, b.metric_government_spend_usd, fmtUSD],
    ['Articles / death', articlesPerDeath(a), articlesPerDeath(b), fmtRatio],
    ['$ / death (combined)', combinedPerDeath(a), combinedPerDeath(b), fmtUSD],
  ];
  return (
    <div className="p-4 rounded-xl border border-bg-border bg-bg-raised">
      <div className="text-xs uppercase tracking-widest text-ink-muted mb-2">
        {a.country} — <span className="text-ink-primary">{a.topic}</span>  <span className="text-ink-muted">vs. {b.country}</span>
      </div>
      <div className="space-y-1.5">
        {pairs.map(([label, va, vb, fmt]) => {
          const ratio = va != null && vb != null && vb !== 0 ? va / vb : null;
          return (
            <div key={label} className="flex items-center justify-between text-sm">
              <div className="text-ink-secondary">{label}</div>
              <div className="font-mono">
                {fmt(va)} <span className="text-ink-muted mx-1">vs</span> {fmt(vb)}{' '}
                {ratio != null && <span className="qk-chip ml-1">{ratio > 1 ? '+' : ''}{((ratio - 1) * 100).toFixed(0)}%</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function resolve(mode: 'country' | 'topic', key: string, topic: string): DataRecord | null {
  if (!key) return null;
  if (mode === 'country') {
    const t = topic && topic !== TOPIC_ALL ? topic : null;
    if (!t) return aggregateCountry(key);
    return dataset.find((r) => r.country_iso3 === key && r.topic === t) ?? null;
  }
  // topic mode: aggregate across countries
  const rows = dataset.filter((r) => r.topic === key && r.country_iso3 !== 'WLD');
  if (rows.length === 0) return null;
  return {
    id: `TOPIC-${key}`,
    year: 2025,
    region: 'World',
    country: rows[0].topic,
    country_iso3: 'TOPIC',
    topic: rows[0].topic,
    topic_slug: rows[0].topic_slug,
    metric_deaths_topic: sum(rows.map((r) => r.metric_deaths_topic)),
    metric_deaths_total: null,
    metric_news_articles: sum(rows.map((r) => r.metric_news_articles)),
    metric_philanthropy_usd: sum(rows.map((r) => r.metric_philanthropy_usd)),
    metric_government_spend_usd: sum(rows.map((r) => r.metric_government_spend_usd)),
    sources: [],
    confidence_score: avg(rows.map((r) => r.confidence_score)),
    notes: 'Topic aggregate across all countries.',
  };
}

function sum(arr: Array<number | null>): number | null {
  let s = 0, n = 0;
  for (const v of arr) if (v != null) { s += v; n++; }
  return n > 0 ? s : null;
}
function avg(arr: number[]): number {
  if (!arr.length) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}
