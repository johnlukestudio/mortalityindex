import Link from 'next/link';
import { dataset, meta, TOPIC_ALL } from '@/lib/data';
import { MismatchBars } from '@/components/charts/MismatchBars';
import { RankingTable } from '@/components/charts/RankingTable';
import { rankByGap } from '@/lib/gapScore';

export default function Home() {
  // For the hero chart: aggregate across countries, 2025.
  const global = dataset.filter((r) => r.country_iso3 !== 'WLD');

  // Top "Quiet Killers" — country × topic combos with highest Gap Score.
  const topGap = rankByGap(global).slice(0, 12);

  return (
    <div>
      <section className="hero-gradient">
        <div className="max-w-7xl mx-auto px-6 pt-14 pb-10">
          <div className="qk-chip mb-4">Research preview · 2025 MVP · every number sourced</div>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] max-w-5xl">
            What kills us — <span className="text-ink-secondary">vs.</span>{' '}
            <span className="text-metric-deaths">what we pay attention to</span>.
          </h1>
          <p className="mt-5 text-ink-secondary text-lg max-w-3xl">
            MortalityIndex puts deaths, news coverage, philanthropy, and government spending
            side by side for every country in 2025. The loudest stories are rarely the deadliest
            — and the biggest killers are often the quietest. This is a public awareness tool
            and a research tool: every number links back to its source.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link href="/explore" className="qk-btn" data-active="true">Explore the globe →</Link>
            <Link href="/sources" className="qk-btn">Sources &amp; methodology</Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl border border-bg-border bg-bg-raised">
          <div className="text-xs uppercase tracking-widest text-ink-muted">Countries covered</div>
          <div className="text-3xl font-semibold mt-1">{meta.record_count / meta.topics.length | 0}</div>
          <div className="text-xs text-ink-secondary mt-1">across {meta.topics.length} topics</div>
        </div>
        <div className="p-4 rounded-xl border border-bg-border bg-bg-raised">
          <div className="text-xs uppercase tracking-widest text-ink-muted">Sourced records</div>
          <div className="text-3xl font-semibold mt-1">{meta.sourced_record_count}</div>
          <div className="text-xs text-ink-secondary mt-1">each row links to its dataset</div>
        </div>
        <div className="p-4 rounded-xl border border-bg-border bg-bg-raised">
          <div className="text-xs uppercase tracking-widest text-ink-muted">Low-confidence fills</div>
          <div className="text-3xl font-semibold mt-1">{meta.estimated_record_count}</div>
          <div className="text-xs text-ink-secondary mt-1">per-capita estimates, clearly flagged</div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-10">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">The mismatch, at a glance</h2>
            <p className="text-ink-secondary text-sm mt-1 max-w-2xl">
              Each topic's share of 2025 <span style={{ color: '#ff5a3c' }}>deaths</span> vs. its
              share of 2025 <span style={{ color: '#4aa3ff' }}>news articles</span>. Topics near
              the left are under-covered; topics near the right are over-covered.
            </p>
          </div>
        </div>
        <div className="p-4 rounded-xl border border-bg-border bg-bg-raised">
          <MismatchBars records={global} />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Top quiet killers (2025)</h2>
            <p className="text-ink-secondary text-sm mt-1 max-w-2xl">
              Ranked by <span className="text-metric-gap">Gap Score</span> — countries &amp; topics
              where deaths are high relative to news coverage and money. See
              <Link href="/sources" className="underline mx-1">methodology</Link>
              for the formula.
            </p>
          </div>
          <Link href={`/explore?metric=gap&year=2025`} className="qk-btn">Open in Explore →</Link>
        </div>
        <RankingTable records={topGap} showTopic initialSort="gap" limit={12} />
      </section>
    </div>
  );
}
