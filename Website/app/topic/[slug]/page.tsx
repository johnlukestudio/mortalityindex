import Link from 'next/link';
import { notFound } from 'next/navigation';
import { dataset, topics, topicBySlug, recordsForTopic, meta } from '@/lib/data';
import { rankByGap } from '@/lib/gapScore';
import { RankingTable } from '@/components/charts/RankingTable';
import { MismatchBars } from '@/components/charts/MismatchBars';
import { fmtNum, fmtUSD } from '@/lib/format';
import { MetricCard } from '@/components/MetricCard';

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

export default function TopicPage({ params }: { params: { slug: string } }) {
  const topic = topicBySlug.get(params.slug);
  if (!topic) return notFound();

  const rows = recordsForTopic(topic.name);

  const totals = rows.reduce(
    (acc, r) => {
      acc.deaths += r.metric_deaths_topic ?? 0;
      acc.news += r.metric_news_articles ?? 0;
      acc.phil += r.metric_philanthropy_usd ?? 0;
      acc.gov += r.metric_government_spend_usd ?? 0;
      return acc;
    },
    { deaths: 0, news: 0, phil: 0, gov: 0 }
  );

  const worst = rankByGap(rows).slice(0, 10);
  const mostAffected = [...rows]
    .filter((r) => r.metric_deaths_topic)
    .sort((a, b) => (b.metric_deaths_topic ?? 0) - (a.metric_deaths_topic ?? 0))
    .slice(0, 10);
  const coverageLeaders = [...rows]
    .filter((r) => r.metric_news_articles)
    .sort((a, b) => (b.metric_news_articles ?? 0) - (a.metric_news_articles ?? 0))
    .slice(0, 10);
  const fundingLeaders = [...rows]
    .filter((r) => (r.metric_philanthropy_usd ?? 0) + (r.metric_government_spend_usd ?? 0) > 0)
    .sort((a, b) =>
      ((b.metric_philanthropy_usd ?? 0) + (b.metric_government_spend_usd ?? 0)) -
      ((a.metric_philanthropy_usd ?? 0) + (a.metric_government_spend_usd ?? 0))
    )
    .slice(0, 10);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex gap-3 items-center text-sm text-ink-muted mb-3">
        <Link href="/" className="hover:text-ink-primary">Home</Link>
        <span>/</span>
        <span>Topics</span>
        <span>/</span>
        <span className="text-ink-primary">{topic.name}</span>
      </div>
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">{topic.name}</h1>
      <p className="mt-3 text-ink-secondary max-w-3xl">
        {topic.gdelt_query ? (
          <>Coverage defined via GDELT 2.1 query: <code className="text-ink-primary">{topic.gdelt_query}</code>.</>
        ) : (
          <>Topic aggregates across all mapped data sources for 2025.</>
        )}{' '}
        See <Link href="/sources" className="underline">Sources &amp; methodology</Link> for topic→source mapping.
      </p>

      <div className="grid md:grid-cols-4 gap-3 mt-6">
        <MetricCard metric="deaths" label="Total deaths" value={fmtNum(totals.deaths)} sub="2025, summed across covered countries" />
        <MetricCard metric="news" label="Total news articles" value={fmtNum(totals.news)} />
        <MetricCard metric="philanthropy" label="Philanthropy" value={fmtUSD(totals.phil)} />
        <MetricCard metric="government" label="Gov. spend" value={fmtUSD(totals.gov)} />
      </div>

      <div className="mt-8 grid gap-4 xl:grid-cols-[1fr_1fr]">
        <div className="p-4 rounded-xl border border-bg-border bg-bg-raised">
          <div className="text-xs uppercase tracking-widest text-ink-muted mb-1">Deaths vs. news by country</div>
          <MismatchBars records={rows} />
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-ink-muted mb-2">Worst gaps (highest Gap Score)</div>
          <RankingTable records={worst} showTopic={false} initialSort="gap" />
        </div>
      </div>

      <div className="mt-8 grid gap-4 xl:grid-cols-3">
        <div>
          <div className="text-xs uppercase tracking-widest text-ink-muted mb-2">Most affected</div>
          <RankingTable records={mostAffected} showTopic={false} initialSort="deaths" />
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-ink-muted mb-2">Coverage leaders</div>
          <RankingTable records={coverageLeaders} showTopic={false} initialSort="news" />
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-ink-muted mb-2">Funding leaders</div>
          <RankingTable records={fundingLeaders} showTopic={false} initialSort="gov" />
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-bg-border">
        <div className="text-xs uppercase tracking-widest text-ink-muted mb-3">Other topics</div>
        <div className="flex flex-wrap gap-2">
          {topics.filter((t) => t.slug !== topic.slug).map((t) => (
            <Link key={t.slug} href={`/topic/${t.slug}`} className="qk-btn">{t.name}</Link>
          ))}
        </div>
      </div>
    </div>
  );
}
