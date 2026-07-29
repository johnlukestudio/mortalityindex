import Link from 'next/link';
import { notFound } from 'next/navigation';
import { countries, countryByIso, dataset, aggregateCountry, TOPIC_ALL_LABEL } from '@/lib/data';
import { RankingTable } from '@/components/charts/RankingTable';
import { TopicBreakdown } from '@/components/charts/TopicBreakdown';
import { GroupedBarsFour } from '@/components/charts/GroupedBarsFour';
import { MetricCard } from '@/components/MetricCard';
import { fmtNum, fmtUSD, fmtPct } from '@/lib/format';

export function generateStaticParams() {
  return countries.filter((c) => c.iso3 !== 'WLD').map((c) => ({ iso3: c.iso3 }));
}

export default function CountryPage({ params }: { params: { iso3: string } }) {
  const c = countryByIso.get(params.iso3);
  if (!c) return notFound();

  const rows = dataset.filter((r) => r.country_iso3 === c.iso3);
  const agg = aggregateCountry(c.iso3);
  const world = aggregateCountry('WLD');

  const region = c.region;
  const regionCountries = countries.filter((x) => x.region === region && x.iso3 !== 'WLD').map((x) => x.iso3);
  const regionRows = dataset.filter((r) => regionCountries.includes(r.country_iso3));
  const regionAggLike = regionRows.length
    ? {
        deaths: sum(regionRows.map((r) => r.metric_deaths_topic ?? 0)),
        news: sum(regionRows.map((r) => r.metric_news_articles ?? 0)),
        phil: sum(regionRows.map((r) => r.metric_philanthropy_usd ?? 0)),
        gov: sum(regionRows.map((r) => r.metric_government_spend_usd ?? 0)),
      }
    : null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex gap-3 items-center text-sm text-ink-muted mb-3">
        <Link href="/" className="hover:text-ink-primary">Home</Link>
        <span>/</span>
        <span>Countries</span>
        <span>/</span>
        <span className="text-ink-primary">{c.name}</span>
      </div>
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">{c.name}</h1>
          <div className="text-ink-secondary mt-1">{c.region} · population {fmtNum(c.population_2025)} · 2025</div>
        </div>
        <div className="flex gap-2">
          <Link href={`/explore?country=${c.iso3}`} className="qk-btn">Open in Explore →</Link>
        </div>
      </div>

      {agg && (
        <div className="mt-6 grid md:grid-cols-4 gap-3">
          <MetricCard metric="deaths" label="Deaths (all topics)" value={fmtNum(agg.metric_deaths_topic)} sub="summed across covered topics" />
          <MetricCard metric="news" label="News articles" value={fmtNum(agg.metric_news_articles)} />
          <MetricCard metric="philanthropy" label="Philanthropy" value={fmtUSD(agg.metric_philanthropy_usd)} />
          <MetricCard metric="government" label="Gov. spend" value={fmtUSD(agg.metric_government_spend_usd)} />
        </div>
      )}

      <div className="mt-8 grid gap-4 xl:grid-cols-[1fr_1fr]">
        <div className="p-4 rounded-xl border border-bg-border bg-bg-raised">
          <div className="text-xs uppercase tracking-widest text-ink-muted mb-1">Topic breakdown</div>
          <TopicBreakdown records={rows} />
        </div>
        <div className="p-4 rounded-xl border border-bg-border bg-bg-raised">
          <div className="text-xs uppercase tracking-widest text-ink-muted mb-1">Compare vs. region &amp; world</div>
          {agg && world && (
            <GroupedBarsFour
              records={[
                agg,
                world,
              ]}
              height={260}
            />
          )}
          {regionAggLike && (
            <div className="mt-3 text-xs text-ink-muted grid grid-cols-2 gap-x-4 gap-y-1">
              <div>Region deaths: <span className="text-ink-primary">{fmtNum(regionAggLike.deaths)}</span></div>
              <div>Region news: <span className="text-ink-primary">{fmtNum(regionAggLike.news)}</span></div>
              <div>Region philanthropy: <span className="text-ink-primary">{fmtUSD(regionAggLike.phil)}</span></div>
              <div>Region gov. spend: <span className="text-ink-primary">{fmtUSD(regionAggLike.gov)}</span></div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8">
        <div className="flex items-end justify-between mb-2">
          <div>
            <div className="text-xs uppercase tracking-widest text-ink-muted">Topic rankings for {c.name}</div>
            <div className="text-lg font-medium">Sorted by Gap Score by default</div>
          </div>
        </div>
        <RankingTable records={rows} showTopic initialSort="gap" href="topic" />
      </div>

      <div className="mt-10 pt-6 border-t border-bg-border">
        <div className="text-xs uppercase tracking-widest text-ink-muted mb-3">Other countries</div>
        <div className="flex flex-wrap gap-2 max-h-40 overflow-auto">
          {countries.filter((x) => x.iso3 !== 'WLD' && x.iso3 !== c.iso3).map((x) => (
            <Link key={x.iso3} href={`/country/${x.iso3}`} className="qk-btn">{x.name}</Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function sum(arr: number[]) { return arr.reduce((a, b) => a + b, 0); }
