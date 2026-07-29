import Link from 'next/link';
import { meta, dataset, topics } from '@/lib/data';

export default function SourcesPage() {
  // Gather unique source URLs by topic
  const topicSources = new Map<string, Set<string>>();
  for (const r of dataset) {
    if (!r.sources.length) continue;
    const set = topicSources.get(r.topic) || new Set();
    r.sources.forEach((s) => set.add(s));
    topicSources.set(r.topic, set);
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="qk-chip mb-3">Methodology</div>
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Sources &amp; methodology</h1>
      <p className="mt-4 text-ink-secondary max-w-3xl">
        MortalityIndex exists to make one comparison legible: the distance between what kills people
        and what we pay attention to — in articles, in philanthropy, and in public budgets.
        Every number in this tool is either sourced or clearly marked as an estimate.
        This page explains how each metric is defined, how the sources were chosen, and the
        known limitations.
      </p>

      <Section title="What we measure">
        <p>
          For each <b>country × topic × year</b> (MVP = 2025) we record four metrics:
        </p>
        <ul className="list-disc pl-6 mt-2 space-y-1 text-ink-secondary">
          <li><span className="text-metric-deaths">Deaths</span> — attributable deaths for that topic.</li>
          <li><span className="text-metric-news">News articles</span> — count of articles matching a topic query, geo-tagged to the country.</li>
          <li><span className="text-metric-philanthropy">Philanthropy $</span> — private giving directed at the topic.</li>
          <li><span className="text-metric-government">Government spend $</span> — public spending and bilateral aid directed at the topic.</li>
        </ul>
        <p className="mt-3">
          From these we derive <i>articles per death</i>, <i>dollars per death</i> (philanthropy, government,
          and combined), and a <i>Gap Score</i> that flags quiet killers.
        </p>
      </Section>

      <Section title="Gap Score formula">
        <p>
          Within a given comparison set (e.g. all countries for a selected topic), we compute:
        </p>
        <pre className="mt-3 p-4 rounded-lg bg-bg-raised border border-bg-border text-sm font-mono overflow-auto">
{`GapScore = z(deaths_per_capita)
         − 0.5 · z( log(1 + articles_per_death) )
         − 0.5 · z( log(1 + dollars_per_death) )`}
        </pre>
        <p className="mt-3">
          Z-scores are computed inside the comparison set, not globally, so the metric is always
          "relative to peers." Higher = quieter killer (high deaths, low coverage, low funding).
          Dollars combine philanthropy + government so the score captures attention + money together.
          Logs damp the long tails on coverage and funding.
        </p>
      </Section>

      <Section title="Data sources by metric">
        <SourceBlock
          title="Deaths"
          notes="Preferred: IHME Global Burden of Disease (GBD 2021 release, with Foresight projections to 2025 where published) and Our World in Data's causes-of-death tables. For conflict we triangulate UCDP battle-related deaths and ACLED. For disasters we use EM-DAT (CRED)."
          links={[
            ['IHME GBD (vizhub)', 'https://vizhub.healthdata.org/gbd-compare/'],
            ['Our World in Data — Causes of Death', 'https://ourworldindata.org/causes-of-death'],
            ['UCDP Conflict Data', 'https://ucdp.uu.se/'],
            ['ACLED', 'https://acleddata.com/'],
            ['EM-DAT (CRED)', 'https://www.emdat.be/'],
            ['WHO Global Health Estimates', 'https://www.who.int/data/global-health-estimates'],
          ]}
        />

        <SourceBlock
          title="News article counts"
          notes={
            <>
              Preferred: <b>GDELT 2.1</b> article-level counts, via the DOC 2.0 API. We run a
              boolean query per topic, geo-tag to the country using GDELT's geo annotator, and
              count unique articles in 2025. The topic → query map is shown below.
            </>
          }
          links={[
            ['GDELT Project', 'https://gdeltproject.org/'],
            ['GDELT DOC 2.0 API', 'https://blog.gdeltproject.org/gdelt-doc-2-0-api-debuts/'],
          ]}
        />

        <div className="mt-3 text-xs font-mono bg-bg-raised border border-bg-border rounded-lg p-4 overflow-auto">
          <div className="text-ink-muted mb-2">Topic → GDELT query</div>
          {topics.map((t) => (
            <div key={t.slug} className="py-0.5 whitespace-pre-wrap">
              <span className="text-ink-secondary">{t.name}:</span>{' '}
              <span className="text-ink-primary">{t.gdelt_query ?? '(pending)'}</span>
            </div>
          ))}
        </div>

        <SourceBlock
          title="Philanthropy"
          notes="For the US we use Giving USA's annual sector breakdowns and Candid's Foundation Directory data. For global flows we lean on OECD's Private Philanthropy for Development database and sector-specific trackers (e.g. Gates Foundation disbursements, American Cancer Society)."
          links={[
            ['Giving USA', 'https://givingusa.org/'],
            ['Candid (Foundation Directory)', 'https://candid.org/'],
            ['OECD Private Philanthropy for Development', 'https://www.oecd.org/en/topics/sub-issues/private-philanthropy-for-development.html'],
          ]}
        />

        <SourceBlock
          title="Government spend"
          notes="Preferred: official national budgets (USASpending.gov, UK HMT, Destatis, etc.), WHO Global Health Expenditure database for health, SIPRI for military, and OECD CRS for bilateral aid mapped to sector codes."
          links={[
            ['OECD CRS (Creditor Reporting System)', 'https://stats.oecd.org/'],
            ['World Bank Open Data', 'https://data.worldbank.org/'],
            ['WHO Global Health Expenditure', 'https://apps.who.int/nha/database'],
            ['SIPRI Military Expenditure', 'https://www.sipri.org/databases/milex'],
            ['USAspending.gov', 'https://www.usaspending.gov/'],
          ]}
        />
      </Section>

      <Section title="Coverage &amp; confidence">
        <p>
          This MVP contains <b>{meta.record_count}</b> country × topic rows for 2025, of which{' '}
          <b>{meta.sourced_record_count}</b> carry at least one primary source URL.
          The remaining <b>{meta.estimated_record_count}</b> rows are per-capita estimates:
          country population multiplied by the median per-capita rate across the sourced
          reference countries. Those rows carry a <code>confidence_score ≤ 0.3</code> and are
          badged as "est." in rankings. They exist so the globe has body; they should not
          be quoted as primary evidence.
        </p>
        <p className="mt-3">
          Where 2025 full-year figures are not yet published (philanthropy disbursements and
          some government outlays lag by 12–18 months), we use the most recent available year
          and lower the confidence score accordingly. This is noted per record in the data file.
        </p>
      </Section>

      <Section title="Known limitations">
        <ul className="list-disc pl-6 space-y-1 text-ink-secondary">
          <li>Topic mapping is a judgment call: a cancer article might also mention "mental health," but we count it once per topic it best matches. Our boolean queries err toward precision.</li>
          <li>GDELT coverage is heavier in English-language media; article counts for non-Anglophone countries should be compared within-region, not globally.</li>
          <li>Philanthropy data outside the US/EU is thin. Nulls are preserved rather than zero-filled.</li>
          <li>Government spend mapping across sectors is imperfect — a single "health" budget line can include categories we'd split elsewhere.</li>
          <li>Deaths from conflict use conservative direct-casualty counts; indirect deaths (famine, displacement) are typically excluded and accounted for under Hunger/Poverty.</li>
        </ul>
      </Section>

      <Section title="Schema">
        <pre className="p-4 rounded-lg bg-bg-raised border border-bg-border text-xs font-mono overflow-auto">
{`DataRecord {
  id: string
  year: 2025
  region: string
  country: string
  country_iso3: string            // canonical key across all datasets
  topic: string                    // one of ${topics.length} topics, or "All topics"
  topic_slug: string
  metric_deaths_topic: number | null
  metric_deaths_total: number | null
  metric_news_articles: number | null
  metric_philanthropy_usd: number | null
  metric_government_spend_usd: number | null
  sources: string[]                // URLs, one per primary dataset
  confidence_score: number         // 0..1
  notes: string
}`}
        </pre>
      </Section>

      <Section title="Reproducibility">
        <p>
          The raw compiled figures live at <code>scripts/research_data.json</code>; the build
          script <code>scripts/build-dataset.mjs</code> normalizes them into the four app files
          in <code>public/data/</code>. Swap in a cleaner dataset with the same schema and the
          UI will follow.
        </p>
      </Section>

      <div className="mt-10 pt-6 border-t border-bg-border text-sm text-ink-secondary">
        Compiled {meta.compiled_on}. Questions or a better source?{' '}
        <Link href="/explore" className="underline">Open in Explore</Link> and email corrections — the schema is stable.
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold tracking-tight mb-3">{title}</h2>
      <div className="text-ink-secondary">{children}</div>
    </section>
  );
}

function SourceBlock({
  title,
  notes,
  links,
}: {
  title: string;
  notes: React.ReactNode;
  links: Array<[string, string]>;
}) {
  return (
    <div className="mt-4 p-4 rounded-xl border border-bg-border bg-bg-raised">
      <div className="font-semibold text-ink-primary">{title}</div>
      <p className="text-sm text-ink-secondary mt-1">{notes}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {links.map(([label, url]) => (
          <a key={url} href={url} target="_blank" rel="noreferrer" className="qk-chip hover:text-ink-primary">
            {label} ↗
          </a>
        ))}
      </div>
    </div>
  );
}
