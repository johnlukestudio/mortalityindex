'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { DataRecord } from '@/lib/types';
import { fmtNum, fmtRatio, fmtUSD } from '@/lib/format';
import { articlesPerDeath, combinedPerDeath } from '@/lib/metrics';
import { rankByGap } from '@/lib/gapScore';

type Col = 'country' | 'topic' | 'deaths' | 'news' | 'phil' | 'gov' | 'articles_per_death' | 'dollars_per_death' | 'gap';

export function RankingTable({
  records,
  showTopic = false,
  initialSort = 'gap',
  href = 'country',
  limit,
}: {
  records: DataRecord[];
  showTopic?: boolean;
  initialSort?: Col;
  href?: 'country' | 'topic';
  limit?: number;
}) {
  const [sort, setSort] = useState<{ col: Col; dir: 'asc' | 'desc' }>({ col: initialSort, dir: 'desc' });

  const withGap = useMemo(() => {
    const ranked = rankByGap(records);
    const map = new Map(ranked.map((r) => [r.id, r.gap_score]));
    return records.map((r) => ({ ...r, gap_score: map.get(r.id) ?? Number.NaN }));
  }, [records]);

  const sorted = useMemo(() => {
    const key = (r: (typeof withGap)[number]) => {
      switch (sort.col) {
        case 'country': return r.country;
        case 'topic': return r.topic;
        case 'deaths': return r.metric_deaths_topic ?? -1;
        case 'news': return r.metric_news_articles ?? -1;
        case 'phil': return r.metric_philanthropy_usd ?? -1;
        case 'gov': return r.metric_government_spend_usd ?? -1;
        case 'articles_per_death': return articlesPerDeath(r) ?? -1;
        case 'dollars_per_death': return combinedPerDeath(r) ?? -1;
        case 'gap':
        default: return Number.isFinite(r.gap_score) ? r.gap_score : -Infinity;
      }
    };
    const arr = [...withGap].sort((a, b) => {
      const ka = key(a), kb = key(b);
      if (typeof ka === 'string' && typeof kb === 'string') return sort.dir === 'asc' ? ka.localeCompare(kb) : kb.localeCompare(ka);
      return sort.dir === 'asc' ? (ka as number) - (kb as number) : (kb as number) - (ka as number);
    });
    return limit ? arr.slice(0, limit) : arr;
  }, [withGap, sort, limit]);

  function toggle(col: Col) {
    setSort((s) => (s.col === col ? { col, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { col, dir: 'desc' }));
  }

  const H = ({ col, children, align = 'left' }: { col: Col; children: React.ReactNode; align?: 'left' | 'right' }) => (
    <th onClick={() => toggle(col)} className="cursor-pointer select-none" style={{ textAlign: align }}>
      {children}
      <span className="ml-1 text-ink-muted">{sort.col === col ? (sort.dir === 'asc' ? '↑' : '↓') : ''}</span>
    </th>
  );

  return (
    <div className="rounded-xl border border-bg-border bg-bg-raised overflow-auto max-h-[520px]">
      <table className="qk-table">
        <thead>
          <tr>
            <H col="country">Country</H>
            {showTopic && <H col="topic">Topic</H>}
            <H col="deaths" align="right">Deaths</H>
            <H col="news" align="right">News</H>
            <H col="phil" align="right">Philanthropy $</H>
            <H col="gov" align="right">Gov. $</H>
            <H col="articles_per_death" align="right">Articles / death</H>
            <H col="dollars_per_death" align="right">$ / death</H>
            <H col="gap" align="right">Gap Score</H>
          </tr>
        </thead>
        <tbody>
          {sorted.map((r) => (
            <tr key={r.id}>
              <td>
                <Link
                  href={href === 'country' ? `/country/${r.country_iso3}` : `/topic/${r.topic_slug}`}
                  className="hover:underline"
                >
                  {r.country}
                </Link>
                {r.confidence_score < 0.4 && (
                  <span className="ml-2 qk-chip" title="Low-confidence estimate">est.</span>
                )}
              </td>
              {showTopic && <td>{r.topic}</td>}
              <td style={{ textAlign: 'right' }}>{fmtNum(r.metric_deaths_topic)}</td>
              <td style={{ textAlign: 'right' }}>{fmtNum(r.metric_news_articles)}</td>
              <td style={{ textAlign: 'right' }}>{fmtUSD(r.metric_philanthropy_usd)}</td>
              <td style={{ textAlign: 'right' }}>{fmtUSD(r.metric_government_spend_usd)}</td>
              <td style={{ textAlign: 'right' }}>{fmtRatio(articlesPerDeath(r))}</td>
              <td style={{ textAlign: 'right' }}>{fmtUSD(combinedPerDeath(r))}</td>
              <td style={{ textAlign: 'right' }} className={Number.isFinite(r.gap_score) ? (r.gap_score > 0 ? 'text-metric-gap' : 'text-ink-secondary') : 'text-ink-muted'}>
                {Number.isFinite(r.gap_score) ? r.gap_score.toFixed(2) : '—'}
              </td>
            </tr>
          ))}
          {sorted.length === 0 && (
            <tr><td colSpan={9} className="text-center text-ink-muted py-6">No records match.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
