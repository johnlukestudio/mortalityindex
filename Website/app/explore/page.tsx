'use client';

import { Suspense } from 'react';
import { Globe } from '@/components/Globe';
import { Filters } from '@/components/Filters';
import { ScatterNewsVsDeaths } from '@/components/charts/ScatterNewsVsDeaths';
import { GroupedBarsFour } from '@/components/charts/GroupedBarsFour';
import { RankingTable } from '@/components/charts/RankingTable';
import { MetricCard } from '@/components/MetricCard';
import { useExplore } from '@/lib/store';
import { useUrlSync } from '@/lib/useUrlSync';
import { dataset, getRecord, recordsForTopic, TOPIC_ALL, countryByIso } from '@/lib/data';
import { fmtNum, fmtRatio, fmtUSD } from '@/lib/format';
import { articlesPerDeath, combinedPerDeath } from '@/lib/metrics';
import Link from 'next/link';

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="p-8 text-ink-muted">Loading…</div>}>
      <ExploreInner />
    </Suspense>
  );
}

function ExploreInner() {
  useUrlSync();
  const { country, topic, setCountry, compareA, compareB, setCompare } = useExplore();
  const rows = recordsForTopic(topic === TOPIC_ALL ? null : topic);
  const selected = country ? getRecord(country, topic === TOPIC_ALL ? null : topic) : null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      <div className="flex items-end justify-between mb-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Explore</h1>
          <p className="text-ink-secondary text-sm">
            Globe, charts, and tables share a single filter set. URL updates as you explore — share
            or bookmark any view.
          </p>
        </div>
        <div className="flex gap-2">
          {country && (
            <button
              className="qk-btn"
              onClick={() => {
                if (compareMode(compareA, compareB) === 'country' && compareA && compareB) return;
                if (!compareA) setCompare('country', country, null);
                else if (compareA !== country) setCompare('country', compareA, country);
              }}
            >
              Add to compare
            </button>
          )}
          {(compareA || compareB) && (
            <Link
              href={`/compare?a=${encodeURIComponent(compareA || '')}&b=${encodeURIComponent(compareB || '')}&mode=country&topic=${encodeURIComponent(topic)}`}
              className="qk-btn"
              data-active="true"
            >
              Compare →
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-4">
        <Filters />

        <div className="space-y-4">
          <Globe />

          {selected && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 anim-in">
              <MetricCard metric="deaths" label="Deaths" value={fmtNum(selected.metric_deaths_topic)} sub="2025" />
              <MetricCard metric="news" label="News articles" value={fmtNum(selected.metric_news_articles)} sub="2025" />
              <MetricCard metric="philanthropy" label="Philanthropy" value={fmtUSD(selected.metric_philanthropy_usd)} sub="2025, private giving" />
              <MetricCard metric="government" label="Gov. spend" value={fmtUSD(selected.metric_government_spend_usd)} sub="2025, public spending" />
            </div>
          )}

          {selected && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <DerivedCard label="Articles / death" value={fmtRatio(articlesPerDeath(selected))} />
              <DerivedCard label="$ / death (combined)" value={fmtUSD(combinedPerDeath(selected))} />
              <DerivedCard label="Confidence" value={(selected.confidence_score * 100).toFixed(0) + '%'} />
              <DerivedCard
                label="Sources"
                value={selected.sources.length ? `${selected.sources.length} link${selected.sources.length > 1 ? 's' : ''}` : 'Estimated'}
                href={selected.sources[0]}
              />
            </div>
          )}

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-bg-border bg-bg-raised">
              <div className="flex items-end justify-between mb-2">
                <div>
                  <div className="text-xs uppercase tracking-widest text-ink-muted">Scatter</div>
                  <div className="text-lg font-medium">News vs. Deaths</div>
                </div>
              </div>
              <ScatterNewsVsDeaths records={rows} onSelect={(iso3) => setCountry(iso3)} />
            </div>

            <div className="p-4 rounded-xl border border-bg-border bg-bg-raised">
              <div className="flex items-end justify-between mb-2">
                <div>
                  <div className="text-xs uppercase tracking-widest text-ink-muted">Four metrics</div>
                  <div className="text-lg font-medium">
                    {selected ? selected.country : 'Select a country'}
                  </div>
                </div>
              </div>
              {selected ? (
                <GroupedBarsFour records={[selected]} />
              ) : (
                <div className="text-sm text-ink-muted h-40 flex items-center justify-center">
                  Click a country on the globe (or use Jump to country) to see its four metrics.
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="flex items-end justify-between mb-2">
              <div>
                <div className="text-xs uppercase tracking-widest text-ink-muted">Rankings</div>
                <div className="text-lg font-medium">
                  {topic === TOPIC_ALL ? 'All topics, all countries' : `${topic} — all countries`}
                </div>
              </div>
              <div className="text-xs text-ink-muted">Sort by clicking any column.</div>
            </div>
            <RankingTable records={rows} showTopic={topic === TOPIC_ALL} initialSort="gap" />
          </div>
        </div>
      </div>
    </div>
  );
}

function compareMode(a: string | null, b: string | null): 'country' | 'topic' | null {
  if (!a && !b) return null;
  return 'country';
}

function DerivedCard({ label, value, href }: { label: string; value: string; href?: string }) {
  const inner = (
    <div className="p-3 rounded-xl border border-bg-border bg-bg-raised">
      <div className="text-[10px] uppercase tracking-widest text-ink-muted">{label}</div>
      <div className="mt-1 font-semibold">{value}</div>
    </div>
  );
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className="block hover:border-bg-border">
        {inner}
      </a>
    );
  }
  return inner;
}
